import { createClient, type Client } from "@libsql/client";
import { mkdir } from "node:fs/promises";
import path from "node:path";

let connection: Promise<Client> | undefined;
export function database() {
  if (!connection)
    connection = initialize().catch((error) => {
      connection = undefined;
      throw error;
    });
  return connection;
}
async function initialize() {
  const directory =
    process.env.HEAD_DATA_DIR || path.join(process.cwd(), ".head-data");
  const url =
    process.env.HEAD_DATABASE_URL || `file:${path.join(directory, "head.db")}`;
  if (!process.env.HEAD_DATABASE_URL)
    await mkdir(directory, { recursive: true });
  const client = createClient({
    url,
    authToken: process.env.HEAD_DATABASE_TOKEN,
  });
  await client.batch(
    [
      `CREATE TABLE IF NOT EXISTS head_posts (
      id TEXT PRIMARY KEY, slug TEXT NOT NULL UNIQUE, draft TEXT NOT NULL,
      live TEXT, scheduled TEXT, scheduled_at TEXT, published_at TEXT, updated_at TEXT,
      saved_at TEXT NOT NULL, version INTEGER NOT NULL DEFAULT 0,
      preview_version INTEGER, featured INTEGER NOT NULL DEFAULT 0, translation_key TEXT
    )`,
      `CREATE TABLE IF NOT EXISTS head_revisions (
      id TEXT PRIMARY KEY, post_id TEXT NOT NULL REFERENCES head_posts(id), content TEXT NOT NULL,
      action TEXT NOT NULL, actor TEXT NOT NULL, created_at TEXT NOT NULL
    )`,
      `CREATE INDEX IF NOT EXISTS head_revision_post ON head_revisions(post_id, created_at)`,
      `CREATE TABLE IF NOT EXISTS head_admins (
      github_id TEXT PRIMARY KEY, login TEXT NOT NULL, granted_by TEXT NOT NULL, created_at TEXT NOT NULL
    )`,
      `CREATE TABLE IF NOT EXISTS head_media (
      id TEXT PRIMARY KEY, post_id TEXT NOT NULL REFERENCES head_posts(id), mime TEXT NOT NULL,
      size INTEGER NOT NULL, name TEXT NOT NULL
    )`,
      // Keyed by translation_key so every language edition shares one count.
      `CREATE TABLE IF NOT EXISTS head_likes (
      translation_key TEXT NOT NULL, visitor TEXT NOT NULL, created_at TEXT NOT NULL,
      PRIMARY KEY (translation_key, visitor)
    )`,
      `CREATE TABLE IF NOT EXISTS head_shares (
      translation_key TEXT NOT NULL, visitor TEXT NOT NULL, target TEXT NOT NULL, created_at TEXT NOT NULL,
      PRIMARY KEY (translation_key, visitor, target)
    )`,
    ],
    "write",
  );
  const migration = await client.transaction("write");
  try {
    const columns = await migration.execute("PRAGMA table_info(head_posts)");
    if (!columns.rows.some((column) => column.name === "translation_key")) {
      await migration.execute(
        "ALTER TABLE head_posts ADD COLUMN translation_key TEXT",
      );
    }
    await migration.execute(
      "UPDATE head_posts SET translation_key = id WHERE translation_key IS NULL",
    );
    await migration.execute(
      "CREATE UNIQUE INDEX IF NOT EXISTS head_language_version ON head_posts(translation_key, json_extract(draft, '$.language'))",
    );
    await migration.commit();
  } catch (error) {
    await migration.rollback();
    client.close();
    throw error;
  } finally {
    migration.close();
  }
  return client;
}
