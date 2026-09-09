"use client";

import { LANGUAGES, type Language } from "@/common/i18n/dictionaries";
import { useLanguage } from "@/providers/LanguageProvider";

const LABELS: Record<Language, string> = { en: "EN", pt: "PT" };

export function ToggleLang() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.common.toggleLanguage}
      className="inline-flex items-center gap-1"
    >
      {LANGUAGES.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => setLang(option)}
          aria-pressed={lang === option}
          className={`rounded-md px-3 py-2 text-xs font-medium transition-all duration-300 ${
            lang === option
              ? "bg-bg-active text-white"
              : "bg-transparent text-neutral hover:bg-bg-hover"
          }`}
        >
          {LABELS[option]}
        </button>
      ))}
    </div>
  );
}

export default ToggleLang;
