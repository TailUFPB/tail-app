import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowDownRight } from "lucide-react";
import { listArticles } from "@/lib/head/store";
import { Archive } from "@/components/head/Archive";
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "HEAD by TAIL — Ideas, out loud.",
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
              HEAD<span className="head-brand-period">.</span>
            </h1>
            <div className="head-byline">
              <span>by</span>
              <strong>TAIL</strong>
              <ArrowDownRight strokeWidth={1} aria-hidden="true" />
            </div>
          </div>
          <div className="head-masthead-bottom">
            <p>Ideas, out loud.</p>
            <span>
              What we’re building. What we’re learning.
              <br />
              And everything we discover along the way.
            </span>
          </div>
        </header>
        <Suspense fallback={<p className="head-loading">Loading stories…</p>}>
          <Archive articles={articles} />
        </Suspense>
        <aside className="head-colophon">
          <div>
            <span className="head-wordmark">
              HEAD<span>.</span> <small>by TAIL</small>
            </span>
            <p>
              Curiosity is a team sport.
              <br />
              Built by students. Open to everyone.
            </p>
          </div>
          <a className="head-text-link" href="/team">
            Meet the league <ArrowDownRight size={16} />
          </a>
        </aside>
      </div>
    </main>
  );
}
