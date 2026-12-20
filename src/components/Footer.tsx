import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { navItems } from '../data/navigation';
import { profile, socialLinks } from '../data/profile';
import { SocialIcon } from './BrandIcons';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-surface/50">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-lg font-semibold">{profile.name}</p>
          <p className="mt-2 max-w-sm text-sm text-muted">{profile.shortTitle}. Based in {profile.location}.</p>
          <a href={`mailto:${profile.email}`} className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline">
            <Mail size={15} aria-hidden /> {profile.email}
          </a>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow mb-3">Navigate</p>
          <ul className="grid grid-flow-col grid-cols-2 grid-rows-3 gap-x-6 gap-y-2 text-sm">
            {navItems.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="text-muted hover:text-fg">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow mb-3">Elsewhere</p>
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
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p>Built with React, TypeScript &amp; Tailwind · Hosted on GitHub Pages</p>
        </div>
      </div>
    </footer>
  );
}
