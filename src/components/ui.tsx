import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

/** Fades content in as it scrolls into view (disabled for reduced-motion users). */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between', className)}>
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>
        {description && <p className="mt-3 text-base leading-relaxed text-muted">{description}</p>}
      </div>
      {action}
    </div>
  );
}

/** Top-of-page header used by every inner page. */
export function PageHeader({ eyebrow, title, description, children }: { eyebrow: string; title: string; description?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
      <div
        className="pointer-events-none absolute -right-32 -top-40 size-[28rem] rounded-full opacity-40 blur-3xl dark:opacity-25"
        style={{ background: 'radial-gradient(circle, var(--accent-2), transparent 65%)' }}
        aria-hidden
      />
      <div className="container-page relative py-16 sm:py-20">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="eyebrow mb-4">{eyebrow}</p>
          <h1 className="max-w-3xl text-4xl font-semibold sm:text-5xl">{title}</h1>
          {description && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{description}</p>}
          {children}
        </motion.div>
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
        'inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 text-sm font-medium transition-colors',
        active ? 'border-fg bg-fg text-bg' : 'border-border bg-surface text-muted hover:border-accent/50 hover:text-fg',
      )}
    >
      {children}
      {count !== undefined && <span className={cn('font-mono text-[11px]', active ? 'opacity-70' : 'text-subtle')}>{count}</span>}
    </button>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <div className="card px-6 py-14 text-center text-muted">{children}</div>;
}
