import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  catalog,
  notebooks,
  splitQuestions,
  topics,
} from "@/lib/notebooks/catalog";
import { NotebookMarkdown } from "@/components/notebooks/NotebookMarkdown";
import NotebookReaderHeader from "@/components/notebooks/NotebookReaderHeader";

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
  const { intro, questions } = splitQuestions(
    await readFile(
      path.join(process.cwd(), "content/notebooks", `${notebook.period}.md`),
      "utf8",
    ),
  );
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
          <section className="study-cell" id="instructions">
            <NotebookMarkdown content={intro} baseUrl={baseUrl} />
          </section>
          {notebook.questions.map((question, index) => (
            <section className="study-cell" key={question.id} id={question.id}>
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
              <NotebookMarkdown
                content={questions[index].markdown}
                baseUrl={baseUrl}
              />
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
