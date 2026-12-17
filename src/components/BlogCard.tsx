import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import type { BlogPost } from '../lib/blog';
import { formatDate } from '../lib/utils';

export function ExampleBadge() {
  return <span className="rounded-md bg-amber-100 px-2 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wide text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">Example</span>;
}

export default function BlogCard({ post }: { post: BlogPost }) {
  const to = `/blog/${post.slug}`;
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5">
      <Link to={to} tabIndex={-1} aria-hidden className="relative block aspect-[16/8] overflow-hidden bg-navy">
        {post.image ? (
          <img src={post.image} alt="" loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        ) : (
          <div className="bg-grid grid size-full place-items-center [--grid:rgba(255,255,255,0.06)]">
            <span className="font-display text-2xl font-semibold text-white/80">{post.category}</span>
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-accent-2">{post.category}</span>
          {post.example && <ExampleBadge />}
        </div>
        <h3 className="mt-2 text-lg font-semibold leading-snug">
          <Link to={to} className="hover:text-accent">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{post.description}</p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-xs text-subtle">
          <span className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <Calendar size={13} aria-hidden />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock size={13} aria-hidden /> {post.readingMinutes} min read
            </span>
          </span>
          <Link to={to} className="inline-flex items-center gap-1 font-semibold text-fg hover:text-accent" aria-label={`Read article: ${post.title}`}>
            Read <ArrowRight size={14} aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}
