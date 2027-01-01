// Shared content types. Every data file in src/data/ follows these shapes,
// so TypeScript will tell you immediately if an entry is missing a field.

export type SocialPlatform = 'github' | 'linkedin' | 'scholar' | 'twitter' | 'medium' | 'website' | 'email' | 'orcid';

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  url: string;
  handle?: string;
}

export interface Highlight {
  value: string;
  label: string;
}

export interface Interest {
  title: string;
  description: string;
  /** Name of a Lucide icon registered in src/lib/icons.ts */
  icon: string;
}

export type ProjectCategory =
  | 'AI Engineering'
  | 'RAG Applications'
  | 'Software Engineering'
  | 'API Engineering'
  | 'Research Tools'
  | 'Open Source'
  | 'Web Applications';

export type ProjectStatus = 'Active' | 'In development' | 'Stable' | 'Maintained' | 'Archived' | 'Research prototype';

export interface ProjectLinks {
  github?: string;
  demo?: string;
  docs?: string;
  paper?: string;
}

export interface Project {
  /** Used in the URL: /projects/<slug> */
  slug: string;
  title: string;
  summary: string;
  /** Longer description. Each array item is rendered as a paragraph. */
  description: string[];
  highlights?: string[];
  categories: ProjectCategory[];
  tech: string[];
  status: ProjectStatus;
  year?: string;
  /** Path inside /public, e.g. /images/projects/my-project.svg */
  image?: string;
  /** Optional short MP4 in /public/animations that starts and ends on `image` */
  animation?: string;
  links: ProjectLinks;
  /** Extra repositories / websites listed on the project page */
  repositories?: { label: string; url: string }[];
  featured?: boolean;
  /** Optional context line, e.g. where the project was developed */
  context?: string;
  /** Title and description for search results (falls back to title and summary). Keep under ~60 and ~155 characters. */
  seoTitle?: string;
  seoDescription?: string;
}

export type PublicationType = 'Journal' | 'Conference' | 'Workshop' | 'Tool Demo' | 'Preprint';

export interface Publication {
  /** Stable key, also used as the BibTeX citation key */
  id: string;
  title: string;
  authors: string[];
  year: number;
  venue: string;
  /** Short venue name, e.g. ICSOC 2023 */
  venueShort?: string;
  type: PublicationType;
  publisher?: string;
  volume?: string;
  issue?: string;
  pages?: string;
  doi?: string;
  url?: string;
  pdf?: string;
  scholar?: string;
  abstract?: string;
  /** Optional link to a related project slug */
  project?: string;
}

export interface ExperienceItem {
  organization: string;
  unit?: string;
  role: string;
  location: string;
  start: string;
  end: string;
  points: string[];
  tags?: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  start: string;
  end: string;
  note?: string;
}

export interface SkillGroup {
  title: string;
  icon: string;
  skills: string[];
}

export interface BlogPostMeta {
  /** Must match the Markdown file name: src/content/blog/<slug>.md */
  slug: string;
  title: string;
  description: string;
  /** ISO date, e.g. 2026-12-01 */
  date: string;
  category: string;
  tags: string[];
  image?: string;
  /** Link to the article on another site (e.g. Medium). When set, no Markdown file is needed. */
  externalUrl?: string;
  /** Where the external article is published, e.g. 'Medium', 'ITNEXT' */
  publisher?: string;
  /** Mark sample posts so they are clearly labelled on the site. */
  example?: boolean;
  /** Set to true to hide a post without deleting it */
  draft?: boolean;
}
