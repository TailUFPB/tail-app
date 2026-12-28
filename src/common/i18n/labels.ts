import type { Dictionary } from "./dictionaries";

/**
 * Categories and statuses are stored in the database and
 * travel in the URL, so the value stays in English and only the label changes.
 */
export const categoryLabel = (t: Dictionary, value: string) =>
  t.labels.categories[value as keyof Dictionary["labels"]["categories"]] ??
  value;

export const statusLabel = (t: Dictionary, value: string) =>
  t.labels.status[value as keyof Dictionary["labels"]["status"]] ?? value;
