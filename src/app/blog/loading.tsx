"use client";
import { useT } from "@/providers/LanguageProvider";
export default function Loading() {
  const t = useT();
  return (
    <main className="head-scope head-container head-loading" aria-busy="true">
      <p>{t.blog.loadingHead}</p>
      <div className="head-skeleton" />
      <div className="head-skeleton short" />
    </main>
  );
}
