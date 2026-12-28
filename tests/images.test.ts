import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import sharp from "sharp";
import { parseCSV } from "../src/common/lib/parse-csv";
import {
  resolveTeamPhoto,
  TEAM_IMAGE_ROOT,
} from "../src/common/lib/team-photo";
import fellows from "../src/data/fellows.json";
import talks from "../src/data/tail-talks.json";
import network from "../src/data/whale-network.json";

// Use the synced mirror for GitHub URLs so the test works offline.
// Check exact spelling even on case-insensitive development machines.
const files = new Set(
  ["public", "src/data/images"].flatMap((dir) =>
    readdirSync(dir, { recursive: true, encoding: "utf8" }).map(
      (file) => dir + "/" + file.replaceAll("\\", "/"),
    ),
  ),
);

async function checkPhotos(urls: string[]) {
  for (const url of new Set(urls)) {
    if (url.startsWith("https://") && !url.startsWith(TEAM_IMAGE_ROOT))
      continue;
    const path = url.startsWith(TEAM_IMAGE_ROOT)
      ? url.replace(TEAM_IMAGE_ROOT, "src/data/images/")
      : "public" + url;
    assert.ok(files.has(path), "Missing image: " + path);
    await sharp(path).resize(32).raw().toBuffer();
  }
}

test("team photos resolve across all cycles, professors and founders", async () => {
  const photos: string[] = [];
  for (const file of readdirSync("src/data", {
    recursive: true,
    encoding: "utf8",
  })) {
    if (!/(^|[/\\])(directors|presidence|teachers|founders)\.json$/.test(file))
      continue;
    const people = JSON.parse(readFileSync("src/data/" + file, "utf8"));
    for (const person of people) photos.push(resolveTeamPhoto(person.picture));
  }
  await checkPhotos(photos);
});

test("homepage photos and local project covers exist and decode", async () => {
  const projects = parseCSV(readFileSync("src/data/projects.csv", "utf8"));
  await checkPhotos([
    ...fellows.map((fellow) => fellow.picture),
    ...talks.flatMap((talk) => talk.speakers.map((speaker) => speaker.picture)),
    ...network.nodes.map((node) => node.member.picture),
    ...projects.map((project) => project.imagem_proj_url),
    "/tail.png",
    "/tail-network.png",
    "/estudar-logo.jpeg",
    "/images/tail-day2025.jpeg",
  ]);
});
