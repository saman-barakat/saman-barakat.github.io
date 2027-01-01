// Use the very same React app for static rendering and browser navigation.
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { render, pageSeo, localizedPath, routes, jsonLd, SITE } from '../.prerender/entry-server.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const textFont = readdirSync(join(dist, 'assets')).find(file => /^archivo-latin-wdth-normal-.*\.woff2$/.test(file));
if (!textFont) throw new Error('Main font not found in dist/assets; update the preload in scripts/postbuild.mjs');
const template = readFileSync(join(dist, 'index.html'), 'utf8')
  .replace('<!-- SEO_HEAD -->', `<link rel="preload" href="/assets/${textFont}" as="font" type="font/woff2" crossorigin>\n    <!-- SEO_HEAD -->`);
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);
const meta = (attr, key, value) => `<meta ${attr}="${esc(key)}" content="${esc(value)}">`;
function makeHead(seo, lang) {
  return [
    `<title>${esc(seo.title)}</title>`,
    meta('name', 'description', seo.description),
    meta('name', 'robots', seo.indexable ? 'index, follow' : 'noindex, follow'),
    ...(seo.indexable ? [`<link rel="canonical" href="${esc(seo.canonical)}">`] : []),
    ...seo.alternates.map(a => `<link rel="alternate" hreflang="${a.lang}" href="${esc(a.href)}">`),
    ...Object.entries({'og:type': seo.type, 'og:site_name': 'Saman Barakat', 'og:title': seo.title, 'og:description': seo.description, 'og:url': seo.canonical, 'og:image': seo.image, 'og:image:width': '1200', 'og:image:height': '630', 'og:image:alt': seo.title, 'og:locale': seo.locale}).map(([k,v]) => meta('property', k, v)),
    ...(seo.alternates.length ? [meta('property', 'og:locale:alternate', lang === 'en' ? 'es_ES' : 'en_GB')] : []),
    ...Object.entries({'twitter:card':'summary_large_image', 'twitter:site':'@SamanAlias', 'twitter:title':seo.title, 'twitter:description':seo.description, 'twitter:image':seo.image}).map(([k,v]) => meta('name', k,v)),
    ...(seo.schema ? [`<script id="page-schema" type="application/ld+json">${jsonLd(seo.schema)}</script>`] : []),
  ].join('\n    ');
}
function htmlFor(path, lang) {
  const seo = pageSeo(path, lang);
  const location = localizedPath(path, lang);
  const markup = render(path, lang);
  if (!markup.includes('<h1')) throw new Error(`Missing prerendered heading: ${location}`);
  return template.replace('<html lang="en">', `<html lang="${lang}">`)
    .replace('<!-- SEO_HEAD -->', () => makeHead(seo, lang))
    .replace('<div id="root"></div>', () => `<div id="root" data-prerendered="${esc(location)}">${markup}</div>`);
}
const entries = routes.flatMap(route => (route.localized ? ['en', 'es'] : ['en']).map(lang => ({...route, lang})));
for (const {path, lang} of entries) {
  const dir = join(dist, localizedPath(path, lang));
  mkdirSync(dir, {recursive: true});
  writeFileSync(join(dir, 'index.html'), htmlFor(path, lang));
}
// GitHub Pages serves this file with an HTTP 404 for unknown paths.
writeFileSync(join(dist, '404.html'), htmlFor('/404', 'en'));
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.map(({path,lang}) => {
  const seo = pageSeo(path,lang);
  return `  <url><loc>${esc(seo.canonical)}</loc>${seo.alternates.map(a => `<xhtml:link rel="alternate" hreflang="${a.lang}" href="${esc(a.href)}"/>`).join('')}</url>`;
}).join('\n')}\n</urlset>\n`;
writeFileSync(join(dist, 'sitemap.xml'), sitemap);
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
copyFileSync(join(root, 'CNAME'), join(dist, 'CNAME'));
rmSync(join(root, '.prerender'), {recursive:true,force:true});
console.log(`Prerendered ${entries.length} crawlable pages in English and Spanish, 404, sitemap and robots.txt.`);
