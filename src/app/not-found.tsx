"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { useT } from "@/providers/LanguageProvider";

export default function NotFound() {
  const t = useT();
  return (
    <main className="site-container section-space">
      <EmptyState as="h1" title={t.notFound}>
        <Button asChild>
          <Link href="/">{t.nav.home}</Link>
        </Button>
      </EmptyState>
    </main>
  );
}
