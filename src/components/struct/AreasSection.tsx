"use client";

import Section from "@/components/comp/Section";
import { useT } from "@/providers/LanguageProvider";

/* Tela 3 — áreas de pesquisa: malha de fichas separadas por 2px de linha. */
export default function AreasSection() {
  const t = useT();
  const { eyebrow, title, meta, items } = t.home.areas;
  const total = items.reduce((sum, area) => sum + area.count, 0);

  return (
    <Section secStyle="bg-bg" contStyle="pt-[110px]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--head-cyan)]">
            {eyebrow}
          </span>
          <h2 className="mt-3.5 text-[clamp(30px,3.6vw,42px)] font-semibold leading-[1.1] tracking-[-0.05em] text-[var(--head-text)]">
            {title}
          </h2>
        </div>
        <span className="font-mono text-[9px] tracking-[0.14em] text-[var(--head-muted)]">
          {meta.replace("{count}", String(total))}
        </span>
      </div>

      {/* O fundo do grid é a própria linha: as fichas cobrem tudo menos o gap. */}
      <div className="mt-11 grid grid-cols-1 gap-[2px] bg-[#1c1e1f] sm:grid-cols-2 lg:grid-cols-4">
        {items.map((area) => (
          <div
            key={area.tag}
            className="grid gap-3.5 bg-bg px-6 pb-[30px] pt-[26px] transition-colors hover:bg-[#171717] lg:row-span-3 lg:[grid-template-rows:subgrid]"
          >
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-mono text-[9px] tracking-[0.14em] text-[var(--head-cyan)]">
                {area.tag}
              </span>
              <span className="text-[13px] font-semibold tabular-nums text-[var(--head-text)]">
                {area.count}
              </span>
            </div>
            <p className="self-end text-[18px] font-semibold leading-[1.2] tracking-[-0.04em] text-[var(--head-text)]">
              {area.name}
            </p>
            <p className="text-[12.5px] leading-[1.7] text-[var(--head-muted)]">
              {area.note}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
