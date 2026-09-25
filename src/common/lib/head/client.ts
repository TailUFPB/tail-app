import type { Language } from "@/common/i18n/dictionaries";

/** Admin requests carry the interface language so API errors come back translated. */
export const apiHeaders = (language: Language, json = true) => ({
  ...(json ? { "Content-Type": "application/json" } : {}),
  "x-tail-lang": language,
});
