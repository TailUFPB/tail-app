import { LANGUAGES, type Language } from "./dictionaries";

export const DEFAULT_LANGUAGE: Language = "en";
export const LANGUAGE_STORAGE_KEY = "tail-lang";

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

/**
 * Runs before the first paint. Pages are prerendered in the default language, so
 * when the reader needs another one this hides the page (see globals.css) until
 * LanguageProvider has applied it. Must agree with detectLanguage.
 */
export const LANGUAGE_BOOT_SCRIPT = `try{var a=${JSON.stringify(LANGUAGES)},s=localStorage.getItem("${LANGUAGE_STORAGE_KEY}"),l=a.includes(s)?s:(navigator.languages||[]).map(function(t){return t.toLowerCase().split("-")[0]}).find(function(t){return a.includes(t)});if(l&&l!=="${DEFAULT_LANGUAGE}")document.documentElement.dataset.langPending=l}catch(e){}`;
