"use client";
import Link from "next/link";
import Section from "@/components/comp/Section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heading, Text } from "@/components/ui/typography";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { useLanguage } from "@/providers/LanguageProvider";
import { notebooks, questionCount } from "@/lib/notebooks/catalog";
export default function NotebookPreview() {
  const { lang } = useLanguage();
  const pt = lang === "pt";
  return (
    <Section contStyle="pt-12 lg:pt-16">
      <Card className="study-preview">
        <div>
          <span className="study-eyebrow">
            <BookOpen size={15} />{" "}
            {pt ? "ESTUDE COM A TAIL" : "STUDY WITH TAIL"}
          </span>
          <Heading as="h2" className="my-3">
            {pt
              ? "Seu próximo desafio começa aqui."
              : "Your next challenge starts here."}
          </Heading>
          <Text variant="subtext" className="mb-6">
            {pt
              ? `${questionCount} questões, ${notebooks.length} períodos e muitos caminhos para aprender. Explore os notebooks por assunto e coloque o conhecimento em prática.`
              : `${questionCount} questions, ${notebooks.length} editions and many ways to learn. Explore notebooks by topic and put your knowledge into practice.`}
          </Text>
          <Button asChild>
            <Link href="/notebooks">
              {pt ? "Explorar notebooks" : "Explore notebooks"}
              <ArrowUpRight size={18} />
            </Link>
          </Button>
        </div>
        <div className="study-preview-editions">
          {notebooks.slice(0, 3).map((n) => (
            <Link key={n.period} href={`/notebooks/${n.period}`}>
              <span>{n.period}</span>
              <small>
                {n.questions.length}{" "}
                {pt
                  ? n.questions.length === 1
                    ? "questão"
                    : "questões"
                  : n.questions.length === 1
                    ? "question"
                    : "questions"}
              </small>
              <ArrowUpRight size={17} />
            </Link>
          ))}
        </div>
      </Card>
    </Section>
  );
}
