"use client";
import { Skeleton } from "@/components/ui/skeleton";
import { useT } from "@/providers/LanguageProvider";
export default function Loading() {
  const t = useT();
  return (
    <main
      className="site-container section-space space-y-8 text-muted-foreground"
      aria-busy="true"
    >
      <p>{t.blog.loadingHead}</p>
      <Skeleton />
      <Skeleton variant="text" />
    </main>
  );
}
