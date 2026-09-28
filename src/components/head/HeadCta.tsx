"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Section from "@/components/comp/Section";
import { useT } from "@/providers/LanguageProvider";

export function HeadCta() {
  const t = useT();

  return (
    <Section secStyle="head-scope bg-bg" contStyle="pt-[110px]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--head-cyan)]">
            {t.blog.latest.eyebrow}
          </span>
          <h2 className="mt-3.5 max-w-[620px] text-pretty text-[clamp(30px,3.6vw,42px)] font-semibold leading-[1.1] tracking-[-0.05em] text-[var(--head-text)]">
            {t.blog.latest.empty}
          </h2>
        </div>
        <Link className="head-text-link" href="/blog">
          {t.blog.latest.explore} <ArrowUpRight size={17} />
        </Link>
      </div>
    </Section>
  );
}
