import { test, after } from "node:test";
import assert from "node:assert/strict";
import { access, mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { database, ephemeralDatabase } from "../src/common/lib/head/db";
import {
  createPost,
  createTranslation,
  languageVersions,
  mutatePost,
  getPost,
  listArticles,
  releaseScheduled,
  revisions,
  grantAdmin,
  revokeAdmin,
  hasPublishingAccess,
  featurePost,
} from "../src/common/lib/head/store";
import {
  blankContent,
  safeUrl,
  selectArticleVersions,
} from "../src/common/lib/head/types";
import { byteRange, getMedia, saveMedia } from "../src/common/lib/head/media";
import { parsePost, repositoryArticles } from "../src/common/lib/head/posts";
import { articleHeadings, embedUrl } from "../src/common/lib/head/markdown";
import { limitedBody, verifyOrigin } from "../src/common/lib/head/http";

test("Vercel without a remote database is treated as ephemeral", () => {
  const saved = { ...process.env };
  try {
    delete process.env.HEAD_DATA_DIR;
    delete process.env.HEAD_DATABASE_URL;
    delete process.env.VERCEL;
    assert.equal(ephemeralDatabase(), false);
    process.env.VERCEL = "1";
    assert.equal(ephemeralDatabase(), true);
    process.env.HEAD_DATABASE_URL = "libsql://example";
    assert.equal(ephemeralDatabase(), false);
  } finally {
    process.env = saved;
  }
});

test("repository posts are valid, bilingual and have their covers", async () => {
  const posts = await repositoryArticles();
  assert.ok(posts.length > 0);
  assert.equal(new Set(posts.map((p) => p.slug)).size, posts.length);
  for (const post of posts) {
    assert.deepEqual(
      posts
        .filter((p) => p.translationKey === post.translationKey)
        .map((p) => p.language)
        .sort(),
      ["en", "pt"],
      post.id,
    );
    if (post.cover.startsWith("/")) await access("public" + post.cover);
    assert.ok(!post.cover || post.coverAlt, post.id);
  }
  const head = "title: A: b\nsummary: s\ncategory: Projects\nslug: a";
  const source = `---\n${head}\npublishedAt: 2026-01-02\n---\n\nText\n\n---\n\nMore`;
  const parsed = parsePost("a.en.md", source);
  assert.equal(parsed.title, "A: b");
  assert.equal(parsed.markdown, "Text\n\n---\n\nMore");
  assert.throws(() => parsePost("a.fr.md", source));
  assert.throws(() =>
    parsePost("a.en.md", source.replace("slug: a", "slug: A b")),
  );
  assert.throws(() =>
    parsePost("a.en.md", source.replace("2026-01-02", "soon")),
  );
});

let directory: string;
test("HEAD publishing lifecycle and private media", async (t) => {
  directory = await mkdtemp(path.join(os.tmpdir(), "head-tests-"));
  process.env.HEAD_DATA_DIR = directory;
  delete process.env.HEAD_DATABASE_URL;
  const initial = {
    ...blankContent,
    title: "Original title",
    summary: "A clear introduction.",
    markdown: "## First section\n\nOriginal article text.",
  };
  let post = await createPost("writer", initial);

  await t.test("unpublished posts stay out of public discovery", async () => {
    assert.equal((await listArticles()).length, 0);
  });
  await t.test(
    "first publication requires preview of current version",
    async () => {
      await assert.rejects(
        mutatePost(
          post.id,
          { action: "publish", version: post.version },
          "writer",
        ),
        /previewRequired/,
      );
      post = await mutatePost(
        post.id,
        { action: "preview", version: post.version },
        "writer",
      );
      post = await mutatePost(
        post.id,
        {
          action: "save",
          version: post.version,
          content: { ...initial, title: "Public title" },
        },
        "writer",
      );
      await assert.rejects(
        mutatePost(
          post.id,
          { action: "publish", version: post.version },
          "writer",
        ),
        /previewRequired/,
      );
      post = await mutatePost(
        post.id,
        { action: "preview", version: post.version },
        "writer",
      );
      post = await mutatePost(
        post.id,
        { action: "publish", version: post.version },
        "writer",
      );
      assert.equal((await listArticles())[0].title, "Public title");
    },
  );
  const originalDate = post.publishedAt;
  const originalSlug = post.slug;
  await t.test(
    "autosave stays private; explicit update preserves URL and publication date",
    async () => {
      post = await mutatePost(
        post.id,
        {
          action: "save",
          version: post.version,
          content: { ...post.draft, title: "Private edit" },
        },
        "writer",
      );
      assert.equal((await listArticles())[0].title, "Public title");
      assert.equal("draft" in (await listArticles())[0], false);
      post = await mutatePost(
        post.id,
        { action: "publish", version: post.version },
        "writer",
      );
      assert.equal((await listArticles())[0].title, "Private edit");
      assert.equal(post.publishedAt, originalDate);
      assert.equal(post.slug, originalSlug);
      assert.ok(post.updatedAt);
      await assert.rejects(
        mutatePost(
          post.id,
          {
            action: "save",
            version: post.version,
            content: post.draft,
            slug: "changed-url",
          },
          "writer",
        ),
        /slugLocked/,
      );
    },
  );
  await t.test(
    "concurrent stale edits cannot overwrite a newer draft",
    async () => {
      const stale = post.version;
      post = await mutatePost(
        post.id,
        {
          action: "save",
          version: stale,
          content: { ...post.draft, title: "Current draft" },
        },
        "writer",
      );
      await assert.rejects(
        mutatePost(
          post.id,
          { action: "save", version: stale, content: initial },
          "other-admin",
        ),
        /versionConflict/,
      );
      assert.equal((await getPost(post.id)).draft.title, "Current draft");
    },
  );
  await t.test("restoring history changes only the draft", async () => {
    const history = await revisions(post.id);
    const previous = history.find(
      (item) => item.content.title === "Original title",
    )!;
    assert.ok(previous);
    post = await mutatePost(
      post.id,
      { action: "restore", version: post.version, revisionId: previous.id },
      "writer",
    );
    assert.equal(post.draft.title, "Original title");
    assert.equal(post.live?.title, "Private edit");
  });
  await t.test(
    "scheduled copies remain frozen while newer drafts are edited",
    async () => {
      const when = new Date(Date.now() + 60000).toISOString();
      post = await mutatePost(
        post.id,
        { action: "schedule", version: post.version, scheduledAt: when },
        "writer",
      );
      post = await mutatePost(
        post.id,
        {
          action: "save",
          version: post.version,
          content: { ...post.draft, title: "Later private draft" },
        },
        "writer",
      );
      assert.equal(post.live?.title, "Private edit");
      await releaseScheduled(new Date(Date.now() + 120000).toISOString());
      post = await getPost(post.id);
      assert.equal(post.live?.title, "Original title");
      assert.equal(post.draft.title, "Later private draft");
      assert.equal(post.publishedAt, originalDate);
      assert.equal(post.scheduledAt, null);
    },
  );
  await t.test(
    "uploaded files require a live reference; unpublishing removes public access",
    async () => {
      const media = await saveMedia(
        post.id,
        Buffer.from("WEBVTT\n\n00:00.000 --> 00:01.000\nHello\n"),
        "captions.vtt",
      );
      const id = media.url.split("/").pop()!;
      assert.equal((await getMedia(id)).isPublic, false);
      post = await mutatePost(
        post.id,
        {
          action: "save",
          version: post.version,
          content: {
            ...post.draft,
            markdown: `A recording. [Captions](${media.url})`,
          },
        },
        "writer",
      );
      assert.equal((await getMedia(id)).isPublic, false);
      post = await mutatePost(
        post.id,
        { action: "publish", version: post.version },
        "writer",
      );
      assert.equal((await getMedia(id)).isPublic, true);
      await featurePost(post.id, true);
      post = await mutatePost(
        post.id,
        { action: "unpublish", version: post.version },
        "writer",
      );
      assert.equal((await listArticles()).length, 0);
      assert.equal((await getMedia(id)).isPublic, false);
      assert.equal(post.featured, false);
      assert.ok((await revisions(post.id)).length);
      assert.deepEqual(post.draft.authors, ["TAIL"]);
    },
  );
  await t.test(
    "linked languages have independent drafts, publishing, history, and shared media",
    async () => {
      let english = await createPost("writer", initial);
      const media = await saveMedia(
        english.id,
        Buffer.from("WEBVTT\n\n00:00.000 --> 00:01.000\nHello\n"),
        "shared.vtt",
      );
      const mediaId = media.url.split("/").pop()!;
      let portuguese = await createTranslation(english.id, "pt", "writer");
      assert.equal(portuguese.translationKey, english.translationKey);
      assert.equal(portuguese.draft.title, "");
      assert.equal(
        (await createTranslation(english.id, "pt", "writer")).id,
        portuguese.id,
      );
      assert.equal((await languageVersions(english.id)).length, 2);
      await assert.rejects(
        mutatePost(
          portuguese.id,
          {
            action: "save",
            version: portuguese.version,
            content: { ...initial, language: "en" },
          },
          "writer",
        ),
        /languageVersionExists/,
      );
      portuguese = await mutatePost(
        portuguese.id,
        {
          action: "save",
          version: portuguese.version,
          content: {
            ...initial,
            title: "Título em português",
            language: "pt",
            markdown: `Texto. [Legendas](${media.url})`,
          },
        },
        "writer",
      );
      assert.equal((await getMedia(mediaId)).isPublic, false);
      await assert.rejects(
        mutatePost(
          portuguese.id,
          { action: "publish", version: portuguese.version },
          "writer",
        ),
        /previewRequired/,
      );
      english = await mutatePost(
        english.id,
        { action: "preview", version: english.version },
        "writer",
      );
      english = await mutatePost(
        english.id,
        { action: "publish", version: english.version },
        "writer",
      );
      assert.equal(
        (await listArticles()).find((a) => a.id === english.id)!.translations!
          .length,
        1,
      );
      portuguese = await mutatePost(
        portuguese.id,
        { action: "preview", version: portuguese.version },
        "writer",
      );
      portuguese = await mutatePost(
        portuguese.id,
        { action: "publish", version: portuguese.version },
        "writer",
      );
      const articles = (await listArticles()).filter(
        (a) => a.translationKey === english.translationKey,
      );
      assert.equal(articles.length, 2);
      assert.equal(articles[0].translations!.length, 2);
      assert.deepEqual(
        selectArticleVersions(articles).map((a) => a.id),
        [english.id],
      );
      assert.deepEqual(
        selectArticleVersions(articles, "pt").map((a) => a.id),
        [portuguese.id],
      );
      assert.equal((await getMedia(mediaId)).isPublic, true);
      const previous = (await revisions(portuguese.id)).find(
        (r) => r.action === "Published",
      )!;
      portuguese = await mutatePost(
        portuguese.id,
        {
          action: "save",
          version: portuguese.version,
          content: { ...portuguese.draft, title: "Edição privada" },
        },
        "writer",
      );
      assert.equal(portuguese.live!.title, "Título em português");
      assert.equal((await getPost(english.id)).draft.title, initial.title);
      await assert.rejects(
        mutatePost(
          portuguese.id,
          {
            action: "save",
            version: portuguese.version,
            content: { ...portuguese.draft, language: "en" },
          },
          "writer",
        ),
        /languageLocked/,
      );
      portuguese = await mutatePost(
        portuguese.id,
        {
          action: "restore",
          version: portuguese.version,
          revisionId: previous.id,
        },
        "writer",
      );
      assert.equal(portuguese.draft.title, "Título em português");
      assert.equal(portuguese.draft.language, "pt");
      english = await mutatePost(
        english.id,
        { action: "unpublish", version: english.version },
        "writer",
      );
      assert.equal((await getMedia(mediaId)).isPublic, true);
      assert.equal(
        (await listArticles()).find((a) => a.id === portuguese.id)!
          .translations!.length,
        1,
      );
      await mutatePost(
        portuguese.id,
        { action: "unpublish", version: portuguese.version },
        "writer",
      );
      assert.equal((await getMedia(mediaId)).isPublic, false);
    },
  );
  await t.test("file checks reject HTML disguised as an image", async () => {
    await assert.rejects(
      saveMedia(post.id, Buffer.from("<script>alert(1)</script>"), "image.jpg"),
      /unsupportedFile/,
    );
  });
  await t.test(
    "only owners and explicitly approved active members can publish",
    async () => {
      assert.equal(await hasPublishingAccess("member", "101"), false);
      assert.equal(await hasPublishingAccess("admin", "100"), true);
      await grantAdmin("101", "member-name", "owner");
      assert.equal(await hasPublishingAccess("member", "101"), true);
      assert.equal(await hasPublishingAccess(null, "101"), false);
      await revokeAdmin("101");
      assert.equal(await hasPublishingAccess("member", "101"), false);
      assert.equal((await getPost(post.id)).draft.authors[0], "TAIL");
    },
  );
});

test("media ranges support seeking and reject invalid ranges", () => {
  assert.deepEqual(byteRange("bytes=0-9", 100), { start: 0, end: 9 });
  assert.deepEqual(byteRange("bytes=90-", 100), { start: 90, end: 99 });
  assert.deepEqual(byteRange("bytes=-10", 100), { start: 90, end: 99 });
  assert.throws(() => byteRange("bytes=100-200", 100));
  assert.throws(() => byteRange("bytes=9-1", 100));
  assert.throws(() => byteRange("bytes=0-1,3-4", 100));
});
test("Markdown headings and embed allowlist", () => {
  assert.deepEqual(
    articleHeadings(
      "## Hello **world**\n\n```\n## Not a heading\n```\n\n## Hello world",
    ),
    [
      { id: "head-hello-world", text: "Hello world", level: 2 },
      { id: "head-hello-world-1", text: "Hello world", level: 2 },
    ],
  );
  assert.equal(
    embedUrl("https://youtu.be/abcdefghijk"),
    "https://www.youtube-nocookie.com/embed/abcdefghijk",
  );
  assert.equal(
    embedUrl("https://vimeo.com/123456"),
    "https://player.vimeo.com/video/123456",
  );
  assert.equal(
    embedUrl("https://youtube.com.evil.test/watch?v=abcdefghijk"),
    null,
  );
  for (const url of [
    "javascript:alert(1)",
    "data:text/html,hi",
    "//evil.test",
    "/\\evil.test",
    "https://example.com\n",
  ])
    assert.equal(safeUrl(url), false, url);
});
test("mutations require same-origin requests and body limits apply without content-length", async () => {
  assert.throws(
    () =>
      verifyOrigin(
        new Request("http://localhost:3000/api/head/posts", {
          headers: { origin: "https://evil.test" },
        }),
      ),
    /originNotAllowed/,
  );
  verifyOrigin(
    new Request("http://localhost:3000/api/head/posts", {
      headers: { origin: "http://localhost:3000" },
    }),
  );
  verifyOrigin(
    new Request("http://localhost:3000/api/head/posts", {
      headers: { host: "127.0.0.1:3000", origin: "http://127.0.0.1:3000" },
    }),
  );
  await assert.rejects(
    limitedBody(
      new Request("http://localhost", { method: "POST", body: "123456" }),
      5,
    ),
    /tooLarge/,
  );
});
after(async () => {
  if (directory) {
    (await database()).close();
    await rm(directory, { recursive: true, force: true });
  }
});
