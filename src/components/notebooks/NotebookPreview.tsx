"use client";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { useLanguage } from "@/providers/LanguageProvider";
import { notebooks, questionCount } from "@/lib/notebooks/catalog";
export default function NotebookPreview() {
  const { lang } = useLanguage();
  const pt = lang === "pt";
  return (
    <section className="study-preview">
      <div>
        <span className="study-eyebrow">
          <BookOpen size={15} /> {pt ? "ESTUDE COM A TAIL" : "STUDY WITH TAIL"}
        </span>
        <h2>
          {pt
            ? "Seu próximo desafio começa aqui."
            : "Your next challenge starts here."}
        </h2>
        <p>
          {pt
            ? `${questionCount} questões, ${notebooks.length} períodos e muitos caminhos para aprender. Explore os notebooks por assunto e coloque o conhecimento em prática.`
            : `${questionCount} questions, ${notebooks.length} editions and many ways to learn. Explore notebooks by topic and put your knowledge into practice.`}
        </p>
        <Link className="study-primary" href="/notebooks">
          {pt ? "Explorar notebooks" : "Explore notebooks"}
          <ArrowUpRight size={18} />
        </Link>
      </div>
      <div className="study-preview-editions">
        {notebooks.slice(0, 3).map((n) => (
          <Link key={n.period} href={`/notebooks/${n.period}`}>
            <span>{n.period}</span>
            <small>
              {n.questions.length} {pt ? "questões" : "questions"}
            </small>
            <ArrowUpRight size={17} />
          </Link>
        ))}
      </div>
    </section>
  );
}
