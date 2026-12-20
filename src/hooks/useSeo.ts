import { useEffect } from 'react';
import { profile } from '../data/profile';

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = value;
}

/** Sets the page title, description, canonical URL and social meta tags. */
export function useSeo({ title, description, path, image }: { title?: string; description?: string; path: string; image?: string }) {
  useEffect(() => {
    const fullTitle = title ? `${title} · ${profile.name}` : `${profile.name} — ${profile.shortTitle}`;
    const desc = description ?? profile.intro.slice(0, 160);
    const url = new URL(path, profile.siteUrl).toString();
    document.title = fullTitle;
    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:url', url);
    if (image) setMeta('property', 'og:image', new URL(image, profile.siteUrl).toString());
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = url;
  }, [title, description, path, image]);
}
