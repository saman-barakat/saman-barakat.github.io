import { useLanguage } from '../i18n/LanguageProvider';
import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Link, { withSlash } from './Link';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { navItems } from '../data/navigation';
import { profile } from '../data/profile';
import { useTheme } from '../hooks/useTheme';
import { cn } from '../lib/utils';
import { localizedPath, supportsSpanish } from '../lib/seo';

function isActive(pathname: string, to: string) {
  const path = pathname.replace(/\/+$/, '') || '/';
  return to === '/' ? path === '/' : path === to || path.startsWith(to + '/');
}

export function ThemeToggle() {
  const { t } = useLanguage();
  const { theme, toggle } = useTheme();
  const dark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? t("Switch to light theme") : t("Switch to dark theme")}
      title={dark ? t("Light mode") : t("Dark mode")}
      className="relative grid size-10 place-items-center overflow-hidden rounded-xl border border-border bg-surface text-muted transition-colors hover:text-fg"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: -14, opacity: 0, rotate: -40 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 14, opacity: 0, rotate: 40 }}
          transition={{ duration: 0.2 }}
        >
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

function LanguageToggle() {
  const { language, t } = useLanguage();
  const { pathname, search, hash } = useLocation();
  return (
    <div role="group" aria-label={t('Language')} className="flex h-10 shrink-0 items-center rounded-xl border border-border bg-surface p-0.5">
      {(['en', 'es'] as const).map((option) => (
        <a
          key={option}
          href={localizedPath(option === 'es' && !supportsSpanish(pathname) ? '/blog' : pathname, option) + search + hash}
          hrefLang={option}
          lang={option}
          aria-label={option === 'en' ? 'English' : 'Español'}
          aria-current={language === option ? 'page' : undefined}
          className={cn('grid h-9 min-w-9 place-items-center rounded-lg px-1.5 text-xs font-semibold transition-colors', language === option ? 'bg-fg text-bg' : 'text-muted hover:text-fg')}
        >
          {option.toUpperCase()}
        </a>
      ))}
    </div>
  );
}

export function Logo() {
  const { t } = useLanguage();
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label={`${profile.name} — ${t("home")}`}>
      <span className="relative grid size-9 place-items-center rounded-xl bg-navy font-display text-sm font-bold text-white shadow-sm ring-1 ring-white/10">
        SB
        <span className="absolute right-1 top-1 size-1.5 rounded-full bg-[#22d3ee]" />
      </span>
      <span className="hidden flex-col leading-tight sm:flex">
        <span className="font-display text-[15px] font-semibold">{profile.name}</span>
        <span className="font-mono text-[10.5px] text-subtle">{t("Research · AI Engineering")}</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300',
        scrolled || open
          ? 'border-b border-border/80 bg-bg/80 shadow-[0_1px_20px_-12px_rgba(0,0,0,0.25)] backdrop-blur-xl'
          : 'border-b border-transparent',
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav aria-label={t("Main")} className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {navItems.map(({ label, to, icon: Icon }) => {
              const active = isActive(pathname, to);
              return (
                <li key={to}>
                  <NavLink
                    to={withSlash(to)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'relative flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                      active ? 'text-fg' : 'text-muted hover:text-fg',
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-lg bg-surface-2 ring-1 ring-border"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <Icon size={15} className={cn('hidden lg:block', active ? 'text-accent' : 'opacity-70')} aria-hidden />
                    {t(label)}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            className="grid size-10 place-items-center rounded-xl border border-border bg-surface text-fg xl:hidden"
            aria-label={open ? t("Close menu") : t("Open menu")}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label={t("Mobile")}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden xl:hidden"
          >
            <ul className="container-page grid gap-1 pb-4 pt-1">
              {navItems.map(({ label, to, icon: Icon }) => {
                const active = isActive(pathname, to);
                return (
                  <li key={to}>
                    <NavLink
                      to={withSlash(to)}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'flex min-h-12 items-center gap-3 rounded-xl px-3 text-base font-medium',
                        active ? 'bg-surface-2 text-fg ring-1 ring-border' : 'text-muted hover:bg-surface-2/60 hover:text-fg',
                      )}
                    >
                      <Icon size={18} className={active ? 'text-accent' : ''} aria-hidden />
                      {t(label)}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
