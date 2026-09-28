"use client";
import { useT } from "@/providers/LanguageProvider";
export default function ErrorPage({ reset }: { reset: () => void }) {
  const t = useT();
  return (
    <main className="head-scope head-container head-empty">
      <h1>{t.blog.error.title}</h1>
      <p>{t.blog.error.body}</p>
      <button className="head-button" onClick={reset}>
        {t.common.tryAgain}
      </button>
    </main>
  );
}
