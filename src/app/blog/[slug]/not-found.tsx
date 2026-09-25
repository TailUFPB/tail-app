"use client";
import Link from "next/link";
import { useT } from "@/providers/LanguageProvider";
export default function NotFound() {
  const t = useT();
  return (
    <div className="head-scope head-container head-empty">
      <span className="head-empty-mark">404.</span>
      <h1>{t.blog.notFound.title}</h1>
      <p>{t.blog.notFound.body}</p>
      <Link className="head-button" href="/blog">
        {t.blog.notFound.cta}
      </Link>
    </div>
  );
}
