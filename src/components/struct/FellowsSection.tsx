"use client";

import Image from "next/image";
import Link from "next/link";
import Section from "@/components/comp/Section";
import FellowCard from "@/components/struct/FellowCard";
import FELLOWS from "@/data/fellows.json";
import { useT } from "@/providers/LanguageProvider";

export default function FellowsSection() {
  const t = useT();

  return (
    <Section secStyle="bg-fg" contStyle="px-8 pb-12">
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
        <h3 className="text-[15px] font-semibold tracking-[-0.03em] text-[var(--head-text)]">
          {t.fellows.title}
        </h3>
        <span className="font-mono text-[9px] tracking-[0.14em] text-[var(--head-muted)]">
          {String(FELLOWS.length).padStart(2, "0")}
        </span>
      </div>

      <div className="mt-7 grid grid-cols-4 gap-[18px] md:grid-cols-8">
        {FELLOWS.map((fellow) => (
          <FellowCard
            key={fellow.name}
            name={fellow.name}
            picture={fellow.picture}
          />
        ))}
      </div>

      <Link
        href="/selection"
        className="mt-10 inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-[#06202b] transition-[transform,background-color] duration-150 hover:bg-[#4fd3fe] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {t.nav.apply}
      </Link>
    </Section>
  );
}
