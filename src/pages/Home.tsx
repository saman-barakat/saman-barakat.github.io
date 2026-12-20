import { useLanguage } from '../i18n/LanguageProvider';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Download, FolderGit2, Mail, MapPin } from 'lucide-react';
import { highlights, interests, profile, socialLinks } from '../data/profile';
import { projects } from '../data/projects';
import { publications } from '../data/publications';
import { posts } from '../lib/blog';
import BlogCard from '../components/BlogCard';
import { getIcon } from '../lib/icons';
import { useSeo } from '../hooks/useSeo';
import HeroBackground from '../components/HeroBackground';
import ProjectCard from '../components/ProjectCard';
import PublicationItem from '../components/PublicationItem';
import { SocialIcon } from '../components/BrandIcons';
import { Reveal, SectionHeading } from '../components/ui';

const ease = [0.22, 1, 0.36, 1] as const;

function fillTokens(v: string) {
  return v.replace('{publications}', String(publications.length)).replace('{projects}', String(projects.length)).replace('{posts}', String(posts.length));
}

function Hero() {
  const { t } = useLanguage();
  const item = (i: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 0.08 * i, ease },
  });
  return (
    <section className="relative overflow-hidden">
      <HeroBackground />
      <div className="container-page relative grid grid-cols-1 items-center gap-12 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1.25fr_1fr] lg:gap-16 lg:pb-28 lg:pt-24">
        <div className="min-w-0">
          {profile.currently && (
            <motion.div {...item(0)} className="mb-6">
            <Link to="/contact" className="inline-flex max-w-full items-center gap-2 rounded-2xl border text-left leading-snug sm:rounded-full border-border bg-surface/80 px-3 py-1.5 text-xs font-medium text-muted backdrop-blur transition-colors hover:border-emerald-500/50 hover:text-fg">
              <span className="relative flex size-2 shrink-0">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              <span>{t(profile.currently)}</span>
              <ArrowRight size={13} className="shrink-0" aria-hidden />
            </Link>
            </motion.div>
          )}
          <motion.h1 {...item(1)} className="text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            {profile.name}
          </motion.h1>
          <motion.p {...item(2)} className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm text-accent sm:text-[15px]">
            {profile.roles.map((r, i) => (
              <span key={r} className="flex items-center gap-3">
                {t(r)}
                {i < profile.roles.length - 1 && <span className="text-subtle">/</span>}
              </span>
            ))}
          </motion.p>
          <motion.p {...item(3)} className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
            {t(profile.intro)}
          </motion.p>
          <motion.div {...item(4)} className="mt-9 flex flex-wrap gap-3">
            <Link to="/projects" className="btn-primary">
              <FolderGit2 size={16} aria-hidden /> {t("View Projects")}
            </Link>
            <Link to="/publications" className="btn-ghost">
              <BookOpen size={16} aria-hidden /> {t("Publications")}
            </Link>
            <a href={profile.cvUrl} download className="btn-ghost">
              <Download size={16} aria-hidden /> {t("Download CV")}
            </a>
            <Link to="/contact" className="btn-ghost">
              <Mail size={16} aria-hidden /> {t("Contact Me")}
            </Link>
          </motion.div>
          <motion.div {...item(5)} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} aria-hidden /> {t(profile.location)}
            </span>
            <span className="hidden h-4 w-px bg-border sm:block" />
            <span className="flex items-center gap-1">
              {socialLinks.slice(0, 4).map((s) => (
                <a key={s.platform} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label} className="grid size-9 place-items-center rounded-lg transition-colors hover:bg-surface-2 hover:text-fg">
                  <SocialIcon platform={s.platform} size={17} />
                </a>
              ))}
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="relative mx-auto w-full max-w-[22rem] lg:max-w-none"
        >
          <div className="relative aspect-square">
            <div className="absolute inset-0 rounded-full border border-dashed border-border" />
            <motion.div
              className="absolute inset-0"
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            >
              <span className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-2 shadow-[0_0_14px_var(--accent-2)]" />
              <span className="absolute bottom-[14.6%] left-[14.6%] size-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-accent" />
            </motion.div>
            <div className="absolute inset-[7%] overflow-hidden rounded-full border border-border bg-surface-2 shadow-2xl shadow-navy/20 ring-8 ring-surface">
              <picture>
                <source srcSet={profile.portrait} type="image/webp" />
                <img
                  src={profile.portraitFallback}
                  alt={`${t("Portrait of")} ${profile.name}`}
                  width={640}
                  height={640}
                  fetchPriority="high"
                  className="size-full object-cover"
                />
              </picture>
            </div>
            <div className="card absolute -left-2 bottom-[10%] hidden items-center gap-2.5 px-3.5 py-2.5 shadow-lg sm:flex">
              <span className="grid size-8 place-items-center rounded-lg bg-accent-soft text-accent">
                <BookOpen size={16} aria-hidden />
              </span>
              <span className="text-xs leading-tight">
                <span className="block font-semibold text-fg">{t("PhD, Computer Science")}</span>
                <span className="text-subtle">{t("University of Seville")}</span>
              </span>
            </div>
            <div className="card absolute -right-2 top-[12%] hidden items-center gap-2 px-3 py-2 font-mono text-[11px] text-muted shadow-lg sm:flex">
              <span className="text-accent-2">›</span> LLM · RAG · APIs
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  const { t } = useLanguage();
  useSeo({ path: '/' });
  const featured = projects.filter((p) => p.featured).slice(0, 4);
  const recentPubs = [...publications].sort((a, b) => b.year - a.year).slice(0, 3);

  return (
    <>
      <Hero />

      {/* Highlights */}
      <section aria-label={t("Highlights")} className="border-y border-border bg-surface/60">
        <div className="container-page grid grid-cols-2 divide-border lg:grid-cols-4 lg:divide-x">
          {highlights.map((h, i) => (
            <Reveal key={h.label} delay={i * 0.06} className="px-2 py-8 sm:px-6">
              <p className="font-display text-3xl font-semibold text-fg sm:text-4xl">{fillTokens(t(h.value))}</p>
              <p className="mt-1.5 text-sm text-muted">{t(h.label)}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Interests */}
      <section className="container-page py-24">
        <SectionHeading
          eyebrow={t("Research & interests")}
          title={t("Where software engineering meets AI")}
          description={t("The questions I work on — from grounding language models in real documents to making APIs precise enough for machines to reason about.")}
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {interests.map((it, i) => {
            const Icon = getIcon(it.icon);
            return (
              <Reveal key={it.title} delay={(i % 4) * 0.05}>
                <div className="card group h-full p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5">
                  <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-white dark:group-hover:text-[#06101f]">
                    <Icon size={19} aria-hidden />
                  </span>
                  <h3 className="mt-4 text-[15px] font-semibold">{t(it.title)}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{t(it.description)}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Featured projects */}
      <section className="border-t border-border bg-surface/40 py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow={t("Selected work")}
            title={t("Featured projects")}
            description={t("Research tools and AI applications I have designed and built.")}
            action={
              <Link to="/projects" className="btn-ghost shrink-0">
                {t("View All Projects")} <ArrowRight size={16} aria-hidden />
              </Link>
            }
          />
          <div className="grid gap-6 md:grid-cols-2">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Recent publications */}
      <section className="container-page py-24">
        <SectionHeading
          eyebrow={t("Research")}
          title={t("Recent publications")}
          action={
            <Link to="/publications" className="btn-ghost shrink-0">
              {t("All Publications")} <ArrowRight size={16} aria-hidden />
            </Link>
          }
        />
        <div className="grid gap-4">
          {recentPubs.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05}>
              <PublicationItem pub={p} compact />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Latest writing */}
      {posts.length > 0 && (
        <section className="border-t border-border bg-surface/40 py-24">
          <div className="container-page">
            <SectionHeading
              eyebrow={t("Writing")}
              title={t("Latest articles")}
              action={
                <Link to="/blog" className="btn-ghost shrink-0">
                  {t("All Articles")} <ArrowRight size={16} aria-hidden />
                </Link>
              }
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.slice(0, 3).map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.05}>
                  <BlogCard post={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="container-page pt-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-14 text-center text-white sm:px-12">
            <div className="bg-grid absolute inset-0 opacity-60 [--grid:rgba(255,255,255,0.05)]" aria-hidden />
            <div className="absolute -top-24 left-1/2 size-80 -translate-x-1/2 rounded-full bg-[#22d3ee]/20 blur-3xl" aria-hidden />
            <div className="relative">
              <h2 className="text-3xl font-semibold sm:text-4xl">{t("Let's build something reliable and intelligent")}</h2>
              <p className="mx-auto mt-4 max-w-xl text-slate-300">
                {t("Open to research collaborations, AI engineering roles and projects at the intersection of LLMs and software engineering.")}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link to="/contact" className="btn bg-white text-navy hover:-translate-y-0.5">
                  <Mail size={16} aria-hidden /> {t("Get in touch")}
                </Link>
                <a href={profile.cvUrl} download className="btn border border-white/20 text-white hover:-translate-y-0.5 hover:bg-white/10">
                  <Download size={16} aria-hidden /> {t("Download CV")}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
