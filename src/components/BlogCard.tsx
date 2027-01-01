import { useLanguage } from '../i18n/LanguageProvider';
import type { ReactNode } from 'react';
import Link from './Link';
import { postHref, type BlogPost } from '../lib/blog';
import { formatDate } from '../lib/utils';
import { localizedPath } from '../lib/seo';

export function ExampleBadge() {
  const { t } = useLanguage();
  return <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[13px] font-semibold text-amber-800 dark:bg-amber-500/15 dark:text-amber-300">{t("Example")}</span>;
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

export default function BlogCard({ post, as: Heading = 'h3' }: { post: BlogPost; as?: 'h2' | 'h3' }) {
  const { t, locale, language } = useLanguage();
  const external = !!post.externalUrl;
  return (
    <article className="grid gap-2 border-t border-border py-6 sm:grid-cols-[8.5rem_1fr] sm:gap-6">
      <time dateTime={post.date} className="text-[15px] text-subtle sm:pt-0.5">{formatDate(post.date, locale)}</time>
      <div className="max-w-3xl">
        <Heading className="text-lg font-semibold leading-snug sm:text-xl">
          <PostLink post={post} className="hover:text-accent">{t(post.title)}</PostLink> {post.example && <ExampleBadge />}
        </Heading>
        <p className="mt-1.5 leading-relaxed text-muted">{t(post.description)}</p>
        <p className="mt-2 text-[15px] text-subtle">
          {t(post.category)}
          {external ? `, ${t("Read on").toLowerCase()} ${post.publisher ?? 'Medium'}` : `, ${post.readingMinutes} ${t("min read")}`}
          {external && language === 'es' && `. ${t("Original article in English")}`}
        </p>
      </div>
    </article>
  );
}
