"use client";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { dateLabel, readingTime, type Article } from "@/lib/head/types";
import { useLanguage } from "@/providers/LanguageProvider";
import { categoryLabel, languageLabel } from "@/common/i18n/labels";
import { articleHeadings } from "@/lib/head/markdown";
import { Contents } from "./Contents";
import { Markdown } from "./Markdown";
import { ShareButton } from "./ShareButton";

export function ArticleView({
  article,
  preview = false,
}: {
  article: Article;
  preview?: boolean;
}) {
  const { lang, t } = useLanguage();
  return (
    <article
      className="head-article"
      lang={article.language === "pt" ? "pt-BR" : "en"}
    >
      {!preview && (
        <Link href="/blog" className="head-text-link head-back">
          <ArrowLeft size={16} /> {t.blog.article.allPosts}
        </Link>
      )}
      {article.demo && (
        <div className="head-sample-note">{t.blog.article.sampleNote}</div>
      )}
      <header className="head-article-header">
        <div className="head-eyebrow">
          <span>{categoryLabel(t, article.category)}</span>
          <span className="head-language">
            {languageLabel(t, article.language)}
          </span>
        </div>
        {!preview && (article.translations?.length || 0) > 1 && (
          <nav
            className="head-language-versions"
            aria-label={t.blog.article.languageNav}
          >
            {article.translations?.map((version) => (
              <Link
                key={version.language}
                href={`/blog/${version.slug}`}
                hrefLang={version.language === "pt" ? "pt-BR" : "en"}
                aria-current={
                  version.language === article.language ? "page" : undefined
                }
              >
                {t.labels.languagesLong[version.language]}
              </Link>
            ))}
          </nav>
        )}
        <h1>{article.title || t.blog.article.titleFallback}</h1>
        <p className="head-article-summary">
          {article.summary || t.blog.article.summaryFallback}
        </p>
        <div className="head-article-meta">
          <span className="head-author-avatar" aria-hidden="true">
            {article.authors[0]?.slice(0, 1) || "T"}
          </span>
          <div>
            <strong>
              {article.authors.join(" & ") || t.blog.article.authorFallback}
            </strong>
            <span>
              {dateLabel(article.publishedAt, lang)} ·{" "}
              {readingTime(article.markdown)} {t.blog.article.minRead}
              {article.updatedAt &&
                ` · ${t.blog.article.updated} ${dateLabel(article.updatedAt, lang)}`}
            </span>
          </div>
          {!preview && <ShareButton />}
        </div>
      </header>
      {article.cover && (
        <figure className="head-cover">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={article.cover} alt={article.coverAlt} />
        </figure>
      )}
      <div className="head-reading-column">
        <Contents
          headings={articleHeadings(
            article.markdown,
            preview ? "preview-" : "head-",
          )}
        />
        <Markdown
          content={article.markdown}
          prefix={preview ? "preview-" : "head-"}
        />
        <div className="head-article-end">
          <span className="head-end-mark" aria-hidden="true">
            h.
          </span>
          <p>
            {t.blog.article.credit}{" "}
            <strong>{article.authors.join(" & ")}</strong>
          </p>
          {article.relatedUrl && (
            <a className="head-text-link" href={article.relatedUrl}>
              {article.relatedLabel || t.blog.article.exploreMore}{" "}
              <ArrowUpRight size={17} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
