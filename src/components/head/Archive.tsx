"use client";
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
import { useT } from "@/providers/LanguageProvider";
import { categoryLabel } from "@/common/i18n/labels";

/* "All posts" and the category names travel in the URL, so they stay in
   English; only their labels follow the interface language. */
const ALL = "All posts";

export function Archive({ articles }: { articles: Article[] }) {
  const t = useT();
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
  );
  const isFiltered = Boolean(query || category !== ALL || language !== "all");
  const featured = isFiltered
    ? undefined
    : selectArticleVersions(articles).find((article) => article.featured);
  const stories = filtered.filter((article) => article.id !== featured?.id);
  return (
    <>
      {featured && (
        <div className="head-feature-wrap">
          <StoryCard article={featured} featured />
        </div>
      )}
      <section
        className="head-archive"
        aria-label={t.blog.archive.browseLabel}
        aria-busy={pending}
      >
        <div className="head-section-heading">
          <div>
            <span className="head-eyebrow">{t.blog.archive.eyebrow}</span>
            <h2>
              {isFiltered
                ? t.blog.archive.titleFiltered
                : t.blog.archive.titleDefault}
            </h2>
          </div>
          <span className="head-count" aria-live="polite">
            {filtered.length}{" "}
            {filtered.length === 1
              ? t.blog.archive.countOne
              : t.blog.archive.countOther}
          </span>
        </div>
        <div className="head-discovery">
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
          <div className="head-search-tools">
            <form
              className="head-search"
              onSubmit={(event) => {
                event.preventDefault();
                update({ q: search.trim() });
              }}
            >
              <Search size={17} aria-hidden="true" />
              <input
                aria-label={t.blog.archive.searchLabel}
                placeholder={t.blog.archive.searchPlaceholder}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <button aria-label={t.blog.archive.submitSearch} type="submit">
                ↵
              </button>
            </form>
            <select
              className="head-select"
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
          <button
            className="head-clear"
            onClick={() => {
              setSearch("");
              startTransition(() => router.replace("/blog", { scroll: false }));
            }}
          >
            <X size={14} /> {t.blog.archive.clearFilters}
            {query && ` · “${query}”`}
          </button>
        )}
        {stories.length ? (
          <>
            <div className="head-story-grid">
              {stories.slice(0, count).map((article) => (
                <StoryCard key={article.id} article={article} />
              ))}
            </div>
            {stories.length > count && (
              <div className="head-load-more">
                <button
                  className="head-button secondary"
                  disabled={pending}
                  onClick={() => update({ count: String(count + 6) })}
                >
                  {t.blog.archive.loadMore} <ArrowDown size={16} />
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="head-empty">
              <span className="head-empty-mark">h.</span>
              <h3>
                {isFiltered
                  ? t.blog.archive.emptyFilteredTitle
                  : t.blog.archive.emptyTitle}
              </h3>
              <p>
                {isFiltered
                  ? t.blog.archive.emptyFilteredBody
                  : t.blog.archive.emptyBody}
              </p>
              {!isFiltered && (
                <Link className="head-button" href="/projects">
                  {t.blog.archive.seeProjects}
                </Link>
              )}
            </div>
            {!isFiltered && (
              <div className="mt-16 grid grid-cols-1 gap-[2px] bg-[#1c1e1f] md:grid-cols-3">
                {t.blog.archive.upcoming.map((item) => (
                  <div
                    key={item.title}
                    className="flex flex-col gap-3 bg-fg px-[26px] pb-8 pt-7"
                  >
                    <span className="font-mono text-[9px] tracking-[0.14em] text-[var(--head-cyan)]">
                      {t.blog.archive.upcomingEyebrow}
                    </span>
                    <p className="text-[19px] font-semibold tracking-[-0.04em] text-[var(--head-text)]">
                      {item.title}
                    </p>
                    <p className="text-[12.5px] leading-[1.75] text-[var(--head-muted)]">
                      {item.note}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}
