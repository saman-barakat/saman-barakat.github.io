import { useLanguage } from '../i18n/LanguageProvider';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Copy, ExternalLink, FileText, FolderGit2, GraduationCap, Quote } from 'lucide-react';
import type { Publication } from '../types';
import { highlightAuthor } from '../data/publications';
import { toBibTeX } from '../lib/bibtex';
import { cn } from '../lib/utils';

const typeStyle: Record<string, string> = {
  Journal: 'text-blue-700 bg-blue-50 ring-blue-200 dark:text-blue-300 dark:bg-blue-500/10 dark:ring-blue-500/25',
  Conference: 'text-cyan-800 bg-cyan-50 ring-cyan-200 dark:text-cyan-300 dark:bg-cyan-500/10 dark:ring-cyan-500/25',
  Workshop: 'text-violet-700 bg-violet-50 ring-violet-200 dark:text-violet-300 dark:bg-violet-500/10 dark:ring-violet-500/25',
  'Tool Demo': 'text-teal-700 bg-teal-50 ring-teal-200 dark:text-teal-300 dark:bg-teal-500/10 dark:ring-teal-500/25',
  Preprint: 'text-amber-800 bg-amber-50 ring-amber-200 dark:text-amber-300 dark:bg-amber-500/10 dark:ring-amber-500/25',
};

export function TypeBadge({ type }: { type: string }) {
  const { t } = useLanguage();
  return (
    <span className={cn('inline-flex items-center rounded-md px-2 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wide ring-1 ring-inset', typeStyle[type] ?? 'bg-surface-2 text-muted ring-border')}>
      {t(type)}
    </span>
  );
}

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
  const details = [pub.volume && `vol. ${pub.volume}`, pub.issue && `no. ${pub.issue}`, pub.pages && `pp. ${pub.pages}`, pub.publisher].filter(Boolean).join(', ');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(bib);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setPanel('bibtex');
    }
  };

  const linkCls = 'inline-flex min-h-8 items-center gap-1.5 rounded-lg px-2 text-xs font-medium text-muted transition-colors hover:bg-surface-2 hover:text-accent';

  return (
    <article className="card group p-5 transition-[border-color,box-shadow] duration-300 hover:border-accent/35 hover:shadow-lg hover:shadow-accent/5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
        <div className={cn('flex shrink-0 items-center gap-2 sm:flex-col sm:items-start', showYear ? 'sm:w-28' : 'sm:w-24 sm:pt-1')}>
          {showYear && <span className="font-display text-2xl font-semibold leading-none text-fg">{pub.year}</span>}
          <TypeBadge type={pub.type} />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-[17px] font-semibold leading-snug">
            {link ? (
              <a href={link} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                {t(pub.title)}
              </a>
            ) : (
              t(pub.title)
            )}
          </h3>
          {t(pub.title) !== pub.title && (
            <p className="mt-1 text-xs text-subtle">{t("Original title")}: <span lang="en">{pub.title}</span></p>
          )}
          <div className="mt-2">
            <Authors authors={pub.authors} />
          </div>
          <p className="mt-1.5 text-sm">
            <em className="text-fg/90">{pub.venue}</em>
            {details && <span className="text-subtle">, {details}</span>}
            {pub.doi && <span className="ml-2 font-mono text-[11px] text-subtle">doi:{pub.doi}</span>}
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

          <AnimatePresence initial={false}>
            {panel && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden">
                {panel === 'abstract' ? (
                  <p className="mt-3 rounded-xl bg-surface-2/70 p-4 text-sm leading-relaxed text-muted">{t(pub.abstract ?? "")}</p>
                ) : (
                  <pre className="mt-3 overflow-x-auto rounded-xl bg-[#0c1628] p-4 font-mono text-[12px] leading-relaxed text-slate-200">{bib}</pre>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </article>
  );
}
