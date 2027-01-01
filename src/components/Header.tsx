import { useLanguage } from '../i18n/LanguageProvider';
import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Link, { withSlash } from './Link';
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
      className="relative grid size-10 place-items-center overflow-hidden rounded-md border border-border bg-surface text-muted transition-colors hover:text-fg"
    >
      {dark ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
    </button>
  );
}

function LanguageToggle() {
  const { language, t } = useLanguage();
  const { pathname, search, hash } = useLocation();
  return (
    <div role="group" aria-label={t('Language')} className="flex h-10 shrink-0 items-center rounded-md border border-border bg-surface p-0.5">
      {(['en', 'es'] as const).map((option) => (
        <a
          key={option}
          href={localizedPath(option === 'es' && !supportsSpanish(pathname) ? '/blog' : pathname, option) + search + hash}
          hrefLang={option}
          lang={option}
          aria-label={option === 'en' ? 'English' : 'Español'}
          aria-current={language === option ? 'page' : undefined}
          className={cn('grid h-9 min-w-9 place-items-center rounded-lg px-1.5 text-xs font-semibold transition-colors', language === option ? 'bg-accent text-white dark:text-[#0e1430]' : 'text-muted hover:text-fg')}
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
      <span className="font-display text-lg font-bold [font-stretch:112%]">{profile.name}</span>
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
        'sticky top-0 z-50 ',
        scrolled || open
          ? 'border-b border-border bg-bg'
          : 'border-b border-transparent bg-bg',
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav aria-label={t("Main")} className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {navItems.map(({ label, to }) => {
              const active = isActive(pathname, to);
              return (
                <li key={to}>
                  <NavLink
                    to={withSlash(to)}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'flex min-h-10 items-center border-b-2 px-3 text-[15px] font-medium transition-colors',
                      active ? 'border-sun text-fg' : 'border-transparent text-muted hover:text-fg',
                    )}
                  >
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
            className="grid size-10 place-items-center rounded-md border border-border bg-surface text-fg lg:hidden"
            aria-label={open ? t("Close menu") : t("Open menu")}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

        {open && (
          <nav id="mobile-menu" aria-label={t("Mobile")} className="lg:hidden">
            <ul className="container-page grid gap-1 pb-4 pt-1">
              {navItems.map(({ label, to, icon: Icon }) => {
                const active = isActive(pathname, to);
                return (
                  <li key={to}>
                    <NavLink
                      to={withSlash(to)}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'flex min-h-12 items-center gap-3 rounded-md px-3 text-base font-medium',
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
          </nav>
        )}
    </header>
  );
}
