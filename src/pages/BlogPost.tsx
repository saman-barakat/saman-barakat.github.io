import { Link, useParams } from 'react-router-dom';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import rehypeSlug from 'rehype-slug';
import { ArrowLeft, ArrowRight, Calendar, Clock } from 'lucide-react';
import { getPost, posts } from '../lib/blog';
import { profile } from '../data/profile';
import { formatDate } from '../lib/utils';
import { useSeo } from '../hooks/useSeo';
import { ExampleBadge } from '../components/BlogCard';
import NotFound from './NotFound';

const components: Components = {
  // Internal links use the router; external links open in a new tab.
  a({ href = '', children, ...rest }) {
    if (href.startsWith('/')) return <Link to={href}>{children}</Link>;
    const external = /^https?:\/\//.test(href);
    return (
      <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {children}
      </a>
    );
  },
  img({ src, alt }) {
    return <img src={typeof src === 'string' ? src : undefined} alt={alt ?? ''} loading="lazy" decoding="async" />;
  },
};

export default function BlogPost() {
  const { slug = '' } = useParams();
  const post = getPost(slug);
  useSeo({ title: post?.title ?? 'Article not found', description: post?.description, path: `/blog/${slug}` });

  if (!post) return <NotFound />;
  if (post.externalUrl) {
    return (
      <section className="container-page grid min-h-[50vh] place-items-center py-24 text-center">
        <div>
          <p className="eyebrow">{post.publisher ?? 'Medium'}</p>
          <h1 className="mt-3 max-w-2xl text-3xl font-semibold">{post.title}</h1>
          <a href={post.externalUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">
            Read the article <ArrowRight size={16} aria-hidden />
          </a>
        </div>
      </section>
    );
  }

  const local = posts.filter((p) => !p.externalUrl);
  const idx = local.findIndex((p) => p.slug === post.slug);
  const newer = local[idx - 1];
  const older = local[idx + 1];

  return (
    <article className="pb-8">
      <header className="relative overflow-hidden border-b border-border">
        <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
        <div className="container-page relative max-w-3xl py-12 sm:py-16">
          <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
            <ArrowLeft size={15} aria-hidden /> All articles
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <Link to={`/blog?category=${encodeURIComponent(post.category)}`} className="font-mono text-xs uppercase tracking-wider text-accent-2 hover:underline">
              {post.category}
            </Link>
            {post.example && <ExampleBadge />}
          </div>
          <h1 className="mt-3 text-3xl font-semibold leading-tight sm:text-[2.6rem]">{post.title}</h1>
          <p className="mt-4 text-lg text-muted">{post.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-subtle">
            <span className="font-medium text-fg">{profile.name}</span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={14} aria-hidden />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} aria-hidden /> {post.readingMinutes} min read
            </span>
          </div>
        </div>
      </header>

      <div className="container-page max-w-3xl py-12">
        {post.image && <img src={post.image} alt="" className="mb-10 aspect-[16/8] w-full rounded-2xl border border-border object-cover" />}
        <div className="prose-article">
          <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSlug, rehypeHighlight]} components={components}>
            {post.content}
          </ReactMarkdown>
        </div>

        {post.tags.length > 0 && (
          <div className="mt-12 flex flex-wrap gap-2 border-t border-border pt-6">
            {post.tags.map((t) => (
              <Link key={t} to={`/blog?tag=${encodeURIComponent(t)}`} className="chip hover:text-accent">
                #{t}
              </Link>
            ))}
          </div>
        )}

        <nav aria-label="More articles" className="mt-10 grid gap-4 sm:grid-cols-2">
          {older ? (
            <Link to={`/blog/${older.slug}`} className="card group p-5 transition hover:border-accent/40">
              <span className="flex items-center gap-1 text-xs text-subtle">
                <ArrowLeft size={13} aria-hidden /> Previous
              </span>
              <span className="mt-1 block font-semibold group-hover:text-accent">{older.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {newer && (
            <Link to={`/blog/${newer.slug}`} className="card group p-5 text-right transition hover:border-accent/40">
              <span className="flex items-center justify-end gap-1 text-xs text-subtle">
                Next <ArrowRight size={13} aria-hidden />
              </span>
              <span className="mt-1 block font-semibold group-hover:text-accent">{newer.title}</span>
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}
