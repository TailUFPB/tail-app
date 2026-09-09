"use client";

import Image from "next/image";
import Link from "next/link";
import Section from "@/components/comp/Section";
import STATS from "@/data/stats.json";
import { useCountAnimation } from "@/common/hooks/useCountAnimation";
import { useT } from "@/providers/LanguageProvider";

const CTA =
  "inline-flex min-h-[44px] items-center gap-[9px] rounded-[4px] px-5 py-[11px] text-[12.5px] font-semibold transition-colors";

/* Número com contagem animada ao entrar na viewport. */
function Stat({ value, label }: { value: string; label: string }) {
  const { count, elementRef } = useCountAnimation(
    parseInt(value.replace(/\D/g, "")) || 0,
    1400,
  );

  return (
    <div ref={elementRef}>
      <p className="text-[clamp(30px,3.2vw,40px)] font-semibold leading-none tracking-[-0.04em] tabular-nums text-[var(--head-text)]">
        {count}
        <span className="text-[var(--head-cyan)]">
          {value.replace(/\d/g, "")}
        </span>
      </p>
      <p className="mt-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--head-muted)]">
        {label}
      </p>
    </div>
  );
}

/* Tela 1 — hero da home: marca, chamada e a linha de números. */
export default function MainSection() {
  const t = useT();

  return (
    <Section secStyle="bg-bg" contStyle="pt-[72px] pb-[88px]">
      <div className="flex items-center justify-between gap-4 pb-10">
        <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--head-muted)]">
          {t.home.hero.eyebrow}
        </span>
        <span className="hidden whitespace-nowrap font-mono text-[9px] tracking-[0.14em] text-neutral sm:block">
          {t.home.hero.meta}
        </span>
      </div>

      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <h1 className="text-[clamp(34px,3.9vw,52px)] font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--head-text)]">
            {t.home.title.join(" ")}
            <span className="text-[var(--head-cyan)]">.</span>
          </h1>
          <p className="mt-6 max-w-[520px] text-pretty text-base leading-[1.75] text-[var(--head-muted)]">
            {t.home.description}
          </p>
          <div className="mt-[34px] flex flex-wrap gap-3">
            <Link
              href="/projects"
              className={`${CTA} bg-[var(--head-cyan)] !text-[#09202a] hover:bg-[#4ad3ff]`}
            >
              {t.home.hero.ctaProjects}
            </Link>
            <Link
              href="/blog"
              className={`${CTA} border border-[#2f3234] text-[var(--head-text)] hover:border-[var(--head-cyan)]`}
            >
              {t.home.hero.ctaHead}
            </Link>
          </div>
        </div>

        <div className="hidden min-w-0 items-center justify-end lg:flex">
          <Image
            src="/tail.png"
            alt="TAIL"
            width={300}
            height={300}
            priority
            className="h-auto w-full max-w-[300px]"
          />
        </div>
      </div>

      <div className="mt-[76px] grid grid-cols-3 gap-[26px] border-t border-[#232323] pt-[34px] text-center">
        {STATS.metrics.map((metric, i) => (
          <Stat
            key={metric.label}
            value={metric.value}
            label={t.stats.metrics[i] ?? metric.label}
          />
        ))}
      </div>
    </Section>
  );
}
