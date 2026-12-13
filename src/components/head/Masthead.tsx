"use client";
import { useT } from "@/providers/LanguageProvider";

export function Masthead() {
  const t = useT();
  return (
    <header className="border-t py-12">
      <div className="type-eyebrow text-muted-foreground">
        <span>
          <i className="mr-1 inline-block size-1.5 rounded-full bg-primary align-middle" />{" "}
          {t.blog.masthead.badge}
        </span>
      </div>
      <div className="head-brand">
        <h1>
          HEAD<span className="text-primary">.</span>{" "}
          <small className="head-byline">{t.blog.masthead.byline}</small>
        </h1>
      </div>
      <div>
        <p className="type-muted">
          {t.blog.masthead.subtitleFirst}
          <br />
          {t.blog.masthead.subtitleSecond}
        </p>
      </div>
    </header>
  );
}

export function ArchiveFallback() {
  const t = useT();
  return <p className="type-muted section-space">{t.blog.loadingPosts}</p>;
}
