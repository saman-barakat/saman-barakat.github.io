import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageProvider';
import { pageSeo, jsonLd } from '../lib/seo';

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = value;
}

/** Keep SPA navigation metadata in sync with the prerendered HTML. */
export function useSeo() {
  const { pathname } = useLocation();
  const { language } = useLanguage();
  useEffect(() => {
    const seo = pageSeo(pathname, language);
    document.title = seo.title;
    document.documentElement.lang = language;
    setMeta('name', 'description', seo.description);
    setMeta('name', 'robots', seo.indexable ? 'index, follow' : 'noindex, follow');
    setMeta('property', 'og:title', seo.title);
    setMeta('property', 'og:description', seo.description);
    setMeta('property', 'og:url', seo.canonical);
    setMeta('property', 'og:locale', seo.locale);
    setMeta('property', 'og:type', seo.type);
    setMeta('property', 'og:image', seo.image);
    setMeta('name', 'twitter:title', seo.title);
    setMeta('name', 'twitter:description', seo.description);
    setMeta('name', 'twitter:image', seo.image);
    document.head.querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang], script#page-schema, meta[property="og:locale:alternate"]').forEach(el => el.remove());
    if (seo.indexable) {
      const canonical = document.createElement('link');
      canonical.rel = 'canonical'; canonical.href = seo.canonical;
      document.head.append(canonical);
      for (const alternate of seo.alternates) {
        const link = document.createElement('link');
        link.rel = 'alternate'; link.hreflang = alternate.lang; link.href = alternate.href;
        document.head.append(link);
      }
      if (seo.alternates.length) {
        const alt = document.createElement('meta'); alt.setAttribute('property', 'og:locale:alternate'); alt.content = language === 'en' ? 'es_ES' : 'en_GB'; document.head.append(alt);
      }
      const schema = document.createElement('script');
      schema.id = 'page-schema'; schema.type = 'application/ld+json'; schema.text = jsonLd(seo.schema); document.head.append(schema);
    }
  }, [pathname, language]);
}
