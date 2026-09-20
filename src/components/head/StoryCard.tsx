import Link from "next/link";
import { ArrowUpRight, Headphones, Play } from "lucide-react";
import { dateLabel, readingTime, type Article } from "@/lib/head/types";
import { StoryArtwork } from "./StoryArtwork";

export function StoryCard({
  article,
  featured = false,
}: {
  article: Article;
  featured?: boolean;
}) {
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
          <span className="head-media-badge">
            {audio ? <Headphones size={14} /> : <Play size={14} />}{" "}
            {audio ? "With audio" : "With video"}
          </span>
        )}
      </Link>
      <div className="head-story-copy">
        <div className="head-eyebrow">
          {featured && (
            <span className="head-feature-label">Featured story</span>
          )}
          <span>{article.category}</span>
          <span className="head-language">
            {article.language === "pt" ? "PT" : "EN"}
          </span>
          {article.demo && <span className="head-demo-label">Sample</span>}
        </div>
        <Title>
          <Link href={`/blog/${article.slug}`}>
            {article.title}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </Title>
        <p>{article.summary}</p>
        <div className="head-story-meta">
          <span>{article.authors.join(" & ")}</span>
          <span>
            {dateLabel(article.publishedAt)}
            <span className="head-meta-dot">·</span>
            {readingTime(article.markdown)} min read
          </span>
        </div>
        {featured && (
          <Link href={`/blog/${article.slug}`} className="head-text-link">
            Read the story <ArrowUpRight size={17} />
          </Link>
        )}
      </div>
    </article>
  );
}
