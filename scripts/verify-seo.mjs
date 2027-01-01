import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const site = 'https://samanbarakat.com';
const read = file => readFileSync(join('dist', file), 'utf8');
const sitemap = read('sitemap.xml');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
assert.ok(urls.length >= 2, 'Sitemap must include both languages');
assert.equal(new Set(urls).size, urls.length, 'No duplicate sitemap URLs');
assert.ok(read('robots.txt').includes(`Sitemap: ${site}/sitemap.xml`));
assert.ok(existsSync('dist/BingSiteAuth.xml'), 'Bing verification must survive the build');
assert.equal(read('BingSiteAuth.xml'), readFileSync('public/BingSiteAuth.xml','utf8'));
assert.equal(read('CNAME').trim(), new URL(site).hostname);
const titleSet = new Set();
const alternate = (html, lang) => html.match(new RegExp(`<link rel="alternate" hreflang="${lang}" href="([^\"]+)"`))?.[1];
const files = new Map();
for (const url of urls) {
  assert.ok(url.startsWith(site + '/'), `Incorrect sitemap URL: ${url}`);
  assert.ok(url.endsWith('/'), `Use GitHub Pages directory URL: ${url}`);
  const path = new URL(url).pathname;
  const file = join(path.slice(1), 'index.html');
  const html = read(file);
  files.set(url, html);
  assert.ok(html.includes(`<link rel="canonical" href="${url}">`), `Canonical ${url}`);
  assert.equal((html.match(/<link rel="canonical"/g) ?? []).length, 1);
  assert.match(html, /<meta name="robots" content="index, follow">/);
  assert.match(html, /<meta name="description" content="[^\"]+">/);
  assert.match(html, /<div id="root" data-prerendered="[^\"]+">[\s\S]*?<h1[^>]*>[^<]+/);
  assert.ok(!html.includes('<!-- SEO_HEAD -->'));
  assert.ok(!html.includes('https://saman-barakat.github.io/'));
  assert.ok(!html.includes('Switched to client rendering because the server rendering aborted'));
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert.ok(title, `Title missing on ${url}`);
  assert.ok(title.replace(/&#?\w+;/g, '&').length <= 65, `Title too long for search results: ${title}`);
  const description = html.match(/<meta name="description" content="([^"]+)">/)[1].replace(/&#?\w+;/g, '&');
  assert.ok(description.length <= 160, `Description too long (${description.length}) on ${url}`);
  const shareImage = html.match(/<meta property="og:image" content="([^"]+)">/)[1];
  assert.ok(existsSync(join('dist', new URL(shareImage).pathname)), `Missing share image: ${shareImage}`);
  for (const [, href] of html.matchAll(/<a [^>]*?href="(\/[^"#?]*)/g)) {
    assert.ok(href.endsWith('/') || /\.\w+$/.test(href), `Link redirects on GitHub Pages (add a trailing slash): ${href} on ${url}`);
    assert.ok(existsSync(join('dist', href)), `Broken internal link: ${href} on ${url}`);
  }
  // Product names and other proper nouns may translate unchanged, so uniqueness is language-specific.
  const lang = path.startsWith('/es/') ? 'es' : 'en';
  assert.ok(html.includes(`<html lang="${lang}">`));
  assert.ok(!titleSet.has(lang + title), `Duplicate ${lang} title: ${title}`);
  titleSet.add(lang + title);
  const schema = JSON.parse(html.match(/<script id="page-schema" type="application\/ld\+json">(.*?)<\/script>/)[1]);
  assert.ok(schema['@graph'].some(n => n['@type'] === 'Person' && n.url === `${site}/`));
  if (lang === 'es') assert.ok(alternate(html,'en'));
}
for (const [url, html] of files) {
  const en = alternate(html,'en'), es = alternate(html,'es');
  if (en || es) {
    assert.ok(files.has(en) && files.has(es), `Invalid alternate URL on ${url}`);
    assert.equal(alternate(html,'x-default'), en);
    for (const pair of [en, es]) {
      assert.equal(alternate(files.get(pair),'en'), en);
      assert.equal(alternate(files.get(pair),'es'), es);
    }
  }
}
assert.match(read('404.html'), /<meta name="robots" content="noindex, follow">/);
assert.ok(!read('404.html').includes('<link rel="canonical"'));
console.log(`SEO checks passed: ${urls.length} static pages, canonical URLs, language pairs, structured data, robots, sitemap, 404 and Bing verification.`);
