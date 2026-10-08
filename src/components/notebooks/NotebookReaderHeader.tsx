"use client";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import { useLanguage } from "@/providers/LanguageProvider";
import { sourceLinks, type Notebook } from "@/lib/notebooks/catalog";
export default function NotebookReaderHeader({
  notebook,
}: {
  notebook: Notebook;
}) {
  const { lang } = useLanguage();
  const pt = lang === "pt";
  const links = sourceLinks(notebook);
  return (
    <header className="study-reader-header">
      <Link className="study-text-link" href="/notebooks">
        <ArrowLeft size={16} />
        {pt ? "Todos os notebooks" : "All notebooks"}
      </Link>
      <span className="study-eyebrow">
        TAIL / {pt ? "CADERNO DE ESTUDO" : "STUDY NOTEBOOK"}
      </span>
      <h1>
        {pt ? "Explore o período" : "Explore the edition"}{" "}
        <span>{notebook.period}</span>
      </h1>
      <p>
        {notebook.questions.length}{" "}
        {pt
          ? "questões · Conteúdo original em português"
          : "questions · Original content in Portuguese"}
      </p>
      <div className="study-reader-actions">
        <a
          className="study-primary"
          href={links.colab}
          target="_blank"
          rel="noreferrer"
        >
          {pt ? "Praticar no Colab" : "Practice in Colab"}{" "}
          <ExternalLink size={16} />
        </a>
        <a className="study-secondary" href={links.download} download>
          <Download size={16} />
          {pt ? "Baixar .ipynb" : "Download .ipynb"}
        </a>
        <a
          className="study-text-link"
          href={links.github}
          target="_blank"
          rel="noreferrer"
        >
          GitHub <ExternalLink size={14} />
        </a>
      </div>
      <p className="study-history-note">
        {pt
          ? "Material histórico do processo seletivo. Prazos, regras e formulários abaixo pertencem à edição original. Para executar ou responder, abra o notebook no Colab e salve uma cópia no seu Drive. Os resultados exibidos aqui são os salvos no arquivo original."
          : "Historical selection material. Deadlines, rules and forms below belong to the original edition. To run or answer questions, open the notebook in Colab and save a copy to your Drive. Outputs shown here were saved in the original file."}
      </p>
    </header>
  );
}
