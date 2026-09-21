import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowDownRight } from "lucide-react";
import { listArticles } from "@/lib/head/store";
import { Archive } from "@/components/head/Archive";
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "HEAD by TAIL - Ideas, out loud.",
  description:
    "Research, projects, classes, and the people behind them. A publication by the Technology and Artificial Intelligence League at UFPB.",
};
export default async function Blog() {
  const articles = await listArticles();
  return (
    <main id="main-content" className="head-scope head-public">
      <div className="head-container">
        <header className="head-masthead">
          <div className="head-masthead-top">
            <span>
              <i /> A PUBLICATION BY TAIL
            </span>
          </div>
          <div className="head-brand">
            <h1>
              HEAD<span className="head-brand-period">.</span>{" "}
              <small className="head-byline">by TAIL</small>
            </h1>
          </div>
          <div className="">
            <p className="head-subtitle">
              What we’re building. What we’re learning.
              <br />
              And everything we discover along the way.
            </p>
          </div>
        </header>
        <Suspense fallback={<p className="head-loading">Loading posts…</p>}>
          <Archive articles={articles} />
        </Suspense>
      </div>
    </main>
  );
}
