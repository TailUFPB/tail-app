import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Section from "@/components/comp/Section";
import { listArticles } from "@/lib/head/store";
import { selectArticleVersions } from "@/lib/head/types";
import { StoryCard } from "./StoryCard";

export async function LatestStories() {
  const articles = selectArticleVersions(await listArticles()).slice(0, 3);

  return (
    <Section secStyle="head-scope bg-bg" contStyle="pt-[110px]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--head-cyan)]">
            Ideas, out loud.
          </span>
          <h2 className="mt-3.5 text-[clamp(30px,3.6vw,42px)] font-semibold leading-[1.1] tracking-[-0.05em] text-[var(--head-text)]">
            Latest from <span className="head-accent">HEAD</span>.
          </h2>
        </div>
        <Link className="head-text-link" href="/blog">
          Explore HEAD <ArrowUpRight size={17} />
        </Link>
      </div>

      {articles.length ? (
        <div className="head-story-grid mt-9">
          {articles.map((article) => (
            <StoryCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="mt-9 grid grid-cols-1 items-center gap-[26px] md:grid-cols-2">
          <p className="text-pretty text-[22px] leading-[1.45] tracking-[-0.035em] text-[var(--head-text)]">
            A new home for what we’re building, learning, and discovering.
          </p>
          <div className="bg-fg px-7 py-[30px]">
            <p className="font-mono text-[9px] tracking-[0.14em] text-[var(--head-muted)]">
              THE JOURNAL HASN’T PUBLISHED YET
            </p>
            <p className="mt-3.5 text-[13px] leading-[1.8] text-[var(--head-muted)]">
              Research, projects, classes, and the people behind them. When the
              first story ships, it shows up here.
            </p>
            <Link
              href="/blog"
              className="head-text-link mt-3 !text-[var(--head-cyan)]"
            >
              Meet HEAD by TAIL <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      )}
    </Section>
  );
}
