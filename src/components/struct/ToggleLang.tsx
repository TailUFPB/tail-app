"use client";

import { Button } from "@/components/ui/button";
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
        <Button
          key={option}
          type="button"
          onClick={() => setLang(option)}
          aria-pressed={lang === option}
          variant="ghost"
          size="sm"
        >
          {LABELS[option]}
        </Button>
      ))}
    </div>
  );
}

export default ToggleLang;
