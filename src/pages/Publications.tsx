import { useLanguage } from '../i18n/LanguageProvider';
import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import { publications } from '../data/publications';
import { socialLinks } from '../data/profile';
import { downloadText, toBibTeX } from '../lib/bibtex';
import { normalize } from '../lib/utils';
import { useSeo } from '../hooks/useSeo';
import PublicationItem from '../components/PublicationItem';
import SearchInput from '../components/SearchInput';
import { SocialIcon } from '../components/BrandIcons';
import { EmptyState, FilterButton, PageHeader, Reveal } from '../components/ui';

export default function Publications() {
  const { t } = useLanguage();
  useSeo({
    title: 'Publications',
    path: '/publications',
    description: 'Journal articles, conference papers, workshop papers, tool demos and preprints by Saman Barakat.',
  });
  const [query, setQuery] = useState('');
  const [year, setYear] = useState<string>('All');
  const [type, setType] = useState<string>('All');

  const years = useMemo(() => [...new Set(publications.map((p) => p.year))].sort((a, b) => b - a), []);
  const types = useMemo(() => [...new Set(publications.map((p) => p.type))], []);
  const scholar = socialLinks.find((s) => s.platform === 'scholar');

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return publications
      .filter((p) => (year === 'All' || String(p.year) === year) && (type === 'All' || p.type === type))
      .filter((p) => !q || normalize([p.title, t(p.title), p.venue, ...p.authors].join(' ')).includes(q))
      .sort((a, b) => b.year - a.year);
  }, [query, year, type, t]);

  const grouped = useMemo(() => {
    const map = new Map<number, typeof filtered>();
    filtered.forEach((p) => map.set(p.year, [...(map.get(p.year) ?? []), p]));
    return [...map.entries()];
  }, [filtered]);

  const exportBib = () => downloadText('saman-barakat-publications.bib', filtered.map(toBibTeX).join('\n\n') + '\n', 'application/x-bibtex');

  const stats = types.map((typeOption) => ({ t: typeOption, n: publications.filter((p) => p.type === typeOption).length }));

  return (
    <>
      <PageHeader
        eyebrow={t("Publications")}
        title={t("Research publications")}
        description={t("Peer-reviewed articles and papers on Web API engineering, LLMs for software engineering, and related topics.")}
      >
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-x-6 gap-y-2 rounded-2xl border border-border bg-surface/80 px-5 py-3 backdrop-blur">
            <span className="text-sm">
              <strong className="font-display text-lg">{publications.length}</strong> <span className="text-muted">{t("total")}</span>
            </span>
            {stats.map((s) => (
              <span key={s.t} className="text-sm">
                <strong className="font-display text-lg">{s.n}</strong> <span className="text-muted">{t(s.t).toLowerCase()}</span>
              </span>
            ))}
          </div>
          {scholar && (
            <a href={scholar.url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <SocialIcon platform="scholar" size={16} /> Google Scholar
            </a>
          )}
        </div>
      </PageHeader>

      <section className="container-page py-12">
        <div className="card mb-10 flex flex-col gap-4 p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <SearchInput value={query} onChange={setQuery} placeholder={t("Search by title, author or venue…")} label={t("Search publications")} />
            <div className="flex flex-wrap items-center gap-2">
              <label className="sr-only" htmlFor="year-filter">
                {t("Filter by year")}
              </label>
              <select id="year-filter" value={year} onChange={(e) => setYear(e.target.value)} className="field w-auto min-w-32 cursor-pointer pr-8">
                <option value="All">{t("All years")}</option>
                {years.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
              <button type="button" onClick={exportBib} className="btn-ghost" disabled={filtered.length === 0}>
                <Download size={16} aria-hidden /> {t("Export BibTeX")}
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label={t("Filter by type")}>
            <FilterButton active={type === 'All'} onClick={() => setType('All')}>
              {t("All types")}
            </FilterButton>
            {types.map((typeOption) => (
              <FilterButton key={typeOption} active={type === typeOption} onClick={() => setType(typeOption)} count={publications.filter((p) => p.type === typeOption).length}>
                {t(typeOption)}
              </FilterButton>
            ))}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {filtered.length} {t("publications shown")}
        </p>

        {grouped.length === 0 ? (
          <EmptyState>{t("No publications match your search.")}</EmptyState>
        ) : (
          <div className="space-y-12">
            {grouped.map(([y, items]) => (
              <section key={y} aria-labelledby={`year-${y}`}>
                <div className="sticky top-16 z-10 -mx-1 mb-4 flex items-center gap-4 bg-bg/85 px-1 py-2 backdrop-blur">
                  <h2 id={`year-${y}`} className="font-display text-2xl font-semibold">
                    {y}
                  </h2>
                  <span className="h-px flex-1 bg-border" />
                  <span className="font-mono text-xs text-subtle">
                    {items.length} {items.length === 1 ? t("paper") : t("papers")}
                  </span>
                </div>
                <div className="grid gap-4">
                  {items.map((p, i) => (
                    <Reveal key={p.id} delay={Math.min(i, 4) * 0.04}>
                      <PublicationItem pub={p} showYear={false} />
                    </Reveal>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
