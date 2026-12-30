import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { LanguageProvider } from './i18n/LanguageProvider';
import { ThemeProvider } from './hooks/useTheme';
import About from './pages/About';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Publications from './pages/Publications';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';
import { basenameFor, localizedPath, pageSeo, routes, jsonLd, SITE } from './lib/seo';
import type { Language } from './i18n/translations';

const pages = { About, Projects, ProjectDetail, Publications, Blog, BlogPost, Contact };
export { localizedPath, pageSeo, routes, jsonLd, SITE };
export function render(path: string, language: Language) {
  const location = localizedPath(path, language);
  return renderToString(
    <StaticRouter location={location} basename={basenameFor(language)}>
      <ThemeProvider>
        <LanguageProvider language={language}>
          <App pages={pages} />
        </LanguageProvider>
      </ThemeProvider>
    </StaticRouter>,
  );
}
