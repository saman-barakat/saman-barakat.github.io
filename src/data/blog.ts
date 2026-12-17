import type { BlogPostMeta } from '../types';

/**
 * ─────────────────────────────────────────────────────────────
 *  BLOG
 *
 *  Two kinds of posts are supported:
 *
 *  1. Posts hosted elsewhere (e.g. Medium): add an entry with `externalUrl`.
 *     The card opens the original article. No Markdown file needed.
 *
 *  2. Posts hosted on this site:
 *       a. Create  src/content/blog/<slug>.md   (plain Markdown)
 *       b. Add an entry below with the same <slug> and no `externalUrl`.
 *     The article page, reading time and sitemap entry are generated automatically.
 * ─────────────────────────────────────────────────────────────
 */
export const blogPosts: BlogPostMeta[] = [
  {
    slug: 'what-is-oas',
    title: 'What is OAS?',
    description: 'An introduction to the OpenAPI Specification (OAS), the standard for describing and designing Web APIs.',
    date: '2024-01-16',
    category: 'API Engineering',
    tags: ['OpenAPI', 'REST API', 'Web Development'],
    externalUrl: 'https://medium.com/gitconnected/what-is-oas-08773cd25249',
    publisher: 'Level Up Coding',
  },
  {
    slug: 'what-is-openapi-generator',
    title: 'What is OpenAPI Generator?',
    description: 'How OpenAPI Generator turns OAS documents into API client libraries and server stubs.',
    date: '2024-01-12',
    category: 'API Engineering',
    tags: ['OpenAPI', 'Code Generation', 'Software Engineering'],
    externalUrl: 'https://medium.com/gitconnected/what-is-openapi-generator-5abbab21e8ea',
    publisher: 'Level Up Coding',
  },
  {
    slug: 'inter-parameter-dependencies-with-oas',
    title: 'A Practical Guide to Use Inter-Parameter Dependencies with the OpenAPI Specifications (OAS)',
    description: 'A hands-on guide to declaring inter-parameter dependencies in OpenAPI documents.',
    date: '2024-01-11',
    category: 'API Engineering',
    tags: ['OpenAPI', 'IDL', 'Swagger', 'API Development'],
    image: '/images/projects/idlgen.svg',
    externalUrl: 'https://medium.com/itnext/a-practical-guide-to-use-inter-parameter-dependencies-with-the-openapi-specifications-oas-391f7b6f318d',
    publisher: 'ITNEXT',
  },
  {
    slug: 'what-is-the-idl-tool-suite',
    title: 'What is the IDL Tool Suite?',
    description: 'An overview of the IDL Tool Suite and how its tools help manage inter-parameter dependencies in REST APIs.',
    date: '2024-01-08',
    category: 'API Engineering',
    tags: ['IDL', 'REST API', 'API Management'],
    image: '/images/projects/idl-tool-suite.svg',
    externalUrl: 'https://medium.com/gitconnected/what-is-the-idl-tool-suite-925ab17d9aa7',
    publisher: 'Level Up Coding',
  },
  {
    slug: 'patterns-of-inter-parameter-dependencies',
    title: '7 Common Patterns of Inter-Parameter Dependencies in Real-World APIs',
    description: 'What inter-parameter dependencies are, and the seven patterns that appear again and again in real Web APIs.',
    date: '2024-01-06',
    category: 'API Engineering',
    tags: ['IDL', 'REST API', 'Swagger'],
    image: '/images/projects/idlreasoner.svg',
    externalUrl: 'https://medium.com/itnext/7-common-patterns-of-inter-parameter-dependencies-in-real-world-apis-fb7ba22a2f66',
    publisher: 'ITNEXT',
  },
  {
    slug: 'understanding-chatgpt',
    title: 'Understanding ChatGPT: Revolutionizing Conversational AI',
    description: 'An overview of ChatGPT and why it marked a turning point for conversational AI.',
    date: '2024-01-05',
    category: 'LLMs',
    tags: ['AI', 'ChatGPT', 'OpenAI', 'Chatbots'],
    externalUrl: 'https://medium.com/@saman.barakat/understanding-chatgpt-revolutionizing-conversational-ai-54dc60c62cfd',
    publisher: 'Medium',
  },
  {
    slug: 'understanding-json',
    title: 'Understanding JSON: The Backbone of Modern Web APIs',
    description: 'Why JSON became the core data format of web development and modern Web APIs.',
    date: '2024-01-05',
    category: 'Software Engineering',
    tags: ['JSON', 'REST API', 'Web Development'],
    externalUrl: 'https://medium.com/@saman.barakat/understanding-json-the-backbone-of-modern-web-apis-09a1e3d80d84',
    publisher: 'Medium',
  },
];

/** Category filters, in display order (only categories that have posts are shown). */
export const blogCategories = [
  'AI Engineering',
  'LLMs',
  'RAG',
  'AI Agents',
  'Software Engineering',
  'Software Testing',
  'API Engineering',
  'Research',
  'Tutorials',
  'Projects',
];
