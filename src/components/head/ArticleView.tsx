"use client";
import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { dateLabel, readingTime, type Article } from "@/lib/head/types";
import { useLanguage } from "@/providers/LanguageProvider";
import { categoryLabel } from "@/common/i18n/labels";
import { LANGUAGE_STORAGE_KEY } from "@/common/i18n/detect";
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
  const { lang, ready, setLang, t } = useLanguage();
  const router = useRouter();
  const translation = preview
    ? undefined
    : article.translations?.find((version) => version.language === lang);
  // The site language picks the version. A reader who never chose one keeps the
  // language of the link they opened.
  useEffect(() => {
    if (!ready || !translation || translation.slug === article.slug) return;
    if (localStorage.getItem(LANGUAGE_STORAGE_KEY))
      router.replace(`/blog/${translation.slug}`, { scroll: false });
    else setLang(article.language);
  }, [article.language, article.slug, ready, router, setLang, translation]);
  return (
    <article
      className="break-words py-12"
      lang={article.language === "pt" ? "pt-BR" : "en"}
    >
      {!preview && (
        <Link
          href="/blog"
          className="type-link mb-8 inline-flex items-center gap-2"
        >
          <ArrowLeft size={16} /> {t.blog.article.allPosts}
        </Link>
      )}
      {article.demo && (
        <div className="type-small mx-auto mb-6 max-w-reading border-l-2 border-info bg-info/10 p-4">
          {t.blog.article.sampleNote}
        </div>
      )}
      <header className="mx-auto mb-10 max-w-reading">
        <div className="type-eyebrow flex flex-wrap items-center gap-3 text-primary">
          <span>{categoryLabel(t, article.category)}</span>
        </div>
        <h1 className="type-display my-6">
          {article.title || t.blog.article.titleFallback}
        </h1>
        <p className="type-large text-muted-foreground">
          {article.summary || t.blog.article.summaryFallback}
        </p>
        <div className="mt-8 flex items-center gap-3 border-y py-6">
          <span
            className="grid size-10 shrink-0 place-items-center rounded-full bg-muted type-h5"
            aria-hidden="true"
          >
            {article.authors[0]?.slice(0, 1) || "T"}
          </span>
          <div className="flex min-w-0 flex-col gap-1">
            <strong className="type-label">
              {article.authors.join(" & ") || t.blog.article.authorFallback}
            </strong>
            <span className="type-helper">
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
        <figure className="mb-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="max-h-[65vh] w-full rounded-lg object-cover"
            src={article.cover}
            alt={article.coverAlt}
          />
        </figure>
      )}
      <div className="mx-auto max-w-reading">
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
        <div className="mt-12 flex flex-wrap items-center gap-4 border-t pt-6 type-subtext">
          <span className="type-h2 text-primary italic" aria-hidden="true">
            h.
          </span>
          <p>
            {t.blog.article.credit}{" "}
            <strong>{article.authors.join(" & ")}</strong>
          </p>
          {article.relatedUrl && (
            <a className="type-link ml-auto" href={article.relatedUrl}>
              {article.relatedLabel || t.blog.article.exploreMore}{" "}
              <ArrowUpRight size={17} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
