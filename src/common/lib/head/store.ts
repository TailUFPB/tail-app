import { randomUUID } from "node:crypto";
import type { Row, Transaction } from "@libsql/client";
import { database } from "./db";
import {
  blankContent,
  contentSchema,
  type Admin,
  type Article,
  type Content,
  type Post,
  type Revision,
  type LanguageVersion,
} from "./types";

export class HeadError extends Error {
  constructor(
    message: string,
    public status = 400,
  ) {
    super(message);
  }
}
function decode(row: Row): Post {
  return {
    id: String(row.id),
    translationKey: String(row.translation_key || row.id),
    slug: String(row.slug),
    draft: JSON.parse(String(row.draft)),
    live: row.live ? JSON.parse(String(row.live)) : null,
    scheduled: row.scheduled ? JSON.parse(String(row.scheduled)) : null,
    scheduledAt: row.scheduled_at as string | null,
    publishedAt: row.published_at as string | null,
    updatedAt: row.updated_at as string | null,
    savedAt: String(row.saved_at),
    version: Number(row.version),
    previewVersion:
      row.preview_version === null ? null : Number(row.preview_version),
    featured: Boolean(row.featured),
  };
}
async function revision(
  tx: Transaction,
  postId: string,
  content: Content,
  action: string,
  actor: string,
) {
  await tx.execute({
    sql: "INSERT INTO head_revisions VALUES (?, ?, ?, ?, ?, ?)",
    args: [
      randomUUID(),
      postId,
      JSON.stringify(content),
      action,
      actor,
      new Date().toISOString(),
    ],
  });
}
export async function releaseScheduled(now = new Date().toISOString()) {
  const db = await database();
  // Scheduled content is frozen separately from the editable draft. No cron is needed for public visibility.
  await db.execute({
    sql: `UPDATE head_posts SET live = scheduled,
    updated_at = CASE WHEN published_at IS NULL THEN NULL ELSE scheduled_at END,
    published_at = COALESCE(published_at, scheduled_at), scheduled = NULL, scheduled_at = NULL,
    version = version + 1, preview_version = NULL WHERE scheduled_at <= ? AND scheduled IS NOT NULL`,
    args: [now],
  });
}
export async function listPosts(): Promise<Post[]> {
  await releaseScheduled();
  return (
    await (
      await database()
    ).execute("SELECT * FROM head_posts ORDER BY saved_at DESC")
  ).rows.map(decode);
}
export async function getPost(id: string) {
  await releaseScheduled();
  const row = (
    await (
      await database()
    ).execute({ sql: "SELECT * FROM head_posts WHERE id = ?", args: [id] })
  ).rows[0];
  if (!row) throw new HeadError("Post not found.", 404);
  return decode(row);
}
export async function listArticles(): Promise<Article[]> {
  await releaseScheduled();
  const rows = (
    await (
      await database()
    ).execute(
      "SELECT id, translation_key, slug, live, published_at, updated_at, featured FROM head_posts WHERE live IS NOT NULL ORDER BY published_at DESC, id",
    )
  ).rows;
  const articles: Article[] = rows.map((row) => ({
    ...JSON.parse(String(row.live)),
    id: String(row.id),
    translationKey: String(row.translation_key || row.id),
    slug: String(row.slug),
    publishedAt: String(row.published_at),
    updatedAt: row.updated_at as string | null,
    featured: Boolean(row.featured),
  }));
  return articles.map((article) => {
    const versions = articles.filter(
      (other) => other.translationKey === article.translationKey,
    );
    return {
      ...article,
      featured: versions.some((other) => other.featured),
      translations: versions
        .sort((a, b) => a.language.localeCompare(b.language))
        .map((other) => ({
          language: other.language,
          slug: other.slug,
        })),
    };
  });
}
export async function createPost(
  actor: string,
  content: Content = blankContent,
) {
  const db = await database();
  const id = randomUUID();
  await db.execute({
    sql: "INSERT INTO head_posts(id, slug, draft, saved_at, translation_key) VALUES (?, ?, ?, ?, ?)",
    args: [
      id,
      `story-${id.slice(0, 8)}`,
      JSON.stringify(contentSchema.parse(content)),
      new Date().toISOString(),
      id,
    ],
  });
  return getPost(id);
}
export async function languageVersions(id: string): Promise<LanguageVersion[]> {
  const post = await getPost(id);
  const rows = (
    await (
      await database()
    ).execute({
      sql: "SELECT id, draft, live FROM head_posts WHERE translation_key = ?",
      args: [post.translationKey || id],
    })
  ).rows;
  return rows.map((row) => ({
    id: String(row.id),
    language: JSON.parse(String(row.draft)).language,
    published: Boolean(row.live),
  }));
}
export async function createTranslation(
  id: string,
  language: "en" | "pt",
  actor: string,
) {
  const tx = await (await database()).transaction("write");
  let resultId = "";
  try {
    const row = (
      await tx.execute({
        sql: "SELECT * FROM head_posts WHERE id = ?",
        args: [id],
      })
    ).rows[0];
    if (!row) throw new HeadError("Post not found.", 404);
    const source = decode(row);
    const existing = (
      await tx.execute({
        sql: "SELECT id FROM head_posts WHERE translation_key = ? AND json_extract(draft, '$.language') = ?",
        args: [source.translationKey || id, language],
      })
    ).rows[0];
    if (existing) resultId = String(existing.id);
    else {
      resultId = randomUUID();
      const draft: Content = {
        ...source.draft,
        language,
        title: "",
        summary: "",
        markdown: "",
        coverAlt: "",
        relatedLabel: "",
      };
      await tx.execute({
        sql: "INSERT INTO head_posts(id, slug, draft, saved_at, translation_key) VALUES (?, ?, ?, ?, ?)",
        args: [
          resultId,
          `${source.slug.slice(0, 100)}-${language}-${resultId.slice(0, 6)}`,
          JSON.stringify(draft),
          new Date().toISOString(),
          source.translationKey || id,
        ],
      });
      await revision(tx, resultId, draft, "Translation created", actor);
    }
    await tx.commit();
  } catch (error) {
    await tx.rollback();
    throw error;
  } finally {
    tx.close();
  }
  return getPost(resultId);
}
type Mutation = {
  action:
    | "save"
    | "preview"
    | "publish"
    | "schedule"
    | "cancel-schedule"
    | "unpublish"
    | "restore";
  version: number;
  content?: Content;
  slug?: string;
  scheduledAt?: string;
  revisionId?: string;
};
export async function mutatePost(id: string, input: Mutation, actor: string) {
  await releaseScheduled();
  const tx = await (await database()).transaction("write");
  try {
    const row = (
      await tx.execute({
        sql: "SELECT * FROM head_posts WHERE id = ?",
        args: [id],
      })
    ).rows[0];
    if (!row) throw new HeadError("Post not found.", 404);
    const post = decode(row);
    if (post.version !== input.version)
      throw new HeadError(
        "This post changed in another session. Copy your changes, then reload before saving.",
        409,
      );
    const now = new Date().toISOString();
    if (input.action === "save") {
      const content = contentSchema.parse(input.content);
      if (
        content.language !== post.draft.language &&
        (post.publishedAt || post.scheduledAt)
      )
        throw new HeadError(
          "Create a separate language version instead of changing a published or scheduled article's language.",
        );
      const slug = input.slug || post.slug;
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 120)
        throw new HeadError(
          "Use a short URL with lowercase letters, numbers, and hyphens.",
        );
      if (post.publishedAt && slug !== post.slug)
        throw new HeadError("A published post keeps its original URL.");
      if (
        JSON.stringify(content) !== JSON.stringify(post.draft) ||
        slug !== post.slug
      ) {
        await revision(tx, id, post.draft, "Before edit", actor);
        await tx.execute({
          sql: "UPDATE head_posts SET draft = ?, slug = ?, saved_at = ?, version = version + 1, preview_version = NULL WHERE id = ?",
          args: [JSON.stringify(content), slug, now, id],
        });
      }
    } else if (input.action === "preview") {
      await tx.execute({
        sql: "UPDATE head_posts SET preview_version = version WHERE id = ?",
        args: [id],
      });
    } else if (input.action === "publish" || input.action === "schedule") {
      if (
        !post.draft.title ||
        !post.draft.summary ||
        !post.draft.markdown.trim() ||
        !post.draft.authors.length
      )
        throw new HeadError(
          "Add a title, summary, author, and article text before publishing.",
        );
      if (post.draft.cover && !post.draft.coverAlt.trim())
        throw new HeadError("Add a description for the cover image.");
      if (!post.publishedAt && post.previewVersion !== post.version)
        throw new HeadError(
          "Preview the current draft before its first publication.",
        );
      if (input.action === "schedule") {
        const when = new Date(input.scheduledAt || "");
        if (!Number.isFinite(when.getTime()) || when.getTime() <= Date.now())
          throw new HeadError("Choose a publication time in the future.");
        await tx.execute({
          sql: "UPDATE head_posts SET scheduled = draft, scheduled_at = ?, version = version + 1 WHERE id = ?",
          args: [when.toISOString(), id],
        });
      } else {
        await tx.execute({
          sql: "UPDATE head_posts SET live = draft, scheduled = NULL, scheduled_at = NULL, published_at = COALESCE(published_at, ?), updated_at = ?, version = version + 1 WHERE id = ?",
          args: [now, post.publishedAt ? now : null, id],
        });
      }
      await revision(
        tx,
        id,
        post.draft,
        input.action === "schedule"
          ? "Scheduled"
          : post.publishedAt
            ? "Updated"
            : "Published",
        actor,
      );
    } else if (input.action === "unpublish") {
      if (post.live) await revision(tx, id, post.live, "Unpublished", actor);
      await tx.execute({
        sql: "UPDATE head_posts SET live = NULL, scheduled = NULL, scheduled_at = NULL, featured = 0, version = version + 1 WHERE id = ?",
        args: [id],
      });
    } else if (input.action === "cancel-schedule") {
      await tx.execute({
        sql: "UPDATE head_posts SET scheduled = NULL, scheduled_at = NULL, version = version + 1 WHERE id = ?",
        args: [id],
      });
    } else if (input.action === "restore") {
      const previous = (
        await tx.execute({
          sql: "SELECT content FROM head_revisions WHERE id = ? AND post_id = ?",
          args: [input.revisionId || "", id],
        })
      ).rows[0];
      if (!previous) throw new HeadError("Revision not found.", 404);
      await revision(tx, id, post.draft, "Before restore", actor);
      await tx.execute({
        sql: "UPDATE head_posts SET draft = ?, saved_at = ?, version = version + 1, preview_version = NULL WHERE id = ?",
        args: [
          JSON.stringify({
            ...JSON.parse(String(previous.content)),
            language: post.draft.language,
          }),
          now,
          id,
        ],
      });
    } else throw new HeadError("Unknown post action.");
    await tx.commit();
  } catch (error) {
    await tx.rollback();
    if (String(error).includes("head_language_version"))
      throw new HeadError(
        "This story already has a version in that language. Open its existing version.",
        409,
      );
    if (String(error).includes("UNIQUE constraint"))
      throw new HeadError("Another post already uses that URL.", 409);
    throw error;
  } finally {
    tx.close();
  }
  return getPost(id);
}
export async function featurePost(id: string, featured: boolean) {
  const db = await database();
  const post = await getPost(id);
  if (featured && !post.live)
    throw new HeadError("Publish this post before featuring it.");
  await db.batch(
    [
      ...(featured
        ? [{ sql: "UPDATE head_posts SET featured = 0", args: [] }]
        : []),
      {
        sql: "UPDATE head_posts SET featured = ? WHERE id = ?",
        args: [featured ? 1 : 0, id],
      },
    ],
    "write",
  );
}
export async function revisions(id: string): Promise<Revision[]> {
  return (
    await (
      await database()
    ).execute({
      sql: "SELECT * FROM head_revisions WHERE post_id = ? ORDER BY created_at DESC LIMIT 100",
      args: [id],
    })
  ).rows.map((row) => ({
    id: String(row.id),
    content: JSON.parse(String(row.content)),
    action: String(row.action),
    actor: String(row.actor),
    createdAt: String(row.created_at),
  }));
}
export async function isApproved(githubId: string) {
  return Boolean(
    (
      await (
        await database()
      ).execute({
        sql: "SELECT 1 FROM head_admins WHERE github_id = ?",
        args: [githubId],
      })
    ).rows.length,
  );
}
export async function hasPublishingAccess(
  role: "admin" | "member" | null,
  githubId: string,
) {
  return (
    role === "admin" || (role === "member" && (await isApproved(githubId)))
  );
}
export async function listAdmins(): Promise<Admin[]> {
  return (
    await (await database()).execute("SELECT * FROM head_admins ORDER BY login")
  ).rows.map((row) => ({
    githubId: String(row.github_id),
    login: String(row.login),
    grantedBy: String(row.granted_by),
    createdAt: String(row.created_at),
  }));
}
export async function grantAdmin(
  githubId: string,
  login: string,
  actor: string,
) {
  await (
    await database()
  ).execute({
    sql: "INSERT INTO head_admins VALUES (?, ?, ?, ?) ON CONFLICT(github_id) DO UPDATE SET login = excluded.login",
    args: [githubId, login, actor, new Date().toISOString()],
  });
}
export async function revokeAdmin(githubId: string) {
  await (
    await database()
  ).execute({
    sql: "DELETE FROM head_admins WHERE github_id = ?",
    args: [githubId],
  });
}
