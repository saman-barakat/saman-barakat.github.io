import { useLanguage } from '../i18n/LanguageProvider';
import { Download, Languages, Mail, MapPin } from 'lucide-react';
import Link from '../components/Link';
import { profile } from '../data/profile';
import { education, experience } from '../data/experience';
import { skillGroups } from '../data/skills';
import { formatMonth } from '../lib/utils';
import { PageHeader, SectionHeading } from '../components/ui';

export default function About() {
  const { t, locale } = useLanguage();

  return (
    <>
      <PageHeader
        title={t("Engineering AI systems with research rigour")}
        description={t("Building LLM and RAG systems today, grounded in a PhD on making Web APIs precise enough for machines to reason about.")}
      />

      <section className="container-page grid gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_20rem]">
        <div className="space-y-5 text-[17px] leading-[1.75] text-muted">
          {profile.bio.map((p, i) => (
            <div key={i}>
              <p className={i === 0 ? 'text-xl leading-relaxed text-fg' : ''}>{t(p)}</p>
            </div>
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
                <p className="font-display text-lg font-bold">{profile.name}</p>
                <p className="text-muted">{t(profile.shortTitle)}</p>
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

      <section id="experience" className="bg-surface-2 py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading title={t("Experience")} />
          <ol>
            {experience.map((e) => (
              <li key={e.role + e.start} className="grid gap-3 border-t border-border py-8 md:grid-cols-[14rem_1fr] md:gap-10">
                <div className="text-[15px] text-muted">
                  <p className="font-semibold text-fg">{formatMonth(e.start, locale)} – {formatMonth(e.end, locale)}</p>
                  <p>{t(e.location)}</p>
                </div>
                <div className="max-w-3xl">
                  <h3 className="text-xl font-bold">{t(e.role)}</h3>
                  <p className="mt-0.5 font-medium text-accent">{t(e.organization)}</p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-relaxed text-muted marker:text-subtle">
                    {e.points.map((pt) => <li key={pt}>{t(pt)}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="education" className="container-page py-16 sm:py-20">
        <SectionHeading title={t("Education")} />
        <ol>
          {education.map((ed) => (
            <li key={ed.degree} className="grid gap-2 border-t border-border py-6 md:grid-cols-[14rem_1fr] md:gap-10">
              <p className="text-[15px] font-semibold">{formatMonth(ed.start, locale)} – {formatMonth(ed.end, locale)}</p>
              <div>
                <h3 className="text-xl font-bold">{t(ed.degree)}</h3>
                <p className="text-muted">{t(ed.institution)}, {t(ed.location)}</p>
                {ed.note && <p className="mt-2 leading-relaxed text-muted">{t(ed.note)}</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="skills" className="container-page pb-16 sm:pb-24">
        <SectionHeading title={t("Skills")} description={t("Technologies and methods I use in research and engineering work.")} />
        <dl>
          {skillGroups.map((g) => (
            <div key={g.title} className="grid gap-2 border-t border-border py-5 md:grid-cols-[14rem_1fr] md:gap-10">
              <dt className="font-bold">{t(g.title)}</dt>
              <dd className="leading-relaxed text-muted">{g.skills.map(t).join(', ')}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
