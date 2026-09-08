import { z } from "zod";

export const categories = [
  "Projects",
  "Research",
  "Classes",
  "Community",
] as const;
export const languages = { en: "English", pt: "Português" } as const;
export const safeUrl = (value: string) => {
  if (!value) return true;
  if (/[\\\u0000-\u0020]/.test(value)) return false;
  if (/^\/(?!\/)/.test(value)) return true;
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
};
const url = z
  .string()
  .max(2048)
  .refine(safeUrl, "Use an HTTPS URL or a path starting with /.");
export const contentSchema = z.object({
  title: z.string().trim().max(160),
  summary: z.string().trim().max(400),
  markdown: z.string().max(200_000),
  category: z.enum(categories),
  language: z.enum(["en", "pt"]),
  authors: z.array(z.string().trim().min(1).max(100)).max(12),
  cover: url,
  coverAlt: z.string().max(300),
  relatedUrl: url,
  relatedLabel: z.string().max(100),
  demo: z.boolean().default(false),
});
export type Content = z.infer<typeof contentSchema>;
export type Post = {
  id: string;
  translationKey?: string;
  slug: string;
  draft: Content;
  live: Content | null;
  scheduled: Content | null;
  scheduledAt: string | null;
  publishedAt: string | null;
  updatedAt: string | null;
  savedAt: string;
  version: number;
  previewVersion: number | null;
  featured: boolean;
};
export type Article = Content & {
  id: string;
  translationKey?: string;
  translations?: { language: "en" | "pt"; slug: string }[];
  slug: string;
  publishedAt: string;
  updatedAt: string | null;
  featured: boolean;
};
export type LanguageVersion = {
  id: string;
  language: "en" | "pt";
  published: boolean;
};
export function selectArticleVersions(
  articles: Article[],
  preferredLanguage: "en" | "pt" = "en",
) {
  const groups = new Map<string, Article>();
  for (const article of articles) {
    const key = article.translationKey || article.id;
    const selected = groups.get(key);
    if (
      !selected ||
      (selected.language !== preferredLanguage &&
        article.language === preferredLanguage)
    )
      groups.set(key, article);
  }
  return [...groups.values()].sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
}
export type Revision = {
  id: string;
  content: Content;
  action: string;
  actor: string;
  createdAt: string;
};
export type Admin = {
  githubId: string;
  login: string;
  grantedBy: string;
  createdAt: string;
};
export type Actor = { githubId: string; login: string; owner: boolean };
export const blankContent: Content = {
  title: "",
  summary: "",
  markdown: "",
  category: "Research",
  language: "en",
  authors: ["TAIL"],
  cover: "",
  coverAlt: "",
  relatedUrl: "",
  relatedLabel: "",
  demo: false,
};
export const readingTime = (markdown: string) =>
  Math.max(1, Math.ceil(markdown.trim().split(/\s+/).length / 220));
export const postStatus = (post: Post) =>
  post.scheduledAt ? "Scheduled" : post.live ? "Published" : "Draft";
export function dateLabel(value: string, language = "en") {
  return new Intl.DateTimeFormat(language === "pt" ? "pt-BR" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}
