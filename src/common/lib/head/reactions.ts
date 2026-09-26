import { database } from "./db";
import { HeadError, releaseScheduled } from "./store";

export const VISITOR_COOKIE = "head_visitor";
export const shareTargets = [
  "whatsapp",
  "x",
  "linkedin",
  "telegram",
  "facebook",
  "email",
  "copy",
  "device",
] as const;
export type ShareTarget = (typeof shareTargets)[number];
export type Reactions = { likes: number; shares: number; liked: boolean };
export type ReactionCounts = Record<string, { likes: number; shares: number }>;

async function publishedKey(slug: string) {
  await releaseScheduled();
  const row = (
    await (
      await database()
    ).execute({
      sql: "SELECT translation_key, id FROM head_posts WHERE slug = ? AND live IS NOT NULL",
      args: [slug],
    })
  ).rows[0];
  if (!row) throw new HeadError("Post not found.", 404);
  return String(row.translation_key || row.id);
}

async function countsFor(
  key: string,
  visitor: string | null,
): Promise<Reactions> {
  const row = (
    await (
      await database()
    ).execute({
      sql: `SELECT
        (SELECT COUNT(*) FROM head_likes WHERE translation_key = ?) AS likes,
        (SELECT COUNT(*) FROM head_shares WHERE translation_key = ?) AS shares,
        (SELECT COUNT(*) FROM head_likes WHERE translation_key = ? AND visitor = ?) AS liked`,
      args: [key, key, key, visitor ?? ""],
    })
  ).rows[0];
  return {
    likes: Number(row.likes),
    shares: Number(row.shares),
    liked: Number(row.liked) > 0,
  };
}

export async function reactionsFor(slug: string, visitor: string | null) {
  return countsFor(await publishedKey(slug), visitor);
}

/** Likes are one per visitor; calling again removes the like. */
export async function toggleLike(slug: string, visitor: string) {
  const key = await publishedKey(slug);
  const db = await database();
  const removed = await db.execute({
    sql: "DELETE FROM head_likes WHERE translation_key = ? AND visitor = ?",
    args: [key, visitor],
  });
  if (!removed.rowsAffected)
    await db.execute({
      sql: "INSERT OR IGNORE INTO head_likes VALUES (?, ?, ?)",
      args: [key, visitor, new Date().toISOString()],
    });
  return countsFor(key, visitor);
}

/** Counts each visitor once per target, so repeat clicks don't inflate forwards. */
export async function recordShare(
  slug: string,
  visitor: string,
  target: ShareTarget,
) {
  const key = await publishedKey(slug);
  await (
    await database()
  ).execute({
    sql: "INSERT OR IGNORE INTO head_shares VALUES (?, ?, ?, ?)",
    args: [key, visitor, target, new Date().toISOString()],
  });
  return countsFor(key, visitor);
}

/** Likes and forwards per translation_key, for the editorial dashboard. */
export async function reactionCounts(): Promise<ReactionCounts> {
  const rows = (
    await (
      await database()
    )
      .execute(`SELECT translation_key, SUM(likes) AS likes, SUM(shares) AS shares FROM (
      SELECT translation_key, 1 AS likes, 0 AS shares FROM head_likes
      UNION ALL SELECT translation_key, 0, 1 FROM head_shares
    ) GROUP BY translation_key`)
  ).rows;
  return Object.fromEntries(
    rows.map((row) => [
      String(row.translation_key),
      { likes: Number(row.likes), shares: Number(row.shares) },
    ]),
  );
}
