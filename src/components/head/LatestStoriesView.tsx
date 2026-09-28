"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Section from "@/components/comp/Section";
import type { Article } from "@/lib/head/types";
import { StoryCard } from "./StoryCard";
import { useT } from "@/providers/LanguageProvider";

export function LatestStoriesView({ articles }: { articles: Article[] }) {
  const t = useT();

  return (
    <Section secStyle="head-scope bg-bg" contStyle="pt-[110px]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--head-cyan)]">
            {t.blog.latest.eyebrow}
          </span>
          <h2 className="mt-3.5 text-[clamp(30px,3.6vw,42px)] font-semibold leading-[1.1] tracking-[-0.05em] text-[var(--head-text)]">
            {t.blog.latest.titleBefore}{" "}
            <span className="head-accent">HEAD</span>.
          </h2>
        </div>
        <Link className="head-text-link" href="/blog">
          {t.blog.latest.explore} <ArrowUpRight size={17} />
        </Link>
      </div>

      {articles.length ? (
        <div className="head-story-grid mt-9">
          {articles.map((article) => (
            <StoryCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="mt-9 grid grid-cols-1 items-center gap-[26px] md:grid-cols-2">
          <p className="text-pretty text-[22px] leading-[1.45] tracking-[-0.035em] text-[var(--head-text)]">
            {t.blog.latest.empty}
          </p>
        </div>
      )}
    </Section>
  );
}
