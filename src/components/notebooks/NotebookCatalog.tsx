"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ExternalLink,
  Search,
} from "lucide-react";
import { useLanguage } from "@/providers/LanguageProvider";
import {
  catalog,
  notebooks,
  questionCount,
  topics,
  filterNotebooks,
  topicCounts,
  sourceLinks,
  type Topic,
} from "@/lib/notebooks/catalog";

export default function NotebookCatalog() {
  const { lang } = useLanguage();
  const pt = lang === "pt";
  const [period, setPeriod] = useState("all");
  const [topic, setTopic] = useState("all");
  const [search, setSearch] = useState("");
  const [expansion, setExpansion] = useState<{
    filter: string;
    open: boolean;
  } | null>(null);
  const filterKey = JSON.stringify([period, topic, search]);
  const expanded = expansion?.filter === filterKey ? expansion.open : null;
  const questionLabel = (count: number) =>
    pt
      ? count === 1
        ? "questão"
        : "questões"
      : count === 1
        ? "question"
        : "questions";
  const periodLabel = (count: number) =>
    pt
      ? count === 1
        ? "período"
        : "períodos"
      : count === 1
        ? "edition"
        : "editions";
  const base = useMemo(() => filterNotebooks(period, search), [period, search]);
  const visible = useMemo(
    () => filterNotebooks(period, search, topic),
    [period, search, topic],
  );
  const counts = topicCounts(base);
  const total = counts.reduce((sum, row) => sum + row.count, 0);
  const visibleCount = visible.reduce((sum, n) => sum + n.questions.length, 0);
  const max = Math.max(1, ...counts.map((row) => row.count));
  const reset = () => {
    setPeriod("all");
    setTopic("all");
    setSearch("");
  };
  return (
    <main className="site-container study-page">
      <header className="study-hero">
        <div className="study-eyebrow">
          <BookOpen size={15} /> TAIL /{" "}
          {pt ? "APRENDA NA PRÁTICA" : "LEARN BY DOING"}
        </div>
        <h1>
          {pt ? "Conhecimento que vira" : "Turn knowledge into"}
          <br />
          <span>{pt ? "prática." : "practice."}</span>
        </h1>
        <div className="study-hero-bottom">
          <p>
            {pt
              ? "Explore os notebooks da TAIL. Escolha um período, descubra os assuntos e encontre seu próximo desafio."
              : "Explore TAIL’s notebooks. Pick an edition, discover the topics and find your next challenge."}
          </p>
          <a className="study-text-link" href="#question-library">
            {pt ? "Explorar questões" : "Explore questions"}{" "}
            <ArrowDown size={17} />
          </a>
        </div>
        <div className="study-stats">
          <div>
            <strong>{notebooks.length}</strong>
            <span>{pt ? "períodos" : "editions"}</span>
          </div>
          <div>
            <strong>{questionCount}</strong>
            <span>{pt ? "questões" : "questions"}</span>
          </div>
          <div>
            <strong>{Object.keys(topics).length}</strong>
            <span>{pt ? "temáticas" : "topics"}</span>
          </div>
          <p>
            {notebooks[notebooks.length - 1].period} <span>—</span>{" "}
            {notebooks[0].period}
          </p>
        </div>
      </header>
      <section
        id="question-library"
        className="study-library"
        aria-labelledby="library-title"
      >
        <div className="study-section-heading">
          <div>
            <span className="study-eyebrow">
              01 / {pt ? "BIBLIOTECA" : "LIBRARY"}
            </span>
            <h2 id="library-title">
              {pt ? "Um desafio de cada vez." : "One challenge at a time."}
            </h2>
          </div>
          <a
            className="study-text-link"
            href={`https://github.com/${catalog.repository}`}
            target="_blank"
            rel="noreferrer"
          >
            {pt ? "Repositório original" : "Source repository"}{" "}
            <ExternalLink size={14} />
          </a>
        </div>
        <div
          className="study-periods"
          role="group"
          aria-label={pt ? "Filtrar por período" : "Filter by edition"}
        >
          {["all", ...notebooks.map((n) => n.period)].map((p) => (
            <button
              key={p}
              aria-pressed={period === p}
              onClick={() => setPeriod(p)}
            >
              {p === "all" ? (pt ? "Todos os períodos" : "All editions") : p}
            </button>
          ))}
        </div>
        <div className="study-filters">
          <label className="study-search">
            <Search size={18} />
            <span className="sr-only">
              {pt ? "Buscar questões" : "Search questions"}
            </span>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                pt
                  ? "Busque por questão, assunto ou palavra-chave…"
                  : "Search questions, subjects or keywords…"
              }
            />
          </label>
          <label className="study-topic-select">
            <span className="sr-only">{pt ? "Temática" : "Topic"}</span>
            <select value={topic} onChange={(e) => setTopic(e.target.value)}>
              <option value="all">
                {pt ? "Todas as temáticas" : "All topics"}
              </option>
              {Object.entries(topics).map(([id, item]) => (
                <option key={id} value={id}>
                  {item[lang]}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="study-library-grid">
          <aside className="study-chart" aria-labelledby="chart-title">
            <div className="study-eyebrow">
              {pt ? "MAPA DE CONHECIMENTO" : "KNOWLEDGE MAP"}
            </div>
            <h3 id="chart-title">
              {pt ? "Questões por temática" : "Questions by topic"}
            </h3>
            <p>
              {pt
                ? "Clique em uma barra para explorar o assunto."
                : "Select a bar to explore a topic."}
            </p>
            <div className="study-bars">
              {counts.map(({ topic: id, count }) => (
                <button
                  className="study-bar"
                  key={id}
                  aria-pressed={topic === id}
                  onClick={() => setTopic(topic === id ? "all" : id)}
                  aria-label={`${topics[id][lang]}: ${count} ${questionLabel(count)}`}
                >
                  <span className="study-bar-label">
                    <span>{topics[id][lang]}</span>
                    <strong>{count}</strong>
                  </span>
                  <span className="study-bar-track">
                    <span
                      style={{
                        width: `${(count / max) * 100}%`,
                        background: topics[id].color,
                      }}
                    />
                  </span>
                </button>
              ))}
            </div>
            <div className="study-chart-note">
              <strong>
                {total} {questionLabel(total)}{" "}
                {pt ? "no recorte" : "in this selection"}
              </strong>
              <p>
                {pt
                  ? "O gráfico acompanha o período e a busca. Cada questão principal conta uma vez, pela temática predominante. Extras independentes estão incluídos; subquestões não são contadas separadamente."
                  : "The chart follows the edition and search. Each main question counts once under its predominant topic. Standalone extras are included; subquestions are not counted separately."}
              </p>
              <p>
                {pt
                  ? "Classificação editorial para orientar o estudo. Questões repetidas em edições diferentes contam em cada edição."
                  : "Editorial classification for study guidance. Questions repeated across editions count in each edition."}
              </p>
            </div>
          </aside>
          <div className="study-results">
            <div className="study-results-heading">
              <p aria-live="polite">
                <strong>{visibleCount}</strong> {questionLabel(visibleCount)}{" "}
                {pt ? "em" : "across"} <strong>{visible.length}</strong>{" "}
                {periodLabel(visible.length)}
              </p>
              <button
                onClick={() =>
                  setExpansion({ filter: filterKey, open: !expanded })
                }
              >
                {expanded
                  ? pt
                    ? "Recolher períodos"
                    : "Collapse editions"
                  : pt
                    ? "Expandir períodos"
                    : "Expand editions"}
              </button>
            </div>
            {topic !== "all" && (
              <button
                className="study-active-filter"
                onClick={() => setTopic("all")}
              >
                {topics[topic as Topic][lang]} ×
              </button>
            )}
            {visible.length === 0 && (
              <div className="study-empty">
                <BookOpen size={30} />
                <h3>
                  {pt ? "Nenhuma questão encontrada" : "No questions found"}
                </h3>
                <p>
                  {pt
                    ? "Experimente outro assunto ou período."
                    : "Try another topic or edition."}
                </p>
                <button className="study-primary" onClick={reset}>
                  {pt ? "Limpar filtros" : "Clear filters"}
                </button>
              </div>
            )}
            {visible.map((n) => (
              <details
                className="study-edition"
                key={`${n.period}-${expanded}-${period}-${topic}-${search}`}
                open={
                  expanded ??
                  (period !== "all" ||
                    topic !== "all" ||
                    !!search ||
                    n.period === notebooks[0].period)
                }
              >
                <summary>
                  <span className="study-edition-icon">
                    <BookOpen size={20} />
                  </span>
                  <span>
                    <strong>{n.period}</strong>
                    <small>
                      {n.questions.length} {questionLabel(n.questions.length)}
                    </small>
                  </span>
                  <ChevronDown className="study-chevron" size={18} />
                </summary>
                <div className="study-edition-body">
                  <div className="study-edition-actions">
                    <Link href={`/notebooks/${n.period}`}>
                      {pt ? "Ler questões" : "Read questions"}{" "}
                      <ArrowRight size={14} />
                    </Link>
                    <a
                      href={sourceLinks(n).github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {pt ? "Notebook no GitHub" : "Notebook on GitHub"}{" "}
                      <ExternalLink size={13} />
                    </a>
                  </div>
                  <ol>
                    {n.questions.map((q) => (
                      <li key={q.id}>
                        <Link
                          className="study-question"
                          href={`/notebooks/${n.period}#${q.id}`}
                        >
                          <span className="study-question-number">
                            {q.id === "q-extra"
                              ? "+"
                              : q.id.replace("q-", "").padStart(2, "0")}
                          </span>
                          <span className="study-question-content">
                            <span className="study-question-title" lang="pt">
                              {q.title} {q.extra && <em>Extra</em>}
                            </span>
                            <span className="study-subject" lang="pt">
                              {q.subject}
                            </span>
                            <span
                              className="study-topic-badge"
                              style={{ color: topics[q.topic].color }}
                            >
                              <i
                                style={{ background: topics[q.topic].color }}
                              />
                              {topics[q.topic][lang]}
                            </span>
                          </span>
                          <ArrowRight
                            className="study-question-arrow"
                            size={16}
                          />
                        </Link>
                      </li>
                    ))}
                  </ol>
                </div>
              </details>
            ))}
            <p className="study-source-note">
              {pt
                ? "Enunciados no idioma original (português). Materiais históricos de processos seletivos; datas e formulários pertencem à edição original."
                : "Questions are in their original language (Portuguese). Historical selection materials; deadlines and forms belong to the original edition."}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
