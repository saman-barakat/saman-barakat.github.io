import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
const html = readFileSync('dist/index.html', 'utf8');
const code = html.match(/<script id="analytics-consent">([\s\S]*?)<\/script>/)?.[1];
assert.ok(code, 'Consent bootstrap not found');
function simulate(saved) {
  const added = [];
  let reloads = 0;
  const storage = new Map(saved);
  const window = { location: { hostname: 'samanbarakat.com', reload: () => reloads++ } };
  const document = { cookie: '', createElement: () => ({}), head: { appendChild: tag => added.push(tag) } };
  const localStorage = { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value) };
  runInNewContext(code, { window, document, localStorage, Date, JSON });
  return { window, added, storage, reloads: () => reloads };
}
let visitor = simulate();
assert.equal(visitor.added.length, 0, 'No Google tag before opt-in');
assert.equal(visitor.window.siteAnalytics.getChoice(), null);
assert.equal(visitor.window.dataLayer[0][2].analytics_storage, 'denied');
visitor.window.siteAnalytics.setChoice('denied');
assert.equal(visitor.added.length, 0, 'No Google tag after rejection');
visitor = simulate(visitor.storage);
assert.equal(visitor.window.siteAnalytics.getChoice(), 'denied');
assert.equal(visitor.added.length, 0, 'Rejection persists');
visitor.window.siteAnalytics.setChoice('granted');
assert.equal(visitor.added.length, 1);
assert.equal(visitor.added[0].src, 'https://www.googletagmanager.com/gtm.js?id=GTM-TN4MXWFW');
assert.equal(visitor.window.dataLayer[1][2].analytics_storage, 'granted');
assert.equal(visitor.window.dataLayer[1][2].ad_storage, 'denied');
visitor.window.siteAnalytics.setChoice('granted');
assert.equal(visitor.added.length, 1, 'No duplicate container');
visitor = simulate(visitor.storage);
assert.equal(visitor.added.length, 1, 'Consent persists');
visitor.window.siteAnalytics.setChoice('denied');
assert.equal(visitor.reloads(), 1, 'Stop an already-loaded tag by reloading');
assert.equal(simulate(visitor.storage).added.length, 0, 'Revocation persists');
const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
for (const url of urls) {
  const path = new URL(url).pathname;
  const page = readFileSync(`dist${path}index.html`, 'utf8');
  assert.ok(page.includes('GTM-TN4MXWFW') && page.includes('id="analytics-consent"'), `Missing consent bootstrap: ${url}`);
  assert.ok(page.includes(path.startsWith('/es/') ? 'Preferencias de analítica' : 'Analytics preferences'), `Missing preferences: ${url}`);
  assert.ok(!/<script[^>]+src=["'][^"']*googletagmanager\.com/.test(page), `Unconditional external tag: ${url}`);
}
console.log(`Analytics checks passed: consent, rejection, revocation, deduplication and GTM container in all ${urls.length} pages.`);
