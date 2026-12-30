import { useLanguage } from '../i18n/LanguageProvider';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { navItems } from '../data/navigation';
import { profile, socialLinks } from '../data/profile';
import { SocialIcon } from './BrandIcons';
import AnalyticsConsent from './AnalyticsConsent';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="mt-24 border-t border-border bg-surface/50">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-lg font-semibold">{profile.name}</p>
          <p className="mt-2 max-w-sm text-sm text-muted">{t(profile.shortTitle)}. {t("Based in")} {t(profile.location)}.</p>
          <a href={`mailto:${profile.email}`} className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline">
            <Mail size={15} aria-hidden /> {profile.email}
          </a>
        </div>
        <nav aria-label={t("Footer")}>
          <p className="eyebrow mb-3">{t("Navigate")}</p>
          <ul className="grid grid-flow-col grid-cols-2 grid-rows-3 gap-x-6 gap-y-2 text-sm">
            {navItems.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="text-muted hover:text-fg">
                  {t(n.label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow mb-3">{t("Elsewhere")}</p>
          <ul className="flex flex-wrap gap-2">
            {socialLinks.map((s) => (
              <li key={s.platform}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="grid size-10 place-items-center rounded-xl border border-border bg-surface text-muted transition hover:-translate-y-0.5 hover:text-accent"
                >
                  <SocialIcon platform={s.platform} size={17} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}. {t("All rights reserved.")}</p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 sm:justify-end">
            <AnalyticsConsent />
            <p>{t("Built with React, TypeScript & Tailwind · Hosted on GitHub Pages")}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
