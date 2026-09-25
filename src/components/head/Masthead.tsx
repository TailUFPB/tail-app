"use client";
import { useT } from "@/providers/LanguageProvider";

export function Masthead() {
  const t = useT();
  return (
    <header className="head-masthead">
      <div className="head-masthead-top">
        <span>
          <i /> {t.blog.masthead.badge}
        </span>
      </div>
      <div className="head-brand">
        <h1>
          HEAD<span className="head-brand-period">.</span>{" "}
          <small className="head-byline">{t.blog.masthead.byline}</small>
        </h1>
      </div>
      <div className="">
        <p className="head-subtitle">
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
  return <p className="head-loading">{t.blog.loadingPosts}</p>;
}
