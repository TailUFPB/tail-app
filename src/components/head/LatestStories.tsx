import { listArticles } from "@/lib/head/store";
import { selectArticleVersions } from "@/lib/head/types";
import { LatestStoriesView } from "./LatestStoriesView";

export async function LatestStories() {
  const articles = selectArticleVersions(await listArticles()).slice(0, 3);
  return <LatestStoriesView articles={articles} />;
}
