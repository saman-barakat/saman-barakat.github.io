import { useLanguage } from '../i18n/LanguageProvider';
import { Briefcase, Download, GraduationCap, Languages, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import { education, experience } from '../data/experience';
import { skillGroups } from '../data/skills';
import { getIcon } from '../lib/icons';
import { formatMonth } from '../lib/utils';
import { useSeo } from '../hooks/useSeo';
import { Chip, PageHeader, Reveal, SectionHeading } from '../components/ui';

export default function About() {
  const { t, locale } = useLanguage();
  useSeo({
    title: 'About',
    path: '/about',
    description: 'Biography, experience, education and skills of Saman Barakat, AI Engineer & Researcher.',
  });

  return (
    <>
      <PageHeader
        eyebrow={t("About")}
        title={t("Engineering AI systems with research rigour")}
        description={t("Building LLM and RAG systems today, grounded in a PhD on making Web APIs precise enough for machines to reason about.")}
      />

      {/* Biography */}
      <section className="container-page grid gap-12 py-20 lg:grid-cols-[1fr_20rem]">
        <div className="space-y-5 text-[17px] leading-[1.75] text-muted">
          {profile.bio.map((p, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <p className={i === 0 ? 'text-xl leading-relaxed text-fg' : ''}>{t(p)}</p>
            </Reveal>
          ))}
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card overflow-hidden">
            <picture>
              <source srcSet={profile.portrait} type="image/webp" />
              <img src={profile.portraitFallback} alt={`${t("Portrait of")} ${profile.name}`} width={640} height={640} loading="lazy" className="aspect-[4/3] w-full object-cover object-top" />
            </picture>
            <div className="space-y-4 p-5 text-sm">
              <div>
                <p className="font-display text-lg font-semibold">{profile.name}</p>
                <p className="text-muted">{profile.roles.map(t).join(' · ')}</p>
              </div>
              <ul className="space-y-2 text-muted">
                <li className="flex items-center gap-2">
                  <MapPin size={15} aria-hidden /> {t(profile.location)}
                </li>
                <li className="flex items-center gap-2">
                  <Mail size={15} aria-hidden />
                  <a href={`mailto:${profile.email}`} className="truncate hover:text-accent">
                    {profile.email}
                  </a>
                </li>
              </ul>
              <div>
                <p className="mb-2 flex items-center gap-2 font-medium text-fg">
                  <Languages size={15} aria-hidden /> {t("Languages")}
                </p>
                <ul className="grid grid-cols-2 gap-1.5">
                  {profile.languages.map((l) => (
                    <li key={l.name} className="rounded-lg bg-surface-2/70 px-2.5 py-1.5">
                      <span className="block text-fg">{t(l.name)}</span>
                      <span className="text-xs text-subtle">{t(l.level)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex gap-2 pt-1">
                <a href={profile.cvUrl} download className="btn-primary btn-sm flex-1">
                  <Download size={14} aria-hidden /> CV
                </a>
                <Link to="/contact" className="btn-ghost btn-sm flex-1">
                  {t("Contact")}
                </Link>
              </div>
            </div>
          </div>
        </aside>
      </section>

      {/* Experience */}
      <section id="experience" className="border-t border-border bg-surface/40 py-20">
        <div className="container-page">
          <SectionHeading eyebrow={t("Career")} title={t("Experience")} />
          <ol className="relative ml-3 border-l border-border sm:ml-4">
            {experience.map((e, i) => (
              <li key={i} className="relative pb-10 pl-8 last:pb-0 sm:pl-10">
                <span className="absolute -left-[9px] top-1.5 grid size-[18px] place-items-center rounded-full border border-border bg-bg">
                  <span className={`size-2 rounded-full ${i === 0 ? 'bg-accent-2' : 'bg-subtle/60'}`} />
                </span>
                <Reveal>
                  <div className="card p-5 sm:p-6">
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                      <div>
                        <h3 className="text-lg font-semibold">{t(e.role)}</h3>
                        <p className="mt-0.5 flex items-center gap-1.5 text-sm font-medium text-accent">
                          <Briefcase size={14} aria-hidden /> {t(e.organization)}
                        </p>
                      </div>
                      <div className="shrink-0 text-sm sm:text-right">
                        <p className="font-mono text-xs text-fg">
                          {formatMonth(e.start, locale)} – {formatMonth(e.end, locale)}
                        </p>
                        <p className="text-subtle">{t(e.location)}</p>
                      </div>
                    </div>
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                      {e.points.map((pt, j) => (
                        <li key={j} className="flex gap-2.5">
                          <span className="mt-2 size-1 shrink-0 rounded-full bg-accent-2" aria-hidden />
                          {t(pt)}
                        </li>
                      ))}
                    </ul>
                    {e.tags && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {e.tags.map((tag) => (
                          <Chip key={tag}>{t(tag)}</Chip>
                        ))}
                      </div>
                    )}
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="container-page py-20">
        <SectionHeading eyebrow={t("Academic background")} title={t("Education")} />
        <div className="grid gap-5 md:grid-cols-3">
          {education.map((ed, i) => (
            <Reveal key={ed.degree} delay={i * 0.06}>
              <div className="card relative h-full overflow-hidden p-6">
                <span className="absolute right-0 top-0 h-1 w-full bg-gradient-to-r from-accent to-accent-2 opacity-80" aria-hidden />
                <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                  <GraduationCap size={19} aria-hidden />
                </span>
                <p className="mt-5 font-mono text-xs text-subtle">
                  {formatMonth(ed.start, locale)} – {formatMonth(ed.end, locale)}
                </p>
                <h3 className="mt-1 text-lg font-semibold leading-snug">{t(ed.degree)}</h3>
                <p className="mt-1 text-sm font-medium text-fg/80">{t(ed.institution)}</p>
                <p className="text-sm text-subtle">{t(ed.location)}</p>
                {ed.note && <p className="mt-3 text-sm leading-relaxed text-muted">{t(ed.note)}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="border-t border-border bg-surface/40 py-20">
        <div className="container-page">
          <SectionHeading eyebrow={t("Toolbox")} title={t("Skills")} description={t("Technologies and methods I use in research and engineering work.")} />
          <div className="grid gap-5 md:grid-cols-2">
            {skillGroups.map((g, i) => {
              const Icon = getIcon(g.icon);
              return (
                <Reveal key={g.title} delay={(i % 2) * 0.06}>
                  <div className="card h-full p-6">
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                        <Icon size={19} aria-hidden />
                      </span>
                      <h3 className="text-lg font-semibold">{t(g.title)}</h3>
                    </div>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {g.skills.map((s) => (
                        <li key={s} className="rounded-lg border border-border bg-bg px-3 py-1.5 text-sm text-fg transition-colors hover:border-accent/50 hover:text-accent">
                          {t(s)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
