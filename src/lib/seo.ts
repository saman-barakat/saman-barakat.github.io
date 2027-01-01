import { profile, socialLinks } from '../data/profile';
import { projects } from '../data/projects';
import { navItems } from '../data/navigation';
import { publications } from '../data/publications';
import { posts } from './blog';
import { translate, type Language } from '../i18n/translations';

const crumbNames: Record<string, string> = Object.fromEntries(navItems.map(({to, label}) => [to, label]));
export const SITE = profile.siteUrl.replace(/\/$/, '');
export const languages = ['en', 'es'] as const;
export const languageFromPath = (path: string): Language => /^\/es(?:\/|$)/.test(path) ? 'es' : 'en';
export const basenameFor = (language: Language) => language === 'es' ? '/es/' : '/';
export const normalizePath = (path: string) => path.replace(/\/+$/, '') || '/';
export function localizedPath(path: string, language: Language) {
  const normalized = normalizePath(path);
  return `${language === 'es' ? '/es' : ''}${normalized === '/' ? '/' : normalized + '/'}`;
}
const abs = (path: string) => new URL(path, SITE + '/').href;
const basePages: Record<string, {title: string; description: string}> = {
  '/': {title: 'AI Engineer & Researcher, LLMs and RAG', description: 'Saman Barakat is an AI engineer and researcher in Seville, Spain. LLM and RAG applications, AI for software testing, and reliable Web APIs.'},
  '/about': {title: 'About: PhD, AI engineer in Seville', description: 'Experience, education and skills of Saman Barakat: AI engineer, PhD in Computer Science (University of Seville), LLMs, RAG, Java and Python.'},
  '/projects': {title: 'AI, RAG and REST API projects', description: 'Open-source projects by Saman Barakat: retrieval-augmented generation (RAG) systems and tools for OpenAPI and REST API validation.'},
  '/publications': {title: 'Publications on LLMs and Web APIs', description: 'Research papers by Saman Barakat on large language models for software engineering, REST API dependencies, OpenAPI and serverless computing.'},
  '/blog': {title: 'Articles on APIs, OpenAPI and LLMs', description: 'Practical articles by Saman Barakat on the OpenAPI Specification, OpenAPI Generator, REST API parameter dependencies and LLMs.'},
  '/contact': {title: 'Contact an AI engineer in Seville', description: 'Contact Saman Barakat about AI engineering roles, LLM and RAG projects, research collaborations or talks. Based in Seville, Spain.'},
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
  const pageTitle = base?.title ?? project?.seoTitle ?? project?.title ?? post?.title ?? 'Page not found';
  const title = path === '/' ? `${profile.name} | ${t(pageTitle)}` : `${t(pageTitle)} | ${profile.name}`;
  const description = t(base?.description ?? project?.seoDescription ?? project?.summary ?? post?.description ?? 'The link may be outdated, or the page may have moved.');
  const canonical = abs(localizedPath(path, language));
  const image = abs(language === 'es' ? '/og-image-es.jpg' : '/og-image.jpg');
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
    jobTitle: t(profile.shortTitle), description: t(profile.intro), knowsLanguage: ['ku', 'ar', 'en', 'es'], image: abs(profile.portraitFallback),
    address: {'@type': 'PostalAddress', addressLocality: language === 'es' ? 'Sevilla' : 'Seville', addressCountry: 'ES'},
    alumniOf: ['University of Seville', 'Newcastle University', 'University of Duhok'].map(name => ({'@type': 'CollegeOrUniversity', name})),
    sameAs: socialLinks.map(link => link.url),
    knowsAbout: ['Artificial intelligence', 'Large language models', 'Retrieval-augmented generation', 'AI agents', 'Software engineering', 'Software testing', 'Web APIs', 'OpenAPI Specification'],
  };
  const website = {'@type': 'WebSite', '@id': websiteId, url: `${SITE}/`, name: profile.name, publisher: {'@id': personId}, inLanguage: ['en', 'es']};
  const page = {'@type': path === '/' || path === '/about' ? 'ProfilePage' : 'WebPage', '@id': pageId, url: canonical, name: title, description, inLanguage: language, isPartOf: {'@id': websiteId}, ...(path === '/' || path === '/about' ? {mainEntity: {'@id': personId}} : {about: {'@id': personId}})};
  const graph: object[] = [person, website, page];
  if (path !== '/') {
    const crumbs = [{name: t('Home'), item: abs(localizedPath('/', language))}];
    if (project || post) crumbs.push({name: t(project ? 'Projects' : 'Blog'), item: abs(localizedPath(project ? '/projects' : '/blog', language))});
    crumbs.push({name: t(crumbNames[path] ?? project?.title ?? pageTitle), item: canonical});
    graph.push({'@type': 'BreadcrumbList', '@id': `${canonical}#breadcrumbs`, itemListElement: crumbs.map((crumb, i) => ({'@type': 'ListItem', position: i+1, ...crumb}))});
  }
  if (project) graph.push({
    '@type': project.links.github ? 'SoftwareSourceCode' : 'CreativeWork', '@id': `${canonical}#project`, name: project.title, description, url: canonical,
    author: {'@id': personId}, mainEntityOfPage: {'@id': pageId}, keywords: project.tech.join(', '),
    ...(project.links.github ? {codeRepository: project.links.github} : {}),
  });
  if (path === '/publications') graph.push({
    '@type': 'ItemList', '@id': `${canonical}#publications`, name: t('Publications'), numberOfItems: publications.length,
    itemListElement: publications.map((pub, i) => ({'@type': 'ListItem', position: i + 1, item: {
      '@type': 'ScholarlyArticle', headline: pub.title, name: pub.title, datePublished: String(pub.year), inLanguage: 'en',
      author: pub.authors.map(name => name === profile.name ? {'@id': personId} : {'@type': 'Person', name}),
      isPartOf: {'@type': 'CreativeWork', name: pub.venue},
      ...(pub.url ? {url: pub.url} : {}), ...(pub.doi ? {sameAs: `https://doi.org/${pub.doi}`} : {}),
    }})),
  });
  if (post) graph.push({'@type': 'BlogPosting', '@id': `${canonical}#article`, headline: post.title, description, datePublished: post.date, author: {'@id': personId}, mainEntityOfPage: {'@id': pageId}, inLanguage: 'en', ...(articleImage ? {image: articleImage} : {})});
  return {title, description, canonical, image, alternates, indexable, locale: language === 'es' ? 'es_ES' : 'en_GB', type: post ? 'article' : 'website', schema: indexable ? {'@context': 'https://schema.org', '@graph': graph} : null};
}
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');
