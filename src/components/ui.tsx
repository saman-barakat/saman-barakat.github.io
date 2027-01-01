import type { ReactNode } from 'react';
import { cn } from '../lib/utils';

export function SectionHeading({ title, description, action, className }: { title: string; description?: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={cn('mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between', className)}>
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
        {description && <p className="mt-3 text-lg leading-relaxed text-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}

/** Top-of-page header used by every inner page. */
export function PageHeader({ title, description, children }: { title: string; description?: ReactNode; children?: ReactNode }) {
  return (
    <section className="on-cobalt">
      <div className="container-page py-12 sm:py-16">
        <h1 className="max-w-3xl text-4xl font-bold leading-[1.1] sm:text-5xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">{description}</p>}
        {children}
      </div>
    </section>
  );
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn('chip', className)}>{children}</span>;
}

export function FilterButton({ active, onClick, children, count }: { active: boolean; onClick: () => void; children: ReactNode; count?: number }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'inline-flex min-h-10 items-center gap-1.5 rounded-md border px-3 text-sm font-medium transition-colors',
        active ? 'border-accent bg-accent text-white dark:text-[#0e1430]' : 'border-border bg-surface text-muted hover:border-accent/50 hover:text-fg',
      )}
    >
      {children}
      {count !== undefined && <span className={cn('text-[13px] tabular-nums', active ? 'opacity-85' : 'text-subtle')}>{count}</span>}
    </button>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <div className="card px-6 py-14 text-center text-muted">{children}</div>;
}
