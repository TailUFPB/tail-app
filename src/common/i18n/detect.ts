import { LANGUAGES, type Language } from "./dictionaries";

export const DEFAULT_LANGUAGE: Language = "en";

/**
 * First preference the site can actually serve. Tags come from
 * `navigator.languages`, so they look like "pt-BR", "en-US" or "es".
 */
export function detectLanguage(
  preferred: readonly string[] | undefined,
): Language {
  for (const tag of preferred ?? []) {
    const base = tag.toLowerCase().split("-")[0];
    const match = LANGUAGES.find((language) => language === base);
    if (match) return match;
  }
  return DEFAULT_LANGUAGE;
}
