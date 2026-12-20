import { useLanguage } from '../i18n/LanguageProvider';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';

export default function NotFound() {
  const { t } = useLanguage();
  useSeo({ title: t("Page not found"), path: '/404' });
  return (
    <section className="container-page grid min-h-[60vh] place-items-center py-24 text-center">
      <div>
        <p className="font-mono text-sm text-accent-2">404</p>
        <h1 className="mt-3 text-4xl font-semibold">{t("This page doesn't exist")}</h1>
        <p className="mt-3 text-muted">{t("The link may be outdated, or the page may have moved.")}</p>
        <Link to="/" className="btn-primary mt-8">
          <ArrowLeft size={16} aria-hidden /> {t("Back to home")}
        </Link>
      </div>
    </section>
  );
}
