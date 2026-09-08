import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { listArticles } from "@/lib/head/store";
import { selectArticleVersions } from "@/lib/head/types";
import { StoryCard } from "./StoryCard";
export async function LatestStories() {
  const articles = selectArticleVersions(await listArticles()).slice(0, 3);
  return (
    <section className="head-home head-scope">
      <div className="head-container">
        <div className="head-section-heading">
          <div>
            <span className="head-eyebrow">IDEAS, OUT LOUD.</span>
            <h2>
              Latest from <span className="head-accent">HEAD</span>
            </h2>
          </div>
          <Link className="head-text-link" href="/blog">
            Explore HEAD <ArrowUpRight size={17} />
          </Link>
        </div>
        {articles.length ? (
          <div className="head-story-grid">
            {articles.map((article) => (
              <StoryCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="head-home-intro">
            <p>
              A new home for what we’re building, learning, and discovering.
            </p>
            <Link href="/blog" className="head-text-link">
              Meet HEAD by TAIL <ArrowUpRight size={17} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
