"use client";

import Section from "@/components/comp/Section";
import { useT } from "@/providers/LanguageProvider";

/* Tela 6 — vínculos institucionais da liga. */
export default function LinksSection() {
  const t = useT();
  const { eyebrow, title, items } = t.home.links;

  return (
    <Section secStyle="bg-bg" contStyle="pt-[110px]">
      <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--head-cyan)]">
        {eyebrow}
      </span>
      <h2 className="mt-3.5 text-[clamp(30px,3.6vw,42px)] font-semibold leading-[1.1] tracking-[-0.05em] text-[var(--head-text)]">
        {title}
      </h2>

      <div className="mt-11 grid grid-cols-1 gap-[2px] bg-[#1c1e1f] md:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.tag}
            className="flex flex-col gap-3.5 bg-fg px-7 pb-[34px] pt-[30px]"
          >
            <span className="font-mono text-[9px] tracking-[0.14em] text-[var(--head-cyan)]">
              {item.tag}
            </span>
            <p className="text-[21px] font-semibold tracking-[-0.04em] text-[var(--head-text)]">
              {item.title}
            </p>
            <p className="text-[12.5px] leading-[1.75] text-[var(--head-muted)]">
              {item.note}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
