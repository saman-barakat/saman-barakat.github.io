import type { BlogPostMeta } from '../types';

/**
 * ─────────────────────────────────────────────────────────────
 *  BLOG
 *  To publish a post:
 *    1. Create  src/content/blog/<slug>.md   (plain Markdown)
 *    2. Add an entry below with the same <slug>.
 *  That's it — the list, the article page, search, reading time
 *  and the sitemap are all generated automatically.
 *
 *  The three posts marked `example: true` are samples that show
 *  the supported formatting. They are labelled "Example" on the
 *  site. Delete them (entry + .md file) when you publish your own.
 * ─────────────────────────────────────────────────────────────
 */
export const blogPosts: BlogPostMeta[] = [
  {
    slug: 'example-minimal-rag-pipeline',
    title: 'Example post: Anatomy of a minimal RAG pipeline',
    description:
      'A sample article showing how posts look — code blocks, tables and headings — using a small retrieval-augmented generation pipeline as the topic.',
    date: '2026-12-10',
    category: 'RAG',
    tags: ['RAG', 'LLMs', 'Python', 'Tutorial'],
    image: '/images/projects/future-rag.svg',
    example: true,
  },
  {
    slug: 'example-inter-parameter-dependencies',
    title: 'Example post: What are inter-parameter dependencies in Web APIs?',
    description:
      'A sample explainer post. Replace it with your own introduction to IDL and dependency-aware APIs.',
    date: '2026-11-20',
    category: 'API Engineering',
    tags: ['APIs', 'OpenAPI', 'Software Engineering'],
    image: '/images/projects/idl-tool-suite.svg',
    example: true,
  },
  {
    slug: 'example-writing-guide',
    title: 'Example post: How to write and publish a post on this site',
    description: 'A short reference for the Markdown features this blog supports, and the two steps needed to publish.',
    date: '2026-11-01',
    category: 'Tutorials',
    tags: ['Meta', 'Markdown'],
    example: true,
  },
];

/** Categories offered as filters (any category used by a post is also included automatically). */
export const blogCategories = [
  'AI Engineering',
  'LLMs',
  'RAG',
  'Software Engineering',
  'AI Agents',
  'Software Testing',
  'API Engineering',
  'Research',
  'Tutorials',
  'Projects',
];
