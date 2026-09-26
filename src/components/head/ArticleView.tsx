import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  dateLabel,
  languages,
  readingTime,
  type Article,
} from "@/lib/head/types";
import { articleHeadings } from "@/lib/head/markdown";
import { Contents } from "./Contents";
import { Markdown } from "./Markdown";
import { Reactions } from "./Reactions";
import type { Reactions as ReactionCounts } from "@/lib/head/reactions";

export function ArticleView({
  article,
  preview = false,
  reactions,
}: {
  article: Article;
  preview?: boolean;
  reactions?: ReactionCounts;
}) {
  return (
    <article
      className="head-article"
      lang={article.language === "pt" ? "pt-BR" : "en"}
    >
      {!preview && (
        <Link href="/blog" className="head-text-link head-back">
          <ArrowLeft size={16} /> All posts
        </Link>
      )}
      {article.demo && (
        <div className="head-sample-note">
          Sample post · Illustrative content for exploring HEAD.
        </div>
      )}
      <header className="head-article-header">
        <div className="head-eyebrow">
          <span>{article.category}</span>
          <span className="head-language">{languages[article.language]}</span>
        </div>
        {!preview && (article.translations?.length || 0) > 1 && (
          <nav className="head-language-versions" aria-label="Article language">
            {article.translations?.map((version) => (
              <Link
                key={version.language}
                href={`/blog/${version.slug}`}
                hrefLang={version.language === "pt" ? "pt-BR" : "en"}
                aria-current={
                  version.language === article.language ? "page" : undefined
                }
              >
                {version.language === "en" ? "English" : "Português (BR)"}
              </Link>
            ))}
          </nav>
        )}
        <h1>{article.title || "Your post starts here."}</h1>
        <p className="head-article-summary">
          {article.summary || "Add a short introduction to invite readers in."}
        </p>
        <div className="head-article-meta">
          <span className="head-author-avatar" aria-hidden="true">
            {article.authors[0]?.slice(0, 1) || "T"}
          </span>
          <div>
            <strong>{article.authors.join(" & ") || "Author"}</strong>
            <span>
              {dateLabel(article.publishedAt, article.language)} ·{" "}
              {readingTime(article.markdown)} min read
              {article.updatedAt &&
                ` · Updated ${dateLabel(article.updatedAt, article.language)}`}
            </span>
          </div>
          {!preview && reactions && (
            <Reactions
              slug={article.slug}
              title={article.title}
              initial={reactions}
            />
          )}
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
            Words & ideas by <strong>{article.authors.join(" & ")}</strong>
          </p>
          {article.relatedUrl && (
            <a className="head-text-link" href={article.relatedUrl}>
              {article.relatedLabel || "Explore more"}{" "}
              <ArrowUpRight size={17} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
