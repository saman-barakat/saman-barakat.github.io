import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { translate, type Language } from './translations';

const STORAGE_KEY = 'portfolio-language';
const translators = {
  en: (text: string) => translate('en', text),
  es: (text: string) => translate('es', text),
};

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (text: string) => string;
  locale: string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function initialLanguage(): Language {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'es' ? 'es' : 'en';
  } catch {
    return 'en';
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(initialLanguage);
  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // The switcher remains usable when storage is disabled.
    }
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translators[language], locale: language === 'es' ? 'es-ES' : 'en-GB' }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error('useLanguage must be used inside LanguageProvider');
  return value;
}
