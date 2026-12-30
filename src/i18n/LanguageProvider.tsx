import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { translate, type Language } from './translations';

const translators = {
  en: (text: string) => translate('en', text),
  es: (text: string) => translate('es', text),
};
interface LanguageContextValue {
  language: Language;
  t: (text: string) => string;
  locale: string;
}
const LanguageContext = createContext<LanguageContextValue | null>(null);

// The URL, not local storage, controls the language for both visitors and crawlers.
export function LanguageProvider({ children, language }: { children: ReactNode; language: Language }) {
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  return (
    <LanguageContext.Provider value={{ language, t: translators[language], locale: language === 'es' ? 'es-ES' : 'en-GB' }}>
      {children}
    </LanguageContext.Provider>
  );
}
export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage must be used inside LanguageProvider');
  return value;
}
