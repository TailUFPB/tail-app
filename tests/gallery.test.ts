import { test } from "node:test";
import assert from "node:assert/strict";
import gallery from "../src/data/gallery.json";

const DATE = /^\d{2}\/\d{2}\/\d{4}$/;

function parse(date: string) {
  const [day, month, year] = date.split("/").map(Number);
  return Date.UTC(year, month - 1, day);
}

test("gallery.json is well formed", () => {
  assert.ok(gallery.length > 0, "gallery must not be empty");

  const ids = new Set<string>();
  for (const moment of gallery) {
    assert.ok(!ids.has(moment.id), `duplicate id ${moment.id}`);
    ids.add(moment.id);

    assert.match(
      moment.date,
      DATE,
      `${moment.id}: use a date like 15/09/2026, got ${moment.date}`,
    );
    assert.ok(
      !Number.isNaN(parse(moment.date)),
      `${moment.id}: invalid date ${moment.date}`,
    );

    assert.ok(
      moment.imageUrl === null || typeof moment.imageUrl === "string",
      `${moment.id}: imageUrl must be null or a string`,
    );
    if (typeof moment.imageUrl === "string") {
      assert.match(
        moment.imageUrl,
        /^(https:\/\/|\/)/,
        `${moment.id}: imageUrl must be an https:// URL or a local /path`,
      );
    }
  }
});

test("gallery.json is in chronological order", () => {
  const timestamps = gallery.map((moment) => parse(moment.date));
  for (let i = 1; i < timestamps.length; i++) {
    assert.ok(
      timestamps[i] >= timestamps[i - 1],
      `${gallery[i].id} is out of order: ${gallery[i].date} comes before ${gallery[i - 1].date}`,
    );
  }
});
