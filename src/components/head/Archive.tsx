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

/* Enquanto o jornal não publica, o grid abaixo do vazio diz o que vem aqui. */
const UPCOMING = [
  {
    title: "Research",
    note: "Papers and readings from the academic board, written out of TAIL and ARIA projects.",
  },
  {
    title: "Projects",
    note: "How each project was built, what worked, and what was dropped along the way.",
  },
  {
    title: "Community",
    note: "Classes, meetups, and the people who pass through the league each cycle.",
  },
];

export function Archive({ articles }: { articles: Article[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const query = params.get("q") || "";
  const category = params.get("category") || "All stories";
  const language = params.get("language") || "all";
  const count = Math.max(6, Number(params.get("count")) || 6);
  const [search, setSearch] = useState(query);
  const [pending, startTransition] = useTransition();
  useEffect(() => setSearch(query), [query]);
  const update = (values: Record<string, string>) => {
    const next = new URLSearchParams(params.toString());
    for (const [key, value] of Object.entries(values))
      value && value !== "all" && value !== "All stories"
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
        (category === "All stories" || article.category === category) &&
        (language === "all" || article.language === language) &&
        `${article.title} ${article.summary} ${article.markdown}`
          .toLocaleLowerCase()
          .includes(query.toLocaleLowerCase()),
    ),
  );
  const isFiltered = Boolean(
    query || category !== "All stories" || language !== "all",
  );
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
        aria-label="Browse stories"
        aria-busy={pending}
      >
        <div className="head-section-heading">
          <div>
            <span className="head-eyebrow">THE JOURNAL</span>
            <h2>
              {isFiltered ? "Find your next idea." : "Fresh perspectives."}
            </h2>
          </div>
          <span className="head-count" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "story" : "stories"}
          </span>
        </div>
        <div className="head-discovery">
          <UnderlineFilter
            options={["All stories", ...categories]}
            value={category}
            onChange={(value) => update({ category: value })}
            label="Filter by category"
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
                aria-label="Search stories"
                placeholder="Search stories…"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <button aria-label="Submit search" type="submit">
                ↵
              </button>
            </form>
            <select
              className="head-select"
              aria-label="Filter by language"
              value={language}
              onChange={(event) => update({ language: event.target.value })}
            >
              <option value="all">All languages</option>
              <option value="en">English</option>
              <option value="pt">Português</option>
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
            <X size={14} /> Clear filters{query && ` · “${query}”`}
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
                  Load more stories <ArrowDown size={16} />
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
                  ? "No stories match. Yet."
                  : "Good things start with an idea."}
              </h3>
              <p>
                {isFiltered
                  ? "Try a different search, category, or language."
                  : "Our next chapter is taking shape. Research, projects, and stories from TAIL will live here."}
              </p>
              {!isFiltered && (
                <Link className="head-button" href="/projects">
                  Meanwhile, see the projects →
                </Link>
              )}
            </div>
            {!isFiltered && (
              <div className="mt-16 grid grid-cols-1 gap-[2px] bg-[#1c1e1f] md:grid-cols-3">
                {UPCOMING.map((item) => (
                  <div
                    key={item.title}
                    className="flex flex-col gap-3 bg-fg px-[26px] pb-8 pt-7"
                  >
                    <span className="font-mono text-[9px] tracking-[0.14em] text-[var(--head-cyan)]">
                      WHAT&rsquo;S COMING HERE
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
