import { useLanguage } from './i18n/LanguageProvider';
import { Suspense, type ComponentType } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { useSeo } from './hooks/useSeo';
import Layout from './components/Layout';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

export type PageComponents = Record<'About' | 'Projects' | 'ProjectDetail' | 'Publications' | 'Blog' | 'BlogPost' | 'Contact', ComponentType>;

export default function App({ pages }: { pages: PageComponents }) {
  const { t } = useLanguage();
  const location = useLocation();
  useSeo();
  const { About, Projects, ProjectDetail, Publications, Blog, BlogPost, Contact } = pages;
  return (
    <MotionConfig reducedMotion="user">
      <Layout>
        <Suspense fallback={<div className="container-page py-32 text-center text-muted">{t("Loading…")}</div>}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/publications" element={<Publications />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Layout>
    </MotionConfig>
  );
}
