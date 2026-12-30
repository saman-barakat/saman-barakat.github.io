import { useEffect, useState } from 'react';
import { useLanguage } from '../i18n/LanguageProvider';

type Choice = 'granted' | 'denied';
declare global {
  interface Window {
    siteAnalytics?: { getChoice: () => Choice | null; setChoice: (choice: Choice) => void };
  }
}

export default function AnalyticsConsent() {
  const { language } = useLanguage();
  const es = language === 'es';
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState<Choice | null>(null);

  useEffect(() => {
    const saved = window.siteAnalytics?.getChoice() ?? null;
    setChoice(saved);
    setOpen(saved === null);
  }, []);

  function choose(next: Choice) {
    window.siteAnalytics?.setChoice(next);
    setChoice(next);
    setOpen(false);
  }

  return (
    <>
      <button type="button" className="text-left text-subtle underline-offset-2 hover:text-fg hover:underline" aria-expanded={open} aria-controls={open ? 'analytics-preferences' : undefined} onClick={() => setOpen(v => !v)}>
        {es ? 'Preferencias de analítica' : 'Analytics preferences'}
      </button>
      {open && (
        <section id="analytics-preferences" aria-labelledby="analytics-preferences-title" className="fixed inset-x-4 bottom-4 z-[110] mx-auto max-w-xl rounded-2xl border border-border bg-surface p-5 text-sm text-fg shadow-xl sm:left-auto sm:right-6 sm:bottom-6 sm:mx-0">
          <h2 id="analytics-preferences-title" className="font-display text-lg font-semibold">{es ? 'Analítica opcional' : 'Optional analytics'}</h2>
          <p className="mt-2 leading-relaxed text-muted">
            {es ? 'Con tu permiso, utilizo Google Analytics para entender cómo se usa este sitio web. Puede guardar cookies de analítica; no habilito el consentimiento publicitario. Puedes cambiar tu elección en cualquier momento desde el pie de página.' : 'With your permission, I use Google Analytics to understand how this website is used. It may store analytics cookies; advertising consent stays off. You can change your choice at any time using the footer.'}
            {' '}
            <a className="text-accent underline" href={`https://policies.google.com/technologies/partner-sites?hl=${es ? 'es' : 'en'}`} target="_blank" rel="noopener noreferrer">{es ? 'Cómo utiliza Google los datos' : 'How Google uses data'}</a>.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" className="btn-ghost flex-1 border border-border" onClick={() => choose('denied')}>{es ? 'Rechazar analítica' : 'Reject analytics'}</button>
            <button type="button" className="btn-ghost flex-1 border border-border" onClick={() => choose('granted')}>{es ? 'Aceptar analítica' : 'Accept analytics'}</button>
          </div>
          {choice !== null && <button className="mt-3 text-xs text-muted hover:text-fg underline" type="button" onClick={() => setOpen(false)}>{es ? 'Cerrar sin cambios' : 'Close without changes'}</button>}
        </section>
      )}
    </>
  );
}
