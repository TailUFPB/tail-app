"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Section from "@/components/comp/Section";
import { useT } from "@/providers/LanguageProvider";

export function HeadCta() {
  const t = useT();

  return (
    <Section contStyle="pt-16 lg:pt-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="type-eyebrow text-primary">
            {t.blog.latest.eyebrow}
          </span>
          <h2 className="mt-3 max-w-2xl type-h2">{t.blog.latest.empty}</h2>
        </div>
        <Link className="type-link inline-flex items-center gap-2" href="/blog">
          {t.blog.latest.explore} <ArrowUpRight size={17} />
        </Link>
      </div>
    </Section>
  );
}
