import { randomUUID } from "node:crypto";
import { mkdir, writeFile, unlink } from "node:fs/promises";
import path from "node:path";
import { fileTypeFromBuffer } from "file-type";
import { database } from "./db";
import type { Content } from "./types";
import { HeadError, getPost } from "./store";

export const mediaDirectory = () =>
  path.join(
    process.env.HEAD_DATA_DIR || path.join(process.cwd(), ".head-data"),
    "media",
  );
export const mediaLimits = {
  image: 10 * 1024 * 1024,
  audio: 50 * 1024 * 1024,
  video: 100 * 1024 * 1024,
  captions: 1024 * 1024,
};
const allowed = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "audio/mpeg",
  "audio/wav",
  "audio/x-wav",
  "audio/ogg",
  "audio/flac",
  "audio/mp4",
  "video/mp4",
  "video/webm",
]);
export async function saveMedia(postId: string, bytes: Buffer, name: string) {
  await getPost(postId);
  const detected = await fileTypeFromBuffer(bytes);
  const caption =
    name.toLowerCase().endsWith(".vtt") &&
    /^WEBVTT(?:\s|$)/.test(bytes.toString("utf8", 0, 20));
  const mime = caption ? "text/vtt" : detected?.mime;
  if (!mime || (!caption && !allowed.has(mime)))
    throw new HeadError(
      "Unsupported file. Use JPG, PNG, WebP, GIF, MP3, WAV, OGG, FLAC, M4A, MP4, WebM, or WebVTT.",
    );
  const kind = caption
    ? "captions"
    : mime.startsWith("image/")
      ? "image"
      : mime.startsWith("audio/")
        ? "audio"
        : "video";
  if (!bytes.length || bytes.length > mediaLimits[kind])
    throw new HeadError(`This ${kind} exceeds its file limit.`, 413);
  const id = randomUUID();
  await mkdir(mediaDirectory(), { recursive: true });
  const file = path.join(mediaDirectory(), id);
  await writeFile(file, bytes, { flag: "wx", mode: 0o600 });
  try {
    await (
      await database()
    ).execute({
      sql: "INSERT INTO head_media VALUES (?, ?, ?, ?, ?)",
      args: [id, postId, mime, bytes.length, name.slice(0, 240)],
    });
  } catch (error) {
    await unlink(file);
    throw error;
  }
  return { url: `/api/head/media/${id}`, mime, kind };
}
export async function getMedia(id: string) {
  if (!/^[0-9a-f-]{36}$/.test(id)) throw new HeadError("Media not found.", 404);
  const row = (
    await (
      await database()
    ).execute({ sql: "SELECT * FROM head_media WHERE id = ?", args: [id] })
  ).rows[0];
  if (!row) throw new HeadError("Media not found.", 404);
  const post = await getPost(String(row.post_id));
  const url = `/api/head/media/${id}`;
  const versions = await (
    await database()
  ).execute({
    sql: "SELECT live FROM head_posts WHERE translation_key = ? AND live IS NOT NULL",
    args: [post.translationKey || post.id],
  });
  const isPublic = versions.rows.some((version) => {
    const live: Content = JSON.parse(String(version.live));
    return live.cover === url || live.markdown.includes(url);
  });
  return {
    mime: String(row.mime),
    size: Number(row.size),
    path: path.join(mediaDirectory(), id),
    isPublic,
  };
}
export function byteRange(header: string | null, size: number) {
  if (!header) return null;
  const match = /^bytes=(\d*)-(\d*)$/.exec(header);
  if (!match || (!match[1] && !match[2]))
    throw new HeadError("Invalid byte range.", 416);
  const start = match[1]
    ? Number(match[1])
    : Math.max(0, size - Number(match[2]));
  const end =
    match[1] && match[2] ? Math.min(size - 1, Number(match[2])) : size - 1;
  if (
    !Number.isSafeInteger(start) ||
    !Number.isSafeInteger(end) ||
    start < 0 ||
    start > end ||
    start >= size
  )
    throw new HeadError("Invalid byte range.", 416);
  return { start, end };
}
