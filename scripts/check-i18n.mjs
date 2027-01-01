// Run with Node.js 22.18+ or 24: node scripts/check-i18n.mjs
import assert from 'node:assert/strict';
import { translate } from '../src/i18n/translations.ts';
import { profile, interests } from '../src/data/profile.ts';
import { experience } from '../src/data/experience.ts';
import { projects } from '../src/data/projects.ts';
import { publications } from '../src/data/publications.ts';
import { blogPosts } from '../src/data/blog.ts';

const content = [
  profile.intro,
  profile.currently,
  ...profile.bio,
  ...interests.map((item) => item.description),
  ...experience.flatMap((item) => item.points),
  ...projects.flatMap((project) => [project.summary, ...project.description, ...(project.highlights ?? [])]),
  ...publications.flatMap((publication) => [publication.title, ...(publication.abstract ? [publication.abstract] : [])]),
  ...blogPosts.flatMap((post) => [post.title, post.description]),
].filter(Boolean);

for (const text of content) {
  assert.equal(translate('en', text), text, 'English source should be unchanged');
  assert.notEqual(translate('es', text), text, `Missing Spanish translation: ${text}`);
}
assert.equal(translate('es', 'Home'), 'Inicio');
assert.equal(translate('en', 'Home'), 'Home');
assert.equal(translate('es', 'Untranslated test string'), 'Untranslated test string');
assert.equal(translate('es', 'constructor'), 'constructor');
console.log(`Verified ${content.length} translated content entries and English fallback.`);

// Every literal passed to t("…") in the interface, and every search title and description, needs Spanish too.
const { readdirSync, readFileSync } = await import('node:fs');
const sameInBoth = new Set(['Blog', 'Chatbots']);
const missing = new Set();
for (const dir of ['src/pages', 'src/components']) {
  for (const file of readdirSync(dir)) {
    const source = readFileSync(`${dir}/${file}`, 'utf8');
    for (const [, , text] of source.matchAll(/\bt\((["'])((?:(?!\1).)+)\1\)/g)) {
      if (!sameInBoth.has(text) && translate('es', text) === text) missing.add(`${file}: ${text}`);
    }
  }
}
for (const text of projects.flatMap((p) => [p.seoTitle, p.seoDescription, p.context, p.status, ...p.categories]).filter(Boolean)) {
  if (translate('es', text) === text) missing.add(`projects.ts: ${text}`);
}
assert.deepEqual([...missing], [], 'Interface text without a Spanish translation');
console.log('Verified interface text and project search titles in Spanish.');
