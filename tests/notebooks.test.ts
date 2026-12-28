import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import {
  notebooks,
  questionCount,
  topicCounts,
  filterNotebooks,
  sourceLinks,
  splitQuestions,
  topics,
} from "../src/common/lib/notebooks/catalog";
import { NotebookMarkdown } from "../src/components/notebooks/NotebookMarkdown";

const read = (period: string) =>
  readFileSync(`content/notebooks/${period}.md`, "utf8");

test("the snapshot accounts for every original main question, including standalone extras", () => {
  const expected = [7, 7, 7, 7, 8, 6, 5, 7, 5, 6, 10];
  assert.deepEqual(
    notebooks.map((n) => n.questions.length),
    expected,
  );
  assert.equal(questionCount, 75);
  for (const notebook of notebooks) {
    const { intro, questions } = splitQuestions(read(notebook.period));
    assert.ok(intro.trim().length > 0, notebook.period);
    assert.deepEqual(
      questions.map((q) => q.id),
      notebook.questions.map((q) => q.id),
      notebook.period,
    );
    for (const [index, { markdown }] of questions.entries())
      assert.ok(
        markdown
          .replace(/[*_`]/g, "")
          .includes(notebook.questions[index].title.replace(/[*_`]/g, "")) ||
          notebook.questions[index].id === "q-extra",
        `${notebook.period} ${notebook.questions[index].id}`,
      );
    assert.equal(
      new Set(notebook.questions.map((q) => q.id)).size,
      questions.length,
    );
    for (const question of notebook.questions) {
      assert.ok(topics[question.topic]);
      assert.ok(question.subject.length > 0);
    }
  }
});

test("charts count each question once and filters preserve period grouping", () => {
  assert.equal(
    topicCounts(notebooks).reduce((sum, row) => sum + row.count, 0),
    75,
  );
  const latest = filterNotebooks("2026.2", "");
  assert.equal(topicCounts(latest).find((row) => row.topic === "ml")?.count, 2);
  assert.equal(latest[0].questions.filter((q) => q.extra).length, 1);
  const vision = filterNotebooks("all", "", "vision");
  assert.ok(
    vision.every((n) => n.questions.every((q) => q.topic === "vision")),
  );
  assert.equal(
    vision.reduce((sum, n) => sum + n.questions.length, 0),
    topicCounts(notebooks).find((row) => row.topic === "vision")?.count,
  );
  assert.equal(
    filterNotebooks("2026.2", "COMPRESSAO")[0].questions[0].id,
    "q-2",
  );
  assert.deepEqual(filterNotebooks("2026.2", "does-not-exist"), []);
  assert.ok(topicCounts([]).every((row) => row.count === 0));
});

test("source and Colab links point to the correct edition", () => {
  for (const notebook of notebooks) {
    const links = sourceLinks(notebook);
    assert.ok(links.github.endsWith(notebook.path));
    assert.ok(links.colab.endsWith(notebook.path));
    assert.ok(
      links.colab.startsWith(
        "https://colab.research.google.com/github/TailUFPB/processo2fase/blob/",
      ),
    );
  }
});

test("notebook HTML is sanitized while formulas and relative images remain readable", () => {
  const html = renderToStaticMarkup(
    createElement(NotebookMarkdown, {
      baseUrl:
        "https://raw.githubusercontent.com/TailUFPB/processo2fase/commit/2026.2/",
      content:
        '<script>alert(1)</script>\n\n<img src="data/test.png" onerror="alert(2)">\n\n[x](javascript:alert)\n\n$x^2$\n\n| A | B |\n|---|---|\n| 1 | 2 |',
    }),
  );
  assert.ok(!html.includes("<script"));
  assert.ok(!html.includes("onerror"));
  assert.ok(!html.includes("javascript:"));
  assert.ok(html.includes("/commit/2026.2/data/test.png"));
  assert.ok(html.includes('class="katex"'));
  assert.ok(html.includes("<table>"));
});

test("the app hosts no notebook files and every extracted figure exists", () => {
  const files = ["public", "content"].flatMap((dir) =>
    readdirSync(dir, { recursive: true, encoding: "utf8" }),
  );
  assert.deepEqual(
    files.filter((file) => file.endsWith(".ipynb")),
    [],
  );
  let figures = 0;
  for (const { period } of notebooks) {
    const markdown = read(period);
    assert.doesNotMatch(markdown, /;base64,[A-Za-z0-9+/]{40}/, period);
    for (const [src] of markdown.matchAll(/\/images\/notebooks\/[\w.-]+/g)) {
      figures++;
      assert.ok(existsSync(`public${src}`), src);
      const html = renderToStaticMarkup(
        createElement(NotebookMarkdown, {
          content: `![figure](${src})`,
          baseUrl: "https://example.org/notebooks/",
        }),
      );
      assert.ok(html.includes(`src="${src}"`), src);
    }
  }
  assert.equal(figures, 3);
});
