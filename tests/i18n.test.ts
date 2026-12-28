import { test } from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_LANGUAGE,
  detectLanguage,
  LANGUAGE_BOOT_SCRIPT,
} from "../src/common/i18n/detect";
import { errorMessage, isErrorKey } from "../src/common/i18n/errors";
import { dictionaries } from "../src/common/i18n/dictionaries";

test("browser preferences pick a language the site can serve", () => {
  assert.equal(detectLanguage(["pt-BR", "en"]), "pt");
  assert.equal(detectLanguage(["PT"]), "pt");
  assert.equal(detectLanguage(["en-US"]), "en");
  assert.equal(detectLanguage(["es-ES", "pt-PT"]), "pt");
  assert.equal(detectLanguage(["es-ES"]), "en");
  assert.equal(detectLanguage([]), "en");
  assert.equal(detectLanguage(undefined), "en");
});

test("the pre-paint script agrees with detectLanguage", () => {
  const run = (languages: string[] | undefined, stored: string | null) => {
    const dataset: { langPending?: string } = {};
    new Function("localStorage", "navigator", "document", LANGUAGE_BOOT_SCRIPT)(
      { getItem: () => stored },
      { languages },
      { documentElement: { dataset } },
    );
    return dataset.langPending ?? DEFAULT_LANGUAGE;
  };
  for (const languages of [["pt-BR", "en"], ["PT"], ["en-US", "pt"], ["es", "pt-PT"], ["es"], [], undefined])
    assert.equal(run(languages, null), detectLanguage(languages));
  assert.equal(run(["pt-BR"], "en"), "en");
  assert.equal(run(["en-US"], "pt"), "pt");
  assert.equal(run(["pt-BR"], "xx"), "pt");
});

test("API error keys resolve in both languages", () => {
  assert.equal(errorMessage("postNotFound", "en"), "Post not found.");
  assert.equal(errorMessage("postNotFound", "pt"), "Post não encontrado.");
  assert.equal(errorMessage("postNotFound"), "Post not found.");
  assert.match(errorMessage("mediaTooLarge", "pt", { kind: "vídeo" }), /vídeo/);
  assert.match(errorMessage("invalidField", "en", { field: "cover" }), /cover/);
  assert.equal(isErrorKey("postNotFound"), true);
  assert.equal(isErrorKey("Post not found."), false);
});

test("every English string has a Portuguese counterpart", () => {
  const walk = (en: unknown, pt: unknown, path: string) => {
    assert.equal(typeof pt, typeof en, `${path} is missing or mistyped in pt`);
    if (typeof en === "string")
      return assert.notEqual(pt, "", `${path} is empty in pt`);
    if (Array.isArray(en)) {
      assert.ok(Array.isArray(pt), `${path} should be an array in pt`);
      assert.equal(
        (pt as unknown[]).length,
        en.length,
        `${path} has a different length in pt`,
      );
    }
    for (const [key, value] of Object.entries(en as object))
      walk(value, (pt as Record<string, unknown>)[key], `${path}.${key}`);
  };
  walk(dictionaries.en, dictionaries.pt, "dictionary");
});

test("every whale network member resolves to a label in both languages", async () => {
  const { default: whale } = await import("../src/data/whale-network.json");
  for (const { member } of whale.nodes) {
    for (const lang of ["en", "pt"] as const) {
      const labels = dictionaries[lang].whaleNetwork;
      assert.ok(member.role in labels.roles, `${member.name}: unknown role "${member.role}"`);
      assert.ok(member.diretoria in labels.squads, `${member.name}: unknown squad "${member.diretoria}"`);
    }
  }
});
