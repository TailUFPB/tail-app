"use client";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowDown, Search, X } from "lucide-react";
import {
  categories,
  selectArticleVersions,
  type Article,
} from "@/lib/head/types";
import { StoryCard } from "./StoryCard";
import { UnderlineFilter } from "./UnderlineFilter";
import { useLanguage } from "@/providers/LanguageProvider";
import { categoryLabel } from "@/common/i18n/labels";

/* "All posts" and the category names travel in the URL, so they stay in
   English; only their labels follow the interface language. */
const ALL = "All posts";

export function Archive({ articles }: { articles: Article[] }) {
  const { lang, t } = useLanguage();
  const router = useRouter();
  const params = useSearchParams();
  const query = params.get("q") || "";
  const category = params.get("category") || ALL;
  const language = params.get("language") || "all";
  const count = Math.max(6, Number(params.get("count")) || 6);
  const [search, setSearch] = useState(query);
  const [pending, startTransition] = useTransition();
  useEffect(() => setSearch(query), [query]);
  const update = (values: Record<string, string>) => {
    const next = new URLSearchParams(params.toString());
    for (const [key, value] of Object.entries(values))
      value && value !== "all" && value !== ALL
        ? next.set(key, value)
        : next.delete(key);
    if (!values.count) next.delete("count");
    startTransition(() =>
      router.replace(`/blog${next.size ? `?${next}` : ""}`, { scroll: false }),
    );
  };
  const filtered = selectArticleVersions(
    articles.filter(
      (article) =>
        (category === ALL || article.category === category) &&
        (language === "all" || article.language === language) &&
        `${article.title} ${article.summary} ${article.markdown}`
          .toLocaleLowerCase()
          .includes(query.toLocaleLowerCase()),
    ),
    lang,
  );
  const isFiltered = Boolean(query || category !== ALL || language !== "all");
  const featured = isFiltered
    ? undefined
    : selectArticleVersions(articles, lang).find(
        (article) => article.featured,
      );
  const stories = filtered.filter((article) => article.id !== featured?.id);
  return (
    <>
      {featured && (
        <div className="pb-12">
          <StoryCard article={featured} featured />
        </div>
      )}
      <section
        className="border-t pt-8 pb-16 lg:pb-24"
        aria-label={t.blog.archive.browseLabel}
        aria-busy={pending}
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="type-eyebrow flex flex-wrap items-center gap-3 text-primary">
              {t.blog.archive.eyebrow}
            </span>
            <h2 className="mt-3 type-h2">
              {isFiltered
                ? t.blog.archive.titleFiltered
                : t.blog.archive.titleDefault}
            </h2>
          </div>
          <span className="type-helper whitespace-nowrap" aria-live="polite">
            {filtered.length}{" "}
            {filtered.length === 1
              ? t.blog.archive.countOne
              : t.blog.archive.countOther}
          </span>
        </div>
        <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <UnderlineFilter
            options={[ALL, ...categories].map((option) => ({
              value: option,
              label:
                option === ALL ? t.labels.allPosts : categoryLabel(t, option),
            }))}
            value={category}
            onChange={(value) => update({ category: value })}
            label={t.blog.archive.filterCategory}
          />
          <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] lg:w-96 lg:shrink-0">
            <form
              className="relative min-w-0"
              onSubmit={(event) => {
                event.preventDefault();
                update({ q: search.trim() });
              }}
            >
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                size={20}
                aria-hidden="true"
              />
              <Input
                className="pl-10 pr-12"
                aria-label={t.blog.archive.searchLabel}
                placeholder={t.blog.archive.searchPlaceholder}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0"
                aria-label={t.blog.archive.submitSearch}
                type="submit"
              >
                ↵
              </Button>
            </form>
            <select
              className="field"
              aria-label={t.blog.archive.filterLanguage}
              value={language}
              onChange={(event) => update({ language: event.target.value })}
            >
              <option value="all">{t.labels.allLanguages}</option>
              <option value="en">{t.labels.languages.en}</option>
              <option value="pt">{t.labels.languages.pt}</option>
            </select>
          </div>
        </div>
        {isFiltered && (
          <Button
            variant="link"
            className="mb-4 max-w-full break-all px-0"
            onClick={() => {
              setSearch("");
              startTransition(() => router.replace("/blog", { scroll: false }));
            }}
          >
            <X size={14} /> {t.blog.archive.clearFilters}
            {query && ` · “${query}”`}
          </Button>
        )}
        {stories.length ? (
          <>
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {stories.slice(0, count).map((article) => (
                <StoryCard key={article.id} article={article} />
              ))}
            </div>
            {stories.length > count && (
              <div className="mt-12 text-center">
                <Button
                  variant="outline"
                  disabled={pending}
                  onClick={() => update({ count: String(count + 6) })}
                >
                  {t.blog.archive.loadMore} <ArrowDown size={16} />
                </Button>
              </div>
            )}
          </>
        ) : (
          <>
            <EmptyState
              as="h3"
              variant={isFiltered ? "search" : "default"}
              title={
                isFiltered
                  ? t.blog.archive.emptyFilteredTitle
                  : t.blog.archive.emptyTitle
              }
              description={
                isFiltered
                  ? t.blog.archive.emptyFilteredBody
                  : t.blog.archive.emptyBody
              }
            >
              {!isFiltered && (
                <Button asChild>
                  <Link href="/projects">{t.blog.archive.seeProjects}</Link>
                </Button>
              )}
            </EmptyState>
            {!isFiltered && (
              <div className="mt-12 grid gap-6 md:grid-cols-3">
                {t.blog.archive.upcoming.map((item) => (
                  <Card
                    variant="flat"
                    key={item.title}
                    className="flex flex-col gap-3 p-6"
                  >
                    <span className="type-eyebrow text-primary">
                      {t.blog.archive.upcomingEyebrow}
                    </span>
                    <p className="type-h4">{item.title}</p>
                    <p className="type-subtext">{item.note}</p>
                  </Card>
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}
