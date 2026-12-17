// Runs after `vite build`.
//  1. Copies index.html into a folder for every route (e.g. dist/about/index.html)
//     so that GitHub Pages serves real pages for direct links and search engines.
//  2. Writes 404.html as a fallback for any other path (the app shows its own 404 page).
//  3. Generates sitemap.xml from the routes and the slugs in the data files.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const SITE = 'https://saman-barakat.github.io';

const slugsFrom = (file) => {
  const src = readFileSync(join(root, file), 'utf8');
  return [...src.matchAll(/^\s*slug:\s*'([^']+)'/gm)].map((m) => m[1]);
};
const draftSlugs = (() => {
  const src = readFileSync(join(root, 'src/data/blog.ts'), 'utf8');
  return [...src.matchAll(/slug:\s*'([^']+)'[^}]*?draft:\s*true/gs)].map((m) => m[1]);
})();

const routes = [
  '/',
  '/about',
  '/projects',
  '/publications',
  '/blog',
  '/contact',
  ...slugsFrom('src/data/projects.ts').map((s) => `/projects/${s}`),
  ...slugsFrom('src/data/blog.ts')
    .filter((s) => !draftSlugs.includes(s) && existsSync(join(root, 'src/content/blog', `${s}.md`)))
    .map((s) => `/blog/${s}`),
];

const html = readFileSync(join(dist, 'index.html'), 'utf8');
for (const r of routes) {
  if (r === '/') continue;
  const dir = join(dist, r);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  const page = html.replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${SITE}${r}"`).replace(/<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${SITE}${r}"`);
  writeFileSync(join(dir, 'index.html'), page);
}
writeFileSync(join(dist, '404.html'), html);

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${SITE}${r}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(dist, 'sitemap.xml'), sitemap);
console.log(`postbuild: ${routes.length} routes, 404.html and sitemap.xml written.`);
