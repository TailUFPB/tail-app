import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { listArticles } from "@/lib/head/store";
import { ArticleView } from "@/components/head/ArticleView";
import { selectArticleVersions } from "@/lib/head/types";
import { StoryCard } from "@/components/head/StoryCard";
export const dynamic = "force-dynamic";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = (await listArticles()).find((post) => post.slug === slug);
  if (!article) return { title: "Story not found — HEAD by TAIL" };
  return {
    title: `${article.title} — HEAD by TAIL`,
    description: article.summary,
    alternates: {
      canonical: `/blog/${article.slug}`,
      languages: Object.fromEntries(
        (article.translations || []).map((version) => [
          version.language === "pt" ? "pt-BR" : "en",
          `/blog/${version.slug}`,
        ]),
      ),
    },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.summary,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt || undefined,
      authors: article.authors,
      images: article.cover
        ? [{ url: article.cover, alt: article.coverAlt }]
        : [],
    },
  };
}
export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const articles = await listArticles();
  const article = articles.find((post) => post.slug === slug);
  if (!article) notFound();
  const related = selectArticleVersions(
    articles.filter(
      (post) =>
        (post.translationKey || post.id) !==
        (article.translationKey || article.id),
    ),
    article.language,
  )
    .sort(
      (a, b) =>
        Number(b.category === article.category) -
        Number(a.category === article.category),
    )
    .slice(0, 3);
  return (
    <main id="main-content" className="head-scope head-public">
      <div className="head-container">
        <ArticleView article={article} />
        {related.length > 0 && (
          <section className="head-related">
            <div className="head-section-heading">
              <div>
                <span className="head-eyebrow">KEEP EXPLORING</span>
                <h2>More food for thought.</h2>
              </div>
            </div>
            <div className="head-story-grid">
              {related.map((post) => (
                <StoryCard key={post.id} article={post} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
