import { useLanguage } from '../i18n/LanguageProvider';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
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
    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[10.5px] font-medium text-white backdrop-blur">
      <span className={`size-1.5 rounded-full ${statusColor[status] ?? 'bg-slate-400'}`} />
      {t(status)}
    </span>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  const { t } = useLanguage();
  const to = `/projects/${project.slug}`;
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.3 }}
      className="card group relative flex h-full flex-col overflow-hidden transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5"
    >
      <Link to={to} className="relative block aspect-[16/9] overflow-hidden bg-navy" tabIndex={-1} aria-hidden>
        {project.image && (
          <img
            src={project.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
        <div className="absolute left-3 top-3">
          <StatusBadge status={project.status} />
        </div>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[11px] uppercase tracking-wider text-accent-2">{t(project.categories[0])}</p>
        <h3 className="mt-1.5 text-lg font-semibold">
          <Link to={to} className="inline-flex items-start gap-1 hover:text-accent">
            {t(project.title)}
            <ArrowUpRight size={16} className="mt-1 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{t(project.summary)}</p>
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
    </motion.article>
  );
}
