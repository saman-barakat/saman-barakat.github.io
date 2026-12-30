import { profile, socialLinks } from '../data/profile';
import { projects } from '../data/projects';
import { posts } from './blog';
import { translate, type Language } from '../i18n/translations';

export const SITE = profile.siteUrl.replace(/\/$/, '');
export const languages = ['en', 'es'] as const;
export const languageFromPath = (path: string): Language => /^\/es(?:\/|$)/.test(path) ? 'es' : 'en';
export const basenameFor = (language: Language) => language === 'es' ? '/es' : '/';
export const normalizePath = (path: string) => path.replace(/\/+$/, '') || '/';
export function localizedPath(path: string, language: Language) {
  const normalized = normalizePath(path);
  return `${language === 'es' ? '/es' : ''}${normalized === '/' ? '/' : normalized + '/'}`;
}
const abs = (path: string) => new URL(path, SITE + '/').href;
const basePages: Record<string, {title: string; description: string}> = {
  '/': {title: 'AI Engineer & Researcher', description: 'Saman Barakat is an AI engineer and researcher in Seville, Spain, specializing in LLMs, RAG, software engineering and Web APIs.'},
  '/about': {title: 'About', description: 'Biography, experience, education and skills of Saman Barakat, AI Engineer & Researcher.'},
  '/projects': {title: 'Projects', description: 'Research tools, AI and RAG applications, and API engineering projects by Saman Barakat.'},
  '/publications': {title: 'Publications', description: 'Journal articles, conference papers, workshop papers, tool demos and preprints by Saman Barakat.'},
  '/blog': {title: 'Blog', description: 'Articles on AI engineering, LLMs, RAG, software engineering, API engineering and research.'},
  '/contact': {title: 'Contact', description: 'Get in touch with Saman Barakat for research collaborations, AI engineering work or speaking.'},
};
// Only publish local posts with actual Markdown content. Their bodies are currently English-only.
const localPosts = posts.filter(p => !p.externalUrl && p.hasContent);
export const routes = [
  ...Object.keys(basePages).map(path => ({path, localized: true})),
  ...projects.map(project => ({path: `/projects/${project.slug}`, localized: true})),
  ...localPosts.map(post => ({path: `/blog/${post.slug}`, localized: false})),
];
export function supportsSpanish(path: string) {
  return routes.some(r => r.path === normalizePath(path) && r.localized);
}
export function pageSeo(rawPath: string, language: Language) {
  const path = normalizePath(rawPath);
  const t = (value: string) => translate(language, value);
  const project = projects.find(p => path === `/projects/${p.slug}`);
  const post = localPosts.find(p => path === `/blog/${p.slug}`);
  const base = basePages[path];
  const localized = supportsSpanish(path);
  const indexable = Boolean(base || project || (post && language === 'en'));
  const pageTitle = base?.title ?? project?.title ?? post?.title ?? 'Page not found';
  const title = path === '/' ? `${profile.name} — ${t(pageTitle)}` : `${t(pageTitle)} · ${profile.name}`;
  const description = t(base?.description ?? project?.summary ?? post?.description ?? 'The link may be outdated, or the page may have moved.');
  const canonical = abs(localizedPath(path, language));
  const image = abs('/og-image.jpg');
  const articleImage = post?.image && !post.image.endsWith('.svg') ? abs(post.image) : undefined;
  const alternates = indexable && localized ? [
    {lang: 'en', href: abs(localizedPath(path, 'en'))},
    {lang: 'es', href: abs(localizedPath(path, 'es'))},
    {lang: 'x-default', href: abs(localizedPath(path, 'en'))},
  ] : [];
  const personId = `${SITE}/#person`;
  const websiteId = `${SITE}/#website`;
  const pageId = `${canonical}#webpage`;
  const person = {
    '@type': 'Person', '@id': personId, name: profile.name, url: `${SITE}/`,
    jobTitle: 'AI Engineer and Researcher', image: abs(profile.portraitFallback),
    address: {'@type': 'PostalAddress', addressLocality: 'Seville', addressCountry: 'ES'},
    alumniOf: ['University of Seville', 'Newcastle University', 'University of Duhok'].map(name => ({'@type': 'CollegeOrUniversity', name})),
    sameAs: socialLinks.map(link => link.url),
    knowsAbout: ['Artificial intelligence', 'Large language models', 'Retrieval-augmented generation', 'Software engineering', 'Web APIs'],
  };
  const website = {'@type': 'WebSite', '@id': websiteId, url: `${SITE}/`, name: profile.name, publisher: {'@id': personId}, inLanguage: ['en', 'es']};
  const page = {'@type': path === '/' || path === '/about' ? 'ProfilePage' : 'WebPage', '@id': pageId, url: canonical, name: title, description, inLanguage: language, isPartOf: {'@id': websiteId}, ...(path === '/' || path === '/about' ? {mainEntity: {'@id': personId}} : {about: {'@id': personId}})};
  const graph: object[] = [person, website, page];
  if (path !== '/') {
    const crumbs = [{name: t('Home'), item: abs(localizedPath('/', language))}];
    if (project || post) crumbs.push({name: t(project ? 'Projects' : 'Blog'), item: abs(localizedPath(project ? '/projects' : '/blog', language))});
    crumbs.push({name: t(pageTitle), item: canonical});
    graph.push({'@type': 'BreadcrumbList', '@id': `${canonical}#breadcrumbs`, itemListElement: crumbs.map((crumb, i) => ({'@type': 'ListItem', position: i+1, ...crumb}))});
  }
  if (post) graph.push({'@type': 'BlogPosting', '@id': `${canonical}#article`, headline: post.title, description, datePublished: post.date, author: {'@id': personId}, mainEntityOfPage: {'@id': pageId}, inLanguage: 'en', ...(articleImage ? {image: articleImage} : {})});
  return {title, description, canonical, image, alternates, indexable, locale: language === 'es' ? 'es_ES' : 'en_GB', type: post ? 'article' : 'website', schema: indexable ? {'@context': 'https://schema.org', '@graph': graph} : null};
}
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');
