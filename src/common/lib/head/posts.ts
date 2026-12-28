import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { linkTranslations, listArticles } from "./store";
import { contentSchema, type Article } from "./types";

const directory = path.join(process.cwd(), "content/head");

/** Posts kept in the repository as `content/head/<key>.<pt|en>.md`. */
export function parsePost(file: string, source: string): Article {
  const [, key, language] = /^([a-z0-9-]+)\.(pt|en)\.md$/.exec(file) || [];
  const [, head, markdown] =
    /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(source) || [];
  if (!key || !head) throw new Error(`Invalid HEAD post: ${file}`);
  // ponytail: one `key: value` per line, not YAML. Add a parser if posts ever
  // need nested or multi-line fields.
  const fields = Object.fromEntries(
    head.split(/\r?\n/).map((line) => {
      const at = line.indexOf(":");
      return [
        line.slice(0, at),
        line
          .slice(at + 1)
          .trim()
          .replace(/^"(.*)"$/, "$1"),
      ];
    }),
  );
  const { slug = "", publishedAt = "", authors = "TAIL", ...content } = fields;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
    throw new Error(`Invalid slug in HEAD post: ${file}`);
  if (!content.title || !content.summary)
    throw new Error(`Missing title or summary in HEAD post: ${file}`);
  return {
    ...contentSchema.parse({
      cover: "",
      coverAlt: "",
      relatedUrl: "",
      relatedLabel: "",
      ...content,
      authors: authors.split(",").map((name) => name.trim()),
      language,
      markdown: markdown.trim(),
    }),
    id: `${key}.${language}`,
    translationKey: key,
    slug,
    publishedAt: new Date(publishedAt).toISOString(),
    updatedAt: null,
    featured: false,
  };
}

export async function repositoryArticles() {
  const files = (await readdir(directory)).filter((f) => f.endsWith(".md"));
  return Promise.all(
    files
      .sort()
      .map(async (file) =>
        parsePost(file, await readFile(path.join(directory, file), "utf8")),
      ),
  );
}

/** Every public post. A repository post replaces an editor post with its slug. */
export async function publicArticles() {
  const posts = await repositoryArticles();
  const slugs = new Set(posts.map((post) => post.slug));
  const edited = (await listArticles()).filter((post) => !slugs.has(post.slug));
  return linkTranslations(
    [...posts, ...edited].sort((a, b) =>
      b.publishedAt.localeCompare(a.publishedAt),
    ),
  );
}
