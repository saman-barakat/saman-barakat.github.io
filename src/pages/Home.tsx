import { useLanguage } from '../i18n/LanguageProvider';
import { Download, Mail } from 'lucide-react';
import { interests, profile } from '../data/profile';
import { projects } from '../data/projects';
import { publications } from '../data/publications';
import { posts } from '../lib/blog';
import BlogCard from '../components/BlogCard';
import Link from '../components/Link';
import ProjectLinks from '../components/ProjectLinks';
import PublicationItem from '../components/PublicationItem';
import RequestCheck from '../components/RequestCheck';
import { SectionHeading } from '../components/ui';
import type { Project } from '../types';

const SUITE = 'idl-tool-suite';

function Hero() {
  const { t } = useLanguage();
  return (
    <section className="on-cobalt">
      <div className="container-page grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-20">
        <div className="min-w-0">
          <picture>
            <source srcSet={profile.portrait} type="image/webp" />
            <img src={profile.portraitFallback} alt={`${t("Portrait of")} ${profile.name}`} width={640} height={640} fetchPriority="high" className="size-28 rounded-lg object-cover sm:size-36" />
          </picture>
          <h1 className="mt-7 text-5xl font-bold leading-none sm:text-6xl xl:text-7xl">{profile.name}</h1>
          <p className="mt-4 text-xl font-semibold text-sun sm:text-2xl">{t(profile.shortTitle)}</p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90 sm:text-xl sm:leading-relaxed">{t(profile.intro)}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/projects" className="btn bg-sun text-[#14204a] hover:bg-white">{t("View Projects")}</Link>
            <a href={profile.cvUrl} download className="btn border border-white/50 text-white hover:bg-white hover:text-[#14204a]">
              <Download size={17} aria-hidden /> {t("Download CV")}
            </a>
          </div>
          {profile.currently && (
            <p className="mt-7 text-[15px] text-white/85">
              {t(profile.currently)}.{' '}
              <Link to="/contact" className="font-semibold text-white underline underline-offset-4">{t("Contact Me")}</Link>
            </p>
          )}
        </div>
        <RequestCheck />
      </div>
    </section>
  );
}

function FeaturedProject({ project, parts = [] }: { project: Project; parts?: Project[] }) {
  const { t } = useLanguage();
  return (
    <article className="grid gap-6 border-t border-border py-10 first:border-t-0 first:pt-0 lg:grid-cols-2 lg:gap-12">
      {project.image && <img src={project.image} alt="" width={800} height={450} loading="lazy" decoding="async" className="aspect-[16/9] w-full rounded-lg object-cover" />}
      <div>
        <h3 className="text-2xl font-bold">
          <Link to={`/projects/${project.slug}`} className="hover:text-accent">{t(project.title)}</Link>
        </h3>
        <p className="mt-2 text-lg leading-relaxed text-muted">{t(project.summary)}</p>
        <p className="mt-3 text-[15px] text-subtle">{project.tech.map(t).join(', ')}</p>
        <ProjectLinks project={project} className="mt-5" />
        {parts.length > 0 && (
          <>
            <h4 className="mt-8 font-bold">{t("The tools in the suite")}</h4>
            <ul className="mt-3 space-y-3">
              {parts.map((part) => (
                <li key={part.slug}>
                  <Link to={`/projects/${part.slug}`} className="text-link">{t(part.title)}</Link>
                  <p className="mt-0.5 text-[15px] leading-relaxed text-muted">{t(part.summary)}</p>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </article>
  );
}

export default function Home() {
  const { t } = useLanguage();
  // Tools that belong to the IDL Tool Suite are listed under it instead of as separate cards.
  const parts = projects.filter((p) => p.context === 'Part of the IDL Tool Suite');
  const featured = projects.filter((p) => p.featured && !parts.includes(p));
  const recentPubs = [...publications].sort((a, b) => b.year - a.year).slice(0, 4);

  return (
    <>
      <Hero />

      <section className="container-page py-16 sm:py-24">
        <SectionHeading
          title={t("Featured projects")}
          description={t("Research tools and AI applications I have designed and built.")}
          action={<Link to="/projects" className="text-link">{t("View All Projects")} ({projects.length})</Link>}
        />
        {featured.map((p) => <FeaturedProject key={p.slug} project={p} parts={p.slug === SUITE ? parts : []} />)}
      </section>

      <section className="bg-surface-2 py-16 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <SectionHeading
            title={t("Where software engineering meets AI")}
            description={t("The questions I work on — from grounding language models in real documents to making APIs precise enough for machines to reason about.")}
            className="mb-0 self-start lg:sticky lg:top-24"
          />
          <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {interests.map((it) => (
              <div key={it.title}>
                <dt className="text-lg font-bold">{t(it.title)}</dt>
                <dd className="mt-1 leading-relaxed text-muted">{t(it.description)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="container-page py-16 sm:py-24">
        <SectionHeading
          title={t("Recent publications")}
          action={<Link to="/publications" className="text-link">{t("All Publications")} ({publications.length})</Link>}
        />
        {recentPubs.map((p) => <PublicationItem key={p.id} pub={p} compact />)}
      </section>

      {posts.length > 0 && (
        <section className="container-page pb-16 sm:pb-24">
          <SectionHeading
            title={t("Latest articles")}
            action={<Link to="/blog" className="text-link">{t("All Articles")} ({posts.length})</Link>}
          />
          {posts.slice(0, 3).map((p) => <BlogCard key={p.slug} post={p} />)}
        </section>
      )}

      <section className="on-cobalt">
        <div className="container-page grid gap-8 py-14 sm:py-20 lg:grid-cols-[1.5fr_auto] lg:items-center">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">{t("Let's build something reliable and intelligent")}</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">
              {t("Open to research collaborations, AI engineering roles and projects at the intersection of LLMs and software engineering.")}
            </p>
          </div>
          <Link to="/contact" className="btn justify-self-start bg-sun text-[#14204a] hover:bg-white">
            <Mail size={17} aria-hidden /> {t("Get in touch")}
          </Link>
        </div>
      </section>
    </>
  );
}
