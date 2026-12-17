import type { Highlight, Interest, SocialLink } from '../types';

/**
 * ─────────────────────────────────────────────────────────────
 *  PROFILE — the single place for your personal information.
 *  Name, titles, biography, portrait, contact details and links.
 * ─────────────────────────────────────────────────────────────
 */
export const profile = {
  name: 'Saman Barakat',
  firstName: 'Saman',
  /** Shown under your name in the hero. */
  roles: ['AI Engineer', 'LLM & RAG Systems', 'PhD in Computer Science'],
  /** Short label used in the header and page titles. */
  shortTitle: 'AI Engineer & Researcher',
  location: 'Seville, Spain',
  email: 'saman.barakat@gmail.com',
  siteUrl: 'https://saman-barakat.github.io/',

  /** Replace the file in /public/images/profile/ to change the portrait. */
  portrait: '/images/profile/portrait.webp',
  portraitFallback: '/images/profile/portrait.jpg',

  /** Replace the file in /public/cv/ to update the downloadable CV. */
  cvUrl: '/cv/Saman_Barakat_CV.pdf',

  /** Small status line with a green dot above your name (links to Contact). Set to '' to hide. */
  currently: 'Open to new AI Engineering roles & research collaborations',

  intro:
    'I am an AI Engineer and researcher working at the intersection of software engineering, artificial intelligence, large language models, and intelligent software systems. My work combines academic research with practical software development, focusing on building reliable, intelligent, and useful applications.',

  /** About page biography. Each item is a paragraph. */
  bio: [
    'I am an AI Engineer and researcher based in Seville, Spain. My background is in computer science and software engineering, and my work sits where rigorous engineering meets modern AI: large language models, retrieval-augmented generation, and the intelligent systems built around them.',
    'I completed my PhD in Computer Science at the University of Seville as a member of the SCORE Lab. My doctoral research focused on automating the management of inter-parameter dependencies in Web APIs, with the goal of making API-based systems more reliable and easier to maintain. That work produced the IDL Tool Suite — including new analysis operations in IDLReasoner, the IDLGen code generator and the IDLPlayground online platform — together with extensions for industrial tools such as Spring Cloud Gateway and OpenAPI Generator, and publications at venues including ICSOC and in journals such as SoftwareX.',
    'As a Postdoctoral Researcher at SCORE Lab, I studied how large language models can support software engineering and software testing, through systematic experimentation and evaluation and in collaboration with PhD researchers on peer-reviewed work. Most recently, I worked as an AI Engineer and Research Collaborator with BCN-AIM at the University of Barcelona, where I built a Retrieval-Augmented Generation system for knowledge-intensive technical guidelines — from document processing and embeddings to vector retrieval and systematic evaluation of retrieval strategies.',
    'Before moving to Spain, I spent more than a decade teaching at university level in Iraq: as a Teaching Assistant and later Lecturer at the University of Duhok, and as a Lecturer at the University of Zakho. I taught object-oriented programming, algorithms and advanced programming, supervised undergraduate theses, and published on algorithm performance, Java iteration methods and microservices.',
    'My interest is in turning AI research into dependable software: well-evaluated LLM and RAG applications, AI-assisted software testing, agents that use tools responsibly, and APIs that are specified precisely enough for machines to reason about them. I am currently open to new AI Engineering positions and research collaborations.',
  ],

  /** Languages you speak (shown on the About page). */
  languages: [
    { name: 'Kurdish', level: 'Native' },
    { name: 'Arabic', level: 'Fluent' },
    { name: 'English', level: 'Advanced' },
    { name: 'Spanish', level: 'Basic' },
  ],

  /**
   * Optional contact form backend. GitHub Pages cannot send email on its own.
   * Leave empty to use a mailto: fallback (opens the visitor's email app).
   * To receive messages directly, create a free form at https://formspree.io
   * and paste its endpoint here, e.g. 'https://formspree.io/f/abcdwxyz'.
   */
  contactFormEndpoint: '',
};

/** Social / academic profiles. Remove an entry to hide it everywhere. */
export const socialLinks: SocialLink[] = [
  { platform: 'github', label: 'GitHub', url: 'https://github.com/saman-barakat', handle: 'saman-barakat' },
  { platform: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/saman-barakat', handle: 'saman-barakat' },
  { platform: 'scholar', label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=TQg9qNEAAAAJ', handle: 'Saman Barakat' },
  { platform: 'medium', label: 'Medium', url: 'https://medium.com/@saman.barakat', handle: '@saman.barakat' },
  { platform: 'twitter', label: 'X / Twitter', url: 'https://twitter.com/SamanAlias', handle: '@SamanAlias' },
];

/**
 * Highlights strip on the home page. Values are plain text.
 * Tokens: {publications} is replaced with the number of entries in publications.ts,
 * {projects} with the number of entries in projects.ts, {posts} with the number of blog posts.
 */
export const highlights: Highlight[] = [
  { value: 'PhD', label: 'Computer Science, University of Seville' },
  { value: '{publications}', label: 'Publications & preprints' },
  { value: '{projects}', label: 'Open-source tools & AI applications' },
  { value: '{posts}', label: 'Technical articles published' },
];

/** Research and professional interests (home page cards). Icons: see src/lib/icons.ts */
export const interests: Interest[] = [
  { title: 'AI Engineering', description: 'Designing, integrating and evaluating AI components inside real software systems.', icon: 'Cpu' },
  { title: 'Large Language Models', description: 'Prompting, integration and systematic evaluation of LLMs for engineering tasks.', icon: 'BrainCircuit' },
  { title: 'Retrieval-Augmented Generation', description: 'Document pipelines, embeddings, vector search and grounded question answering.', icon: 'Database' },
  { title: 'Software Engineering', description: 'Rigorous methods and tools that make software more reliable and maintainable.', icon: 'Code' },
  { title: 'AI for Software Testing', description: 'Using LLMs to automate and enhance software development and testing activities.', icon: 'TestTubes' },
  { title: 'API Engineering', description: 'Specifying, analysing and enforcing inter-parameter dependencies in Web APIs.', icon: 'Plug' },
  { title: 'Intelligent Software Systems', description: 'Software that reasons over specifications, data and context to assist people.', icon: 'Sparkles' },
  { title: 'AI Agents & Multi-Agent Systems', description: 'Tool-using agents, orchestration frameworks and MCP-based integrations.', icon: 'Bot' },
];
