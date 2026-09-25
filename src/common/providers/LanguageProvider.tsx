"use client";

import * as React from "react";
import {
  dictionaries,
  LANGUAGES,
  type Dictionary,
  type Language,
} from "@/common/i18n/dictionaries";
import { DEFAULT_LANGUAGE, detectLanguage } from "@/common/i18n/detect";

const STORAGE_KEY = "tail-lang";

type LanguageContextValue = {
  lang: Language;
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

  React.useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    setLangState(
      isLanguage(stored) ? stored : detectLanguage(window.navigator.languages),
    );
  }, []);

  React.useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = React.useCallback((next: Language) => {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const value = React.useMemo(
    () => ({ lang, setLang, t: dictionaries[lang] }),
    [lang, setLang],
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
