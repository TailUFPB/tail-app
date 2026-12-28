import snapshot from "@/data/notebooks/catalog.json";

export const topics = {
  algorithms: {
    pt: "Lógica e algoritmos",
    en: "Logic & algorithms",
    color: "#36c9fb",
  },
  data: { pt: "Análise de dados", en: "Data analysis", color: "#a6d881" },
  ml: { pt: "Machine Learning", en: "Machine learning", color: "#c2a1f5" },
  nlp: { pt: "Linguagem natural", en: "Natural language", color: "#f2c66d" },
  vision: {
    pt: "Visão computacional",
    en: "Computer vision",
    color: "#f38eaa",
  },
  rl: {
    pt: "Aprendizado por reforço",
    en: "Reinforcement learning",
    color: "#68d8c9",
  },
  formal: {
    pt: "Linguagens formais",
    en: "Formal languages",
    color: "#a3b5ff",
  },
  open: { pt: "Desafio autoral", en: "Open challenge", color: "#c4b7a6" },
} as const;
export type Topic = keyof typeof topics;
export type Question = {
  id: string;
  title: string;
  topic: Topic;
  subject: string;
  extra: boolean;
};
export type Notebook = { period: string; path: string; questions: Question[] };
export const catalog = snapshot as Omit<typeof snapshot, "notebooks"> & {
  notebooks: Notebook[];
};
export const notebooks = catalog.notebooks;
export const questionCount = notebooks.reduce(
  (sum, n) => sum + n.questions.length,
  0,
);
export const normalizeSearch = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
export function filterNotebooks(
  period: string,
  search: string,
  topic = "all",
): Notebook[] {
  const term = normalizeSearch(search.trim());
  return notebooks
    .filter((n) => period === "all" || n.period === period)
    .map((n) => ({
      ...n,
      questions: n.questions.filter(
        (q) =>
          (topic === "all" || q.topic === topic) &&
          normalizeSearch(
            `${n.period} ${q.id} ${q.title} ${q.subject} ${topics[q.topic].pt} ${topics[q.topic].en}`,
          ).includes(term),
      ),
    }))
    .filter((n) => n.questions.length > 0);
}
export function topicCounts(items: Notebook[]) {
  return (Object.keys(topics) as Topic[])
    .map((topic) => ({
      topic,
      count: items.reduce(
        (sum, n) => sum + n.questions.filter((q) => q.topic === topic).length,
        0,
      ),
    }))
    .sort((a, b) => b.count - a.count);
}
/** Splits `content/notebooks/<period>.md` at its `<!-- q-1 -->` markers. */
export function splitQuestions(markdown: string) {
  const [intro, ...rest] = markdown.split(/^<!-- (q-\w+) -->$/m);
  const questions: { id: string; markdown: string }[] = [];
  for (let i = 0; i < rest.length; i += 2)
    questions.push({ id: rest[i], markdown: rest[i + 1] });
  return { intro, questions };
}
export function sourceLinks(notebook: Notebook) {
  const path = notebook.path.split("/").map(encodeURIComponent).join("/");
  return {
    github: `https://github.com/${catalog.repository}/blob/${catalog.revision}/${path}`,
    colab: `https://colab.research.google.com/github/${catalog.repository}/blob/${catalog.revision}/${path}`,
  };
}
