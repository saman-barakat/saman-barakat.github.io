import { useLanguage } from '../i18n/LanguageProvider';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { projectCategories, projects } from '../data/projects';
import { normalize } from '../lib/utils';
import { useSeo } from '../hooks/useSeo';
import ProjectCard from '../components/ProjectCard';
import SearchInput from '../components/SearchInput';
import { EmptyState, FilterButton, PageHeader } from '../components/ui';

export default function Projects() {
  const { t } = useLanguage();
  useSeo({
    title: 'Projects',
    path: '/projects',
    description: 'Research tools, AI and RAG applications, and API engineering projects by Saman Barakat.',
  });
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? 'All';
  const [query, setQuery] = useState('');

  const setCategory = (c: string) => {
    const next = new URLSearchParams(params);
    if (c === 'All') next.delete('category');
    else next.set('category', c);
    setParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return projects.filter((p) => {
      const inCat = category === 'All' || p.categories.includes(category as never);
      const inQuery = !q || normalize([p.title, p.summary, ...p.tech, ...p.categories, t(p.summary), ...p.tech.map(t), ...p.categories.map(t)].join(' ')).includes(q);
      return inCat && inQuery;
    });
  }, [category, query, t]);

  const counts = (c: string) => projects.filter((p) => p.categories.includes(c as never)).length;

  return (
    <>
      <PageHeader
        eyebrow={t("Projects")}
        title={t("Research software & AI applications")}
        description={t("Tools for dependency-aware Web APIs, retrieval-augmented generation systems and other projects — from research prototypes to applications you can try.")}
      />
      <section className="container-page py-12">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label={t("Filter by category")}>
            <FilterButton active={category === 'All'} onClick={() => setCategory('All')} count={projects.length}>
              {t("All")}
            </FilterButton>
            {projectCategories
              .filter((c) => counts(c) > 0)
              .map((c) => (
                <FilterButton key={c} active={category === c} onClick={() => setCategory(c)} count={counts(c)}>
                  {t(c)}
                </FilterButton>
              ))}
          </div>
          <SearchInput value={query} onChange={setQuery} placeholder={t("Search projects or tech…")} label={t("Search projects")} />
        </div>

        <p className="sr-only" aria-live="polite">
          {filtered.length} {t("projects shown")}
        </p>

        {filtered.length === 0 ? (
          <EmptyState>{t("No projects match your filters.")}</EmptyState>
        ) : (
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>
    </>
  );
}
