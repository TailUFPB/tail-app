import type { Metadata } from "next";
import { Suspense } from "react";
import { publicArticles } from "@/lib/head/posts";
import { Archive } from "@/components/head/Archive";
import { ArchiveFallback, Masthead } from "@/components/head/Masthead";
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "HEAD by TAIL - Ideas, out loud.",
  description:
    "Research, projects, classes, and the people behind them. A publication by the Technology and Artificial Intelligence League at UFPB.",
};
export default async function Blog() {
  const articles = await publicArticles();
  return (
    <main id="main-content" className="site-container">
      <Masthead />
      <Suspense fallback={<ArchiveFallback />}>
        <Archive articles={articles} />
      </Suspense>
    </main>
  );
}
