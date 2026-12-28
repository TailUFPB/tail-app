"use client";

import * as React from "react";
import {
  dictionaries,
  LANGUAGES,
  type Dictionary,
  type Language,
} from "@/common/i18n/dictionaries";
import {
  DEFAULT_LANGUAGE,
  detectLanguage,
  LANGUAGE_STORAGE_KEY,
} from "@/common/i18n/detect";

type LanguageContextValue = {
  lang: Language;
  /** False until the reader's stored or detected language is applied. */
  ready: boolean;
  setLang: (lang: Language) => void;
  t: Dictionary;
};

const LanguageContext =
  React.createContext<LanguageContextValue | null>(null);

const isLanguage = (value: unknown): value is Language =>
  LANGUAGES.includes(value as Language);

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // Starts at the default so server and first client render match; the stored
  // choice is applied right after mount.
  const [lang, setLangState] =
    React.useState<Language>(DEFAULT_LANGUAGE);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    setLangState(
      isLanguage(stored) ? stored : detectLanguage(window.navigator.languages),
    );
    setReady(true);
  }, []);

  React.useEffect(() => {
    document.documentElement.lang = lang;
    // Reveal the page once the language the boot script asked for is rendered.
    if (document.documentElement.dataset.langPending === lang)
      delete document.documentElement.dataset.langPending;
  }, [lang]);

  const setLang = React.useCallback((next: Language) => {
    setLangState(next);
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
  }, []);

  const value = React.useMemo(
    () => ({ lang, ready, setLang, t: dictionaries[lang] }),
    [lang, ready, setLang],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = React.useContext(LanguageContext);
  if (!context)
    throw new Error("useLanguage must be used within a LanguageProvider");
  return context;
}

/** Shortcut for components that only need the strings. */
export const useT = () => useLanguage().t;
