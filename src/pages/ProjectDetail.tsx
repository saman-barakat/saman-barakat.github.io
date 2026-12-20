import { useLanguage } from '../i18n/LanguageProvider';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, ExternalLink, Layers } from 'lucide-react';
import { projects } from '../data/projects';
import { publications } from '../data/publications';
import { useSeo } from '../hooks/useSeo';
import ProjectLinks from '../components/ProjectLinks';
import PublicationItem from '../components/PublicationItem';
import { StatusBadge } from '../components/ProjectCard';
import { Chip, Reveal } from '../components/ui';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { t } = useLanguage();
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  useSeo({ title: project?.title ?? t("Project not found"), description: project?.summary, path: `/projects/${slug}`, image: project?.image?.endsWith('.svg') ? undefined : project?.image });

  if (!project) return <NotFound />;

  const related = publications.filter((p) => p.project === project.slug);
  const next = projects[(index + 1) % projects.length];
  const hasLinks = Object.values(project.links).some(Boolean);

  return (
    <article>
      <div className="container-page pt-10">
        <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
          <ArrowLeft size={15} aria-hidden /> {t("All projects")}
        </Link>
      </div>

      <header className="container-page grid gap-10 pb-12 pt-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <div className="flex flex-wrap gap-2">
            {project.categories.map((c) => (
              <Link key={c} to={`/projects?category=${encodeURIComponent(c)}`} className="chip hover:text-accent">
                {t(c)}
              </Link>
            ))}
          </div>
          <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">{t(project.title)}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{t(project.summary)}</p>
          <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {project.year && (
              <div className="flex items-center gap-1.5">
                <dt className="sr-only">{t("Period")}</dt>
                <Calendar size={15} aria-hidden />
                <dd>{project.year}</dd>
              </div>
            )}
            {project.context && (
              <div className="flex items-center gap-1.5">
                <dt className="sr-only">{t("Context")}</dt>
                <Layers size={15} aria-hidden />
                <dd>{t(project.context)}</dd>
              </div>
            )}
          </dl>
          {hasLinks ? (
            <ProjectLinks project={project} size="md" className="mt-8" />
          ) : (
            <p className="mt-8 text-sm text-subtle">{t("Links to the code and live application will be added soon.")}</p>
          )}
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-navy shadow-2xl shadow-navy/20">
          {project.image && <img src={project.image} alt={`${t(project.title)} — ${t("illustration")}`} className="aspect-[16/9] w-full object-cover" />}
          <div className="absolute left-4 top-4">
            <StatusBadge status={t(project.status)} />
          </div>
        </div>
      </header>

      <div className="container-page grid gap-12 border-t border-border py-14 lg:grid-cols-[1fr_18rem]">
        <div>
          <h2 className="text-2xl font-semibold">{t("Overview")}</h2>
          <div className="mt-4 space-y-4 text-[17px] leading-[1.75] text-muted">
            {project.description.map((d, i) => (
              <p key={i}>{t(d)}</p>
            ))}
          </div>

          {project.highlights && (
            <Reveal>
              <h2 className="mt-12 text-2xl font-semibold">{t("Key capabilities")}</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.highlights.map((h) => (
                  <li key={h} className="card flex items-start gap-3 p-4 text-sm">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent-2" aria-hidden />
                    {t(h)}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {related.length > 0 && (
            <Reveal>
              <h2 className="mt-12 text-2xl font-semibold">{t("Related publications")}</h2>
              <div className="mt-5 grid gap-4">
                {related.map((p) => (
                  <PublicationItem key={p.id} pub={p} compact />
                ))}
              </div>
            </Reveal>
          )}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="card p-5">
            <h2 className="eyebrow mb-3">{t("Technology")}</h2>
            <ul className="flex flex-wrap gap-1.5">
              {project.tech.map((tech) => (
                <li key={tech}>
                  <Chip>{t(tech)}</Chip>
                </li>
              ))}
            </ul>
          </div>
          {project.repositories && project.repositories.length > 0 && (
            <div className="card p-5">
              <h2 className="eyebrow mb-3">{t("Repositories & links")}</h2>
              <ul className="grid gap-1">
                {project.repositories.map((r) => (
                  <li key={r.url}>
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="flex min-h-9 items-center justify-between gap-2 rounded-lg px-2 text-sm text-muted hover:bg-surface-2 hover:text-accent">
                      {t(r.label)} <ExternalLink size={13} aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="card p-5">
            <h2 className="eyebrow mb-3">{t("Status")}</h2>
            <p className="text-sm">{t(project.status)}</p>
          </div>
          {next && next.slug !== project.slug && (
            <Link to={`/projects/${next.slug}`} className="card group block p-5 transition hover:border-accent/40">
              <span className="eyebrow">{t("Next project")}</span>
              <span className="mt-2 flex items-center justify-between gap-2 font-display font-semibold group-hover:text-accent">
                {t(next.title)} <ArrowRight size={16} aria-hidden />
              </span>
            </Link>
          )}
        </aside>
      </div>
    </article>
  );
}
