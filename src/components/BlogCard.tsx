import { useLanguage } from '../i18n/LanguageProvider';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Calendar, Clock } from 'lucide-react';
import { postHref, type BlogPost } from '../lib/blog';
import { formatDate } from '../lib/utils';
import { localizedPath } from '../lib/seo';
import { MediumIcon } from './BrandIcons';

export function ExampleBadge() {
  const { t } = useLanguage();
  return <span className="rounded-md bg-amber-100 px-2 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wide text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">{t("Example")}</span>;
}

/** Link that opens external posts in a new tab and internal posts through the router. */
function PostLink({ post, className, children, ...rest }: { post: BlogPost; className?: string; children: ReactNode; tabIndex?: number; 'aria-hidden'?: boolean; 'aria-label'?: string }) {
  const { href, external } = postHref(post);
  const { language } = useLanguage();
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>
      {children}
    </a>
  ) : language === 'es' ? (
    <a href={localizedPath(href, 'en')} hrefLang="en" className={className} {...rest}>{children}</a>
  ) : (
    <Link to={href} className={className} {...rest}>
      {children}
    </Link>
  );
}

export default function BlogCard({ post }: { post: BlogPost }) {
  const { t, locale, language } = useLanguage();
  const external = !!post.externalUrl;
  return (
    <article className="card group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5">
      <PostLink post={post} tabIndex={-1} aria-hidden className="relative block aspect-[16/8] overflow-hidden bg-navy">
        {post.image ? (
          <img src={post.image} alt="" loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        ) : (
          <div className="bg-grid relative grid size-full place-items-center [--grid:rgba(255,255,255,0.06)]">
            <span className="absolute -right-10 -top-10 size-40 rounded-full bg-[#22d3ee]/15 blur-2xl" />
            <span className="px-6 text-center font-display text-xl font-semibold text-white/85">{t(post.category)}</span>
          </div>
        )}
        {external && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
            <MediumIcon size={12} /> {post.publisher ?? 'Medium'}
          </span>
        )}
      </PostLink>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-accent-2">{t(post.category)}</span>
          {post.example && <ExampleBadge />}
        </div>
        <h3 className="mt-2 text-lg font-semibold leading-snug">
          <PostLink post={post} className="hover:text-accent">
            {t(post.title)}
          </PostLink>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{t(post.description)}</p>
        {external && language === "es" && <p className="mt-2 text-xs text-subtle">{t("Original article in English")}</p>}
        <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-xs text-subtle">
          <span className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <Calendar size={13} aria-hidden />
              <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
            </span>
            {post.readingMinutes > 0 && (
              <span className="inline-flex items-center gap-1">
                <Clock size={13} aria-hidden /> {post.readingMinutes} {t("min read")}
              </span>
            )}
          </span>
          <PostLink post={post} className="inline-flex shrink-0 items-center gap-1 font-semibold text-fg hover:text-accent" aria-label={`${t("Read article:")} ${t(post.title)}`}>
            {external ? (
              <>
                {t("Read on")} {post.publisher === 'Medium' || !post.publisher ? 'Medium' : post.publisher} <ArrowUpRight size={14} aria-hidden />
              </>
            ) : (
              <>
                {t("Read")} <ArrowRight size={14} aria-hidden />
              </>
            )}
          </PostLink>
        </div>
      </div>
    </article>
  );
}
