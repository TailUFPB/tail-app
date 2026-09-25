"use client";
import { useT } from "@/providers/LanguageProvider";
export default function AdminError({ reset }: { reset: () => void }) {
  const t = useT();
  return (
    <main className="head-scope head-container head-empty">
      <h1>{t.admin.error.title}</h1>
      <p>{t.admin.error.body}</p>
      <button className="head-button" onClick={reset}>
        {t.common.tryAgain}
      </button>
    </main>
  );
}
