import assert from "node:assert/strict";
import { test } from "node:test";
import sharp from "sharp";
import gallery from "../src/data/gallery.json";

test("gallery items have distinct IDs, bilingual captions and readable images", async () => {
  assert.ok(gallery.length > 0);
  assert.equal(new Set(gallery.map(({ id }) => id)).size, gallery.length);
  for (const { imageUrl, caption } of gallery) {
    assert.ok(caption.pt.trim() && caption.en.trim());
    assert.match(imageUrl, /^\/images\//);
    await sharp("public" + imageUrl).resize(32).raw().toBuffer();
  }
});
