"use client";
import type { Article } from "@/lib/head/types";
import { StoryCard } from "./StoryCard";
import { useT } from "@/providers/LanguageProvider";

export function RelatedPosts({ articles }: { articles: Article[] }) {
  const t = useT();
  if (!articles.length) return null;
  return (
    <section className="head-related">
      <div className="head-section-heading">
        <div>
          <span className="head-eyebrow">{t.blog.related.eyebrow}</span>
          <h2>{t.blog.related.title}</h2>
        </div>
      </div>
      <div className="head-story-grid">
        {articles.map((post) => (
          <StoryCard key={post.id} article={post} />
        ))}
      </div>
    </section>
  );
}
