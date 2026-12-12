"use client";
import type { Article } from "@/lib/head/types";
import { StoryCard } from "./StoryCard";
import { useT } from "@/providers/LanguageProvider";

export function RelatedPosts({ articles }: { articles: Article[] }) {
  const t = useT();
  if (!articles.length) return null;
  return (
    <section className="border-t section-space">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="type-eyebrow flex flex-wrap items-center gap-3 text-primary">
            {t.blog.related.eyebrow}
          </span>
          <h2 className="mt-3 type-h2">{t.blog.related.title}</h2>
        </div>
      </div>
      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((post) => (
          <StoryCard key={post.id} article={post} />
        ))}
      </div>
    </section>
  );
}
