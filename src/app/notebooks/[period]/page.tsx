import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { catalog, notebooks, topics } from "@/lib/notebooks/catalog";
import { NotebookMarkdown } from "@/components/notebooks/NotebookMarkdown";
import NotebookReaderHeader from "@/components/notebooks/NotebookReaderHeader";

type Output = {
  output_type: string;
  text?: string | string[];
  data?: Record<string, string | string[]>;
  ename?: string;
  evalue?: string;
};
type Cell = {
  cell_type: string;
  source: string | string[];
  outputs?: Output[];
};
const join = (text?: string | string[]) =>
  Array.isArray(text) ? text.join("") : text || "";
export function generateStaticParams() {
  return notebooks.map(({ period }) => ({ period }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ period: string }>;
}): Promise<Metadata> {
  const { period } = await params;
  return { title: `Notebook ${period} | TAIL` };
}
export default async function Page({
  params,
}: {
  params: Promise<{ period: string }>;
}) {
  const { period } = await params;
  const notebook = notebooks.find((n) => n.period === period);
  if (!notebook) notFound();
  const original = JSON.parse(
    await readFile(
      path.join(
        process.cwd(),
        "public",
        "notebooks",
        `${notebook.period}.ipynb`,
      ),
      "utf8",
    ),
  ) as { cells: Cell[] };
  const baseUrl = `https://raw.githubusercontent.com/${catalog.repository}/${catalog.revision}/${notebook.path.split("/").slice(0, -1).join("/")}/`;
  return (
    <main className="site-container study-page study-reader">
      <NotebookReaderHeader notebook={notebook} />
      <div className="study-reader-grid">
        <aside className="study-toc" lang="pt" aria-label="Sumário do notebook">
          <h2>Neste notebook</h2>
          <a href="#instructions">Introdução e instruções</a>
          {notebook.questions.map((q) => (
            <a key={q.id} href={`#${q.id}`}>
              <span style={{ color: topics[q.topic].color }}>
                {q.id === "q-extra" ? "Extra" : `Questão ${q.id.slice(2)}`}
              </span>
              <strong>{q.title}</strong>
              <small>{q.subject}</small>
            </a>
          ))}
        </aside>
        <article className="study-notebook" lang="pt">
          <div id="instructions" />
          {original.cells.map((cell, index) => {
            const question = notebook.questions.find(
              (q) => q.startCell === index,
            );
            return (
              <section className="study-cell" key={index} id={question?.id}>
                {question && (
                  <div
                    className="study-reader-topic"
                    style={{ borderColor: topics[question.topic].color }}
                  >
                    <span
                      className="study-topic-badge"
                      style={{ color: topics[question.topic].color }}
                    >
                      {topics[question.topic].pt}
                      {question.extra ? " · Extra" : ""}
                    </span>
                    <strong>{question.subject}</strong>
                  </div>
                )}
                {cell.cell_type === "markdown" ? (
                  <NotebookMarkdown
                    content={join(cell.source)}
                    baseUrl={baseUrl}
                  />
                ) : cell.cell_type === "code" ? (
                  <div className="study-code-cell">
                    <div className="study-code-label">
                      PYTHON <span>Leitura · execute no Colab</span>
                    </div>
                    <pre>
                      <code>
                        {join(cell.source) || "# Célula para sua resposta"}
                      </code>
                    </pre>
                    {cell.outputs?.map((output, i) => (
                      <div className="study-output" key={i}>
                        {output.data?.["image/png"] ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            alt="Resultado salvo no notebook"
                            loading="lazy"
                            src={`data:image/png;base64,${join(output.data["image/png"]).replace(/\s/g, "")}`}
                          />
                        ) : output.data?.["text/html"] ? (
                          <NotebookMarkdown
                            content={join(output.data["text/html"])}
                            baseUrl={baseUrl}
                          />
                        ) : (
                          <pre>
                            {join(output.text || output.data?.["text/plain"]) ||
                              (output.ename
                                ? `${output.ename}: ${output.evalue || ""}`
                                : "Formato de resultado disponível no notebook original.")}
                          </pre>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <pre>{join(cell.source)}</pre>
                )}
              </section>
            );
          })}
        </article>
      </div>
    </main>
  );
}
