import { StrictMode, lazy } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/inter';
import '@fontsource-variable/sora';
import '@fontsource-variable/jetbrains-mono';
import './index.css';
import App, { type PageComponents } from './App';
import { LanguageProvider } from './i18n/LanguageProvider';
import { ThemeProvider } from './hooks/useTheme';
import { basenameFor, languageFromPath } from './lib/seo';

if (window.location.pathname === '/es') window.history.replaceState(null, '', '/es/' + window.location.search + window.location.hash);
const language = languageFromPath(window.location.pathname);
const basename = basenameFor(language);
const root = document.getElementById('root')!;
// Split the route-specific code. Resolve the initial component before hydration
// so server markup and the first browser render match without a loading flash.
const loaders = {
  About: () => import('./pages/About'),
  Projects: () => import('./pages/Projects'),
  ProjectDetail: () => import('./pages/ProjectDetail'),
  Publications: () => import('./pages/Publications'),
  Blog: () => import('./pages/Blog'),
  BlogPost: () => import('./pages/BlogPost'),
  Contact: () => import('./pages/Contact'),
};
const pages: PageComponents = {
  About: lazy(loaders.About), Projects: lazy(loaders.Projects),
  ProjectDetail: lazy(loaders.ProjectDetail), Publications: lazy(loaders.Publications),
  Blog: lazy(loaders.Blog), BlogPost: lazy(loaders.BlogPost), Contact: lazy(loaders.Contact),
};
const localPath = language === 'es' ? window.location.pathname.slice(3) : window.location.pathname;
function initialPage(path: string): keyof PageComponents | undefined {
  const segments = path.split('/').filter(Boolean);
  if (segments.length === 2 && segments[0] === 'projects') return 'ProjectDetail';
  if (segments.length === 2 && segments[0] === 'blog') return 'BlogPost';
  if (segments.length !== 1) return;
  return ({about:'About', projects:'Projects', publications:'Publications', blog:'Blog', contact:'Contact'} as const)[segments[0] as 'about'|'projects'|'publications'|'blog'|'contact'];
}
async function boot() {
  const initial = initialPage(localPath);
  if (initial) pages[initial] = (await loaders[initial]()).default;
  const app = (
    <StrictMode>
      <BrowserRouter basename={basename}>
        <ThemeProvider>
          <LanguageProvider language={language}>
            <App pages={pages} />
          </LanguageProvider>
        </ThemeProvider>
      </BrowserRouter>
    </StrictMode>
  );
  // Direct requests with filters, or a GitHub Pages fallback, need the actual URL.
  const normalized = (path: string) => path.replace(/\/+$/, '') || '/';
  if (root.dataset.prerendered && normalized(root.dataset.prerendered) === normalized(window.location.pathname) && !window.location.search) {
    hydrateRoot(root, app);
  } else {
    createRoot(root).render(app);
  }
}
void boot();
