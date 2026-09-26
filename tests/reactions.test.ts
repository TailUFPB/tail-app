import { test, after } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { database } from "../src/common/lib/head/db";
import {
  createPost,
  createTranslation,
  mutatePost,
} from "../src/common/lib/head/store";
import {
  reactionCounts,
  reactionsFor,
  recordShare,
  toggleLike,
} from "../src/common/lib/head/reactions";
import { blankContent } from "../src/common/lib/head/types";

let directory: string;

async function publish(id: string, version: number) {
  const previewed = await mutatePost(
    id,
    { action: "preview", version },
    "writer",
  );
  return mutatePost(
    id,
    { action: "publish", version: previewed.version },
    "writer",
  );
}

test("likes and forwards on published posts", async (t) => {
  directory = await mkdtemp(path.join(os.tmpdir(), "head-reactions-"));
  process.env.HEAD_DATA_DIR = directory;
  delete process.env.HEAD_DATABASE_URL;

  const draft = await createPost("writer", {
    ...blankContent,
    title: "Reactions",
    summary: "Counting likes.",
    markdown: "Body.",
    authors: ["Writer"],
  });

  await t.test("drafts can't be liked or forwarded", async () => {
    await assert.rejects(toggleLike(draft.slug, "a"), /not found/);
    await assert.rejects(recordShare(draft.slug, "a", "x"), /not found/);
  });

  const post = await publish(draft.id, draft.version);

  await t.test("a like toggles per visitor", async () => {
    assert.deepEqual(await toggleLike(post.slug, "a"), {
      likes: 1,
      shares: 0,
      liked: true,
    });
    assert.deepEqual(await toggleLike(post.slug, "b"), {
      likes: 2,
      shares: 0,
      liked: true,
    });
    assert.deepEqual(await toggleLike(post.slug, "a"), {
      likes: 1,
      shares: 0,
      liked: false,
    });
    assert.equal((await reactionsFor(post.slug, "b")).liked, true);
    assert.equal((await reactionsFor(post.slug, null)).liked, false);
  });

  await t.test("forwards count once per visitor and target", async () => {
    await recordShare(post.slug, "a", "whatsapp");
    await recordShare(post.slug, "a", "whatsapp");
    await recordShare(post.slug, "a", "copy");
    assert.equal((await recordShare(post.slug, "b", "whatsapp")).shares, 3);
  });

  await t.test("language editions share one count", async () => {
    const pt = await createTranslation(post.id, "pt", "writer");
    const saved = await mutatePost(
      pt.id,
      {
        action: "save",
        version: pt.version,
        content: {
          ...pt.draft,
          title: "Reações",
          summary: "Contando.",
          markdown: "Texto.",
        },
      },
      "writer",
    );
    const published = await publish(saved.id, saved.version);
    const counts = await toggleLike(published.slug, "c");
    assert.deepEqual(counts, { likes: 2, shares: 3, liked: true });
    assert.deepEqual((await reactionCounts())[post.translationKey!], {
      likes: 2,
      shares: 3,
    });
  });
});

after(async () => {
  if (directory) {
    (await database()).close();
    await rm(directory, { recursive: true, force: true });
  }
});
