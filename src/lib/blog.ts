import { blogPosts } from '../data/blog';
import type { BlogPostMeta } from '../types';
import { readingTime } from './utils';

// Every Markdown file in src/content/blog is bundled as raw text.
// Files are loaded eagerly so reading time can be computed for the list;
// the Markdown renderer itself is code-split and only loads on article pages.
const files = import.meta.glob('../content/blog/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

const bySlug: Record<string, string> = {};
for (const [path, content] of Object.entries(files)) {
  const slug = path.split('/').pop()!.replace(/\.md$/, '');
  bySlug[slug] = content;
}

export interface BlogPost extends BlogPostMeta {
  content: string;
  hasContent: boolean;
  /** 0 for external posts (reading time unknown) */
  readingMinutes: number;
}

export const posts: BlogPost[] = blogPosts
  .filter((p) => !p.draft && (p.externalUrl || Boolean(bySlug[p.slug]?.trim())))
  .map((p) => {
    const content = bySlug[p.slug];
    if (p.externalUrl) return { ...p, content: '', hasContent: false, readingMinutes: content ? readingTime(content) : 0 };
    if (content === undefined && import.meta.env.DEV) {
      console.warn(`[blog] No Markdown file found for slug "${p.slug}" (expected src/content/blog/${p.slug}.md)`);
    }
    return { ...p, content: content ?? '_This post has no content yet._', hasContent: Boolean(content?.trim()), readingMinutes: readingTime(content ?? '') };
  })
  .sort((a, b) => b.date.localeCompare(a.date));

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

/** Where a post's card should link to. */
export function postHref(p: BlogPostMeta): { href: string; external: boolean } {
  return p.externalUrl ? { href: p.externalUrl, external: true } : { href: `/blog/${p.slug}`, external: false };
}
