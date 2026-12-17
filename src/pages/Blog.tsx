import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { blogCategories } from '../data/blog';
import { posts } from '../lib/blog';
import { normalize } from '../lib/utils';
import { useSeo } from '../hooks/useSeo';
import BlogCard from '../components/BlogCard';
import SearchInput from '../components/SearchInput';
import { EmptyState, FilterButton, PageHeader, Reveal } from '../components/ui';

export default function Blog() {
  useSeo({
    title: 'Blog',
    path: '/blog',
    description: 'Articles on AI engineering, LLMs, RAG, software engineering, API engineering and research.',
  });
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? 'All';
  const tag = params.get('tag');
  const [query, setQuery] = useState('');

  const update = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  // Show only categories that actually have posts (configured ones first).
  const categories = useMemo(() => {
    const used = new Set(posts.map((p) => p.category));
    return [...blogCategories.filter((c) => used.has(c)), ...[...used].filter((c) => !blogCategories.includes(c))];
  }, []);

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return posts.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        (!tag || p.tags.includes(tag)) &&
        (!q || normalize([p.title, p.description, p.category, ...p.tags].join(' ')).includes(q)),
    );
  }, [category, tag, query]);

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Notes on AI, LLMs & software engineering"
        description="Technical articles, research summaries, tutorials and lessons learned from building intelligent software."
      />
      <section className="container-page py-12">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            <FilterButton active={category === 'All'} onClick={() => update('category', null)} count={posts.length}>
              All
            </FilterButton>
            {categories.map((c) => (
              <FilterButton key={c} active={category === c} onClick={() => update('category', c)} count={posts.filter((p) => p.category === c).length}>
                {c}
              </FilterButton>
            ))}
          </div>
          <SearchInput value={query} onChange={setQuery} placeholder="Search articles…" label="Search articles" />
        </div>

        {tag && (
          <p className="mb-6 text-sm text-muted">
            Tagged <span className="chip">#{tag}</span>{' '}
            <button type="button" className="ml-1 text-accent hover:underline" onClick={() => update('tag', null)}>
              clear
            </button>
          </p>
        )}

        {filtered.length === 0 ? (
          <EmptyState>No articles found.</EmptyState>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.05}>
                <BlogCard post={p} />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
