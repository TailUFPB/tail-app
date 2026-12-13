"use client";

import Image from "next/image";
import Section from "@/components/comp/Section";
import FellowCard from "@/components/struct/FellowCard";
import FELLOWS from "@/data/fellows.json";
import { useT } from "@/providers/LanguageProvider";

export default function FellowsSection() {
  const t = useT();

  return (
    <Section secStyle="bg-surface" contStyle="pb-16 lg:pb-24">
      <div className="flex items-center gap-3">
        <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-md">
          <Image
            src="/estudar-logo.jpeg"
            alt="Fundação Estudar"
            fill
            sizes="28px"
            className="object-cover"
          />
        </span>
        <h2 className="type-h4">{t.fellows.title}</h2>
        <span className="type-helper tabular-nums">
          {String(FELLOWS.length).padStart(2, "0")}
        </span>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-8">
        {FELLOWS.map((fellow) => (
          <FellowCard
            key={fellow.name}
            name={fellow.name}
            picture={fellow.picture}
          />
        ))}
      </div>
    </Section>
  );
}
