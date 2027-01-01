import { useLanguage } from '../i18n/LanguageProvider';
import { useState } from 'react';
import Link from './Link';
import { Check, ChevronDown, Copy, ExternalLink, FileText, FolderGit2, GraduationCap, Quote } from 'lucide-react';
import type { Publication } from '../types';
import { highlightAuthor } from '../data/publications';
import { toBibTeX } from '../lib/bibtex';
import { cn } from '../lib/utils';

function Authors({ authors }: { authors: string[] }) {
  return (
    <p className="text-sm leading-relaxed text-muted">
      {authors.map((a, i) => (
        <span key={i}>
          {a === highlightAuthor ? <strong className="font-semibold text-fg">{a}</strong> : a}
          {i < authors.length - 1 ? ', ' : ''}
        </span>
      ))}
    </p>
  );
}

export default function PublicationItem({ pub, compact = false, showYear = true }: { pub: Publication; compact?: boolean; showYear?: boolean }) {
  const { t } = useLanguage();
  const [panel, setPanel] = useState<'abstract' | 'bibtex' | null>(null);
  const [copied, setCopied] = useState(false);
  const bib = toBibTeX(pub);
  const link = pub.url ?? (pub.doi ? `https://doi.org/${pub.doi}` : undefined);
  const details = [pub.volume && `vol. ${pub.volume}`, pub.issue && `${t('no.')} ${pub.issue}`, pub.pages && `pp. ${pub.pages}`, pub.publisher].filter(Boolean).join(', ');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(bib);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setPanel('bibtex');
    }
  };

  const linkCls = 'inline-flex min-h-10 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-muted transition-colors hover:bg-surface-2 hover:text-accent';

  return (
    <article className="border-t border-border py-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
        <div className={cn('flex shrink-0 items-baseline gap-3 sm:flex-col sm:gap-1 sm:items-start', showYear ? 'sm:w-28' : 'sm:w-24 sm:pt-1')}>
          {showYear && <span className="font-display text-xl font-bold leading-none text-fg">{pub.year}</span>}
          <span className="text-sm text-muted">{t(pub.type)}</span>
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-semibold leading-snug">
            {link ? (
              <a href={link} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                {t(pub.title)}
              </a>
            ) : (
              t(pub.title)
            )}
          </h3>
          {t(pub.title) !== pub.title && (
            <p className="mt-1 text-sm text-subtle">{t("Original title")}: <span lang="en">{pub.title}</span></p>
          )}
          <div className="mt-2">
            <Authors authors={pub.authors} />
          </div>
          <p className="mt-1.5 text-sm">
            <em className="text-fg/90">{pub.venue}</em>
            {details && <span className="text-subtle">, {details}</span>}
            {pub.doi && <span className="ml-2 text-sm text-subtle">doi:{pub.doi}</span>}
          </p>

          <div className="-ml-2 mt-3 flex flex-wrap items-center gap-0.5">
            {link && (
              <a href={link} target="_blank" rel="noopener noreferrer" className={linkCls}>
                <ExternalLink size={13} aria-hidden /> {pub.doi ? t("DOI / Publisher") : t("Paper")}
              </a>
            )}
            {pub.pdf && (
              <a href={pub.pdf} target="_blank" rel="noopener noreferrer" className={linkCls}>
                <FileText size={13} aria-hidden /> PDF
              </a>
            )}
            {pub.scholar && (
              <a href={pub.scholar} target="_blank" rel="noopener noreferrer" className={linkCls}>
                <GraduationCap size={13} aria-hidden /> {t("Scholar")}
              </a>
            )}
            {pub.project && (
              <Link to={`/projects/${pub.project}`} className={linkCls}>
                <FolderGit2 size={13} aria-hidden /> {t("Project")}
              </Link>
            )}
            {pub.abstract && !compact && (
              <button type="button" className={linkCls} aria-expanded={panel === 'abstract'} onClick={() => setPanel(panel === 'abstract' ? null : 'abstract')}>
                <ChevronDown size={13} className={cn('transition-transform', panel === 'abstract' && 'rotate-180')} aria-hidden /> {t("Summary")}
              </button>
            )}
            {!compact && (
              <button type="button" className={linkCls} aria-expanded={panel === 'bibtex'} onClick={() => setPanel(panel === 'bibtex' ? null : 'bibtex')}>
                <Quote size={13} aria-hidden /> BibTeX
              </button>
            )}
            <button type="button" className={linkCls} onClick={copy} aria-live="polite">
              {copied ? <Check size={13} className="text-emerald-500" aria-hidden /> : <Copy size={13} aria-hidden />}
              {copied ? t("Copied") : t("Copy citation")}
            </button>
          </div>

            {panel && (
              <div>
                {panel === 'abstract' ? (
                  <p className="mt-3 rounded-md bg-surface-2/70 p-4 text-sm leading-relaxed text-muted">{t(pub.abstract ?? "")}</p>
                ) : (
                  <pre className="mt-3 overflow-x-auto rounded-md bg-[#14246b] p-4 font-mono text-[12px] leading-relaxed text-slate-200">{bib}</pre>
                )}
              </div>
            )}
        </div>
      </div>
    </article>
  );
}
