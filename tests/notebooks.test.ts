import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import {
  notebooks,
  questionCount,
  topicCounts,
  filterNotebooks,
  sourceLinks,
  topics,
} from "../src/common/lib/notebooks/catalog";
import { NotebookMarkdown } from "../src/components/notebooks/NotebookMarkdown";

test("the snapshot accounts for every original main question, including standalone extras", () => {
  const expected = [7, 7, 7, 7, 8, 6, 5, 7, 5, 6, 10];
  assert.deepEqual(
    notebooks.map((n) => n.questions.length),
    expected,
  );
  assert.equal(questionCount, 75);
  for (const notebook of notebooks) {
    const raw = JSON.parse(
      readFileSync(`public/notebooks/${notebook.period}.ipynb`, "utf8"),
    );
    const headings: { id: string; startCell: number }[] = [];
    raw.cells.forEach(
      (cell: { cell_type: string; source: string[] }, index: number) => {
        if (cell.cell_type !== "markdown") return;
        for (const line of cell.source.join("").split("\n")) {
          const match = line
            .replace(/[*_`]/g, "")
            .trim()
            .match(/^#{1,6}\s+Questão\s+(\d+|Extra)\b/i);
          if (match)
            headings.push({
              id: `q-${match[1].toLowerCase()}`,
              startCell: index,
            });
        }
      },
    );
    assert.deepEqual(
      notebook.questions.map(({ id, startCell }) => ({ id, startCell })),
      headings,
      notebook.period,
    );
    assert.equal(
      new Set(notebook.questions.map((q) => q.id)).size,
      headings.length,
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

test("reader, source, download and Colab links point to the correct edition", () => {
  for (const notebook of notebooks) {
    const links = sourceLinks(notebook);
    assert.ok(links.github.endsWith(notebook.path));
    assert.ok(links.colab.endsWith(notebook.path));
    assert.ok(
      links.colab.startsWith(
        "https://colab.research.google.com/github/TailUFPB/processo2fase/blob/",
      ),
    );
    assert.ok(readFileSync(`public${links.download}`).byteLength > 0);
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

test("the reader preserves embedded PNG figures in the source notebooks", () => {
  for (const period of ["2026.2", "2025", "2022.2"]) {
    const { cells } = JSON.parse(readFileSync(`public/notebooks/${period}.ipynb`, "utf8"));
    const source = cells
      .filter((cell: { cell_type: string }) => cell.cell_type === "markdown")
      .map((cell: { source: string | string[] }) => [cell.source].flat().join(""))
      .find((content: string) => content.includes("data:image/png;base64,"));
    assert.ok(source, period);
    const html = renderToStaticMarkup(
      createElement(NotebookMarkdown, {
        content: source,
        baseUrl: "https://example.org/notebooks/",
      }),
    );
    assert.match(html, /<img[^>]+src="data:image\/png;base64,/);
  }
});
