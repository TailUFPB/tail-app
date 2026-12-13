import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import postcss from "postcss";
import config from "../tailwind.config";

const tokens = new Map<string, string>();
for (const file of ["tokens", "typography"]) {
  const root = postcss.parse(
    readFileSync("src/styles/" + file + ".css", "utf8"),
  );
  root.walkDecls(/^--/, (decl) => {
    tokens.set(decl.prop, decl.value);
  });
}

function luminance(name: string) {
  const channels = tokens
    .get("--" + name)
    ?.split(/\s+/)
    .map(Number);
  assert.ok(channels && channels.length === 3, name);
  const [r, g, b] = channels.map((value) => {
    assert.ok(value >= 0 && value <= 255, name);
    const x = value / 255;
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

test("text, status and control tokens meet minimum contrast on dark surfaces", () => {
  for (const bg of ["background", "surface", "surface-hover"]) {
    for (const fg of [
      "foreground",
      "muted-foreground",
      "primary",
      "success",
      "warning",
      "destructive",
      "border-strong",
    ]) {
      const ratio = (luminance(fg) + 0.05) / (luminance(bg) + 0.05);
      assert.ok(
        ratio >= (fg === "border-strong" ? 3 : 4.5),
        fg + " / " + bg + " = " + ratio,
      );
    }
  }
});

test("Tailwind aliases resolve to declared CSS variables", () => {
  const refs = JSON.stringify(config.theme).matchAll(/var\((--[\w-]+)/g);
  for (const [, name] of refs) {
    if (!name.startsWith("--radix-")) assert.ok(tokens.has(name), name);
  }
});

test("UI classes use the shared type, color, radius and shadow scales", () => {
  for (const file of readdirSync("src", {
    recursive: true,
    encoding: "utf8",
  })) {
    if (!file.endsWith(".tsx")) continue;
    const source = readFileSync("src/" + file, "utf8");
    assert.doesNotMatch(
      source,
      /\b(?:text|bg|border|from|to|shadow|rounded(?:-[trbl]{1,2})?)-\[(?:#|rgb|hsl|\d)|\btext-(?:xs|sm|base|lg|\d*xl)\b|var\(--head-/,
      file,
    );
  }
});
