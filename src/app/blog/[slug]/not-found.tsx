"use client";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useT } from "@/providers/LanguageProvider";
export default function NotFound() {
  const t = useT();
  return (
    <main className="site-container section-space">
      <EmptyState
        as="h1"
        title={t.blog.notFound.title}
        description={t.blog.notFound.body}
      >
        <Button asChild>
          <Link href="/blog">{t.blog.notFound.cta}</Link>
        </Button>
      </EmptyState>
    </main>
  );
}
