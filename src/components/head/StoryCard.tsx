"use client";
import Link from "next/link";
import { ArrowUpRight, Headphones, Play } from "lucide-react";
import { dateLabel, readingTime, type Article } from "@/lib/head/types";
import { StoryArtwork } from "./StoryArtwork";
import { useLanguage } from "@/providers/LanguageProvider";
import { categoryLabel } from "@/common/i18n/labels";

export function StoryCard({
  article,
  featured = false,
}: {
  article: Article;
  featured?: boolean;
}) {
  const { lang, t } = useLanguage();
  const Title = featured ? "h2" : "h3";
  const audio = /"audio"/.test(article.markdown);
  const video = /"video(?:\s|\")/.test(article.markdown);
  return (
    <article className={featured ? "head-featured" : "head-story"}>
      <Link
        className="head-story-image"
        href={`/blog/${article.slug}`}
        tabIndex={-1}
        aria-hidden="true"
      >
        {/* Authored media supports arbitrary HTTPS hosts; no image proxy is used. */}
        {article.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={article.cover}
            alt=""
            loading={featured ? "eager" : "lazy"}
          />
        ) : (
          <StoryArtwork category={article.category} large={featured} />
        )}
        {(audio || video) && (
          <span className="type-caption absolute top-4 left-4 flex items-center gap-2 rounded-sm bg-background/90 px-3 py-1">
            {audio ? <Headphones size={14} /> : <Play size={14} />}{" "}
            {audio ? t.blog.story.withAudio : t.blog.story.withVideo}
          </span>
        )}
      </Link>
      <div className="min-w-0">
        <div className="type-eyebrow flex flex-wrap items-center gap-3 text-primary">
          {featured && (
            <span className="text-foreground">{t.blog.story.featured}</span>
          )}
          <span>{categoryLabel(t, article.category)}</span>
          <span className="border-l pl-3 text-muted-foreground">
            {article.language === "pt" ? "PT" : "EN"}
          </span>
          {article.demo && (
            <span className="rounded-sm border px-1 text-muted-foreground">
              {t.blog.story.sample}
            </span>
          )}
        </div>
        <Title className={featured ? "type-h1 my-4" : "type-h3 my-3"}>
          <Link href={`/blog/${article.slug}`}>
            {article.title}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </Title>
        <p className={featured ? "type-muted" : "type-subtext"}>
          {article.summary}
        </p>
        <div className="type-helper mt-6 flex flex-col gap-1">
          <span className="text-foreground">{article.authors.join(" & ")}</span>
          <span>
            {dateLabel(article.publishedAt, lang)}
            <span className="px-2">·</span>
            {readingTime(article.markdown)} {t.blog.story.minRead}
          </span>
        </div>
        {featured && (
          <Link
            href={`/blog/${article.slug}`}
            className="type-link mt-6 inline-flex items-center gap-2"
          >
            {t.blog.story.readPost} <ArrowUpRight size={17} />
          </Link>
        )}
      </div>
    </article>
  );
}
