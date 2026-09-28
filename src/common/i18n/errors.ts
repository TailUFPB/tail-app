import { dictionaries, type Language } from "./dictionaries";
import { DEFAULT_LANGUAGE } from "./detect";

export type ErrorKey = keyof (typeof dictionaries)["en"]["errors"];

const keys = new Set(Object.keys(dictionaries.en.errors));

export const isErrorKey = (value: string): value is ErrorKey => keys.has(value);

/** Resolves an error key into a message, filling `{name}` placeholders. */
export function errorMessage(
  key: ErrorKey,
  language: Language = DEFAULT_LANGUAGE,
  params: Record<string, string> = {},
) {
  return Object.entries(params).reduce(
    (text, [name, value]) => text.replace(`{${name}}`, value),
    dictionaries[language].errors[key] as string,
  );
}
