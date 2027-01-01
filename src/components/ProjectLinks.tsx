import { useLanguage } from '../i18n/LanguageProvider';
import { BookOpen, ExternalLink, FileText } from 'lucide-react';
import type { Project } from '../types';
import { cn } from '../lib/utils';
import { GitHubIcon } from './BrandIcons';

/** Renders only the link buttons that are configured in projects.ts. */
export default function ProjectLinks({ project, size = 'sm', className }: { project: Project; size?: 'sm' | 'md'; className?: string }) {
  const { t } = useLanguage();
  const { github, demo, docs, paper } = project.links;
  const sm = size === 'sm' ? 'btn-sm' : '';
  const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;
  if (!github && !demo && !docs && !paper) return null;
  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {demo && (
        <a href={demo} {...ext} className={cn(sm ? 'btn-ghost' : 'btn-accent', sm)}>
          <ExternalLink size={14} aria-hidden /> {t("Live Demo")}
        </a>
      )}
      {github && (
        <a href={github} {...ext} className={cn('btn-ghost', sm)}>
          <GitHubIcon size={14} /> GitHub
        </a>
      )}
      {docs && (
        <a href={docs} {...ext} className={cn('btn-ghost', sm)}>
          <BookOpen size={14} aria-hidden /> {t("Docs")}
        </a>
      )}
      {paper && (
        <a href={paper} {...ext} className={cn('btn-ghost', sm)}>
          <FileText size={14} aria-hidden /> {t("Paper")}
        </a>
      )}
    </div>
  );
}
