import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Language, DICTIONARY } from '../lib/i18n';

interface LanguageStore {
  language: Language;
  dir: 'rtl' | 'ltr';
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: typeof DICTIONARY.ar;
}

export const useLanguageStore = create<LanguageStore>()(
  persist(
    (set, get) => ({
      language: 'ar',
      dir: 'rtl',
      t: DICTIONARY.ar,
      setLanguage: (lang: Language) => {
        const dir = lang === 'ar' ? 'rtl' : 'ltr';
        if (typeof document !== 'undefined') {
          document.documentElement.dir = dir;
          document.documentElement.lang = lang;
        }
        set({
          language: lang,
          dir,
          t: DICTIONARY[lang],
        });
      },
      toggleLanguage: () => {
        const current = get().language;
        const next: Language = current === 'ar' ? 'en' : 'ar';
        get().setLanguage(next);
      },
    }),
    {
      name: 'fasel-lang-storage',
    }
  )
);
