"use client";

import Section from "@/components/comp/Section";
import FellowCard from "@/components/struct/FellowCard";
import FELLOWS from "@/data/fellows.json";
import { useT } from "@/providers/LanguageProvider";

export default function FellowsSection() {
  const t = useT();

  return (
    <Section
      secStyle="bg-fg"
      contStyle="flex flex-col px-8 pb-12 w-full justify-center items-center gap-6"
    >
      <h3 className="text-lg">{t.fellows.title}</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-8 md:gap-x-10 md:gap-y-10 w-full max-w-xl sm:max-w-2xl md:max-w-3xl mx-auto justify-items-center">
        {FELLOWS.map((fellow, index) => (
          <FellowCard
            key={index}
            name={fellow.name}
            picture={fellow.picture}
          />
        ))}
      </div>
    </Section>
  );
}
