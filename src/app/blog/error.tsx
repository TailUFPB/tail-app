"use client";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { useT } from "@/providers/LanguageProvider";
export default function ErrorPage({ reset }: { reset: () => void }) {
  const t = useT();
  return (
    <main className="site-container section-space">
      <EmptyState
        variant="error"
        as="h1"
        title={t.blog.error.title}
        description={t.blog.error.body}
      >
        <Button onClick={reset}>{t.common.tryAgain}</Button>
      </EmptyState>
    </main>
  );
}
