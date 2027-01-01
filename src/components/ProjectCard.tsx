import { useLanguage } from '../i18n/LanguageProvider';
import Link from './Link';
import type { Project } from '../types';
import ProjectLinks from './ProjectLinks';
import { Chip } from './ui';

const statusColor: Record<string, string> = {
  Active: 'bg-emerald-500',
  'In development': 'bg-amber-500',
  Stable: 'bg-emerald-500',
  Maintained: 'bg-sky-500',
  'Research prototype': 'bg-violet-500',
  Archived: 'bg-slate-400',
};

export function StatusBadge({ status }: { status: string }) {
  const { t } = useLanguage();
  return (
    <span className="inline-flex items-center gap-1.5 rounded bg-white px-2 py-0.5 text-[13px] font-medium text-[#14204a]">
      <span className={`size-1.5 rounded-full ${statusColor[status] ?? 'bg-slate-400'}`} />
      {t(status)}
    </span>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  const { t } = useLanguage();
  const to = `/projects/${project.slug}`;
  return (
    <article className="card flex h-full flex-col overflow-hidden">
      <Link to={to} className="relative block aspect-[16/9] overflow-hidden bg-cobalt" tabIndex={-1} aria-hidden>
        {project.image && (
          <img
            src={project.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="size-full object-cover"
          />
        )}
        <div className="absolute left-3 top-3">
          <StatusBadge status={project.status} />
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-muted">{t(project.categories[0])}</p>
        <h3 className="mt-1.5 text-xl font-bold">
          <Link to={to} className="hover:text-accent">
            {t(project.title)}
          </Link>
        </h3>
        <p className="mt-2 leading-relaxed text-muted">{t(project.summary)}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={t("Technologies")}>
          {project.tech.slice(0, 5).map((tech) => (
            <li key={tech}>
              <Chip>{t(tech)}</Chip>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
          <Link to={to} className="btn-primary btn-sm">
            {t("View Project")}
          </Link>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}
