"use client";

import { useState } from "react";
import Section from "@/components/comp/Section";
import PersonCard, { Person } from "@/components/struct/PersonCard";

import { useT } from "@/providers/LanguageProvider";
import TEACHERS from "@/data/teachers.json";
import FOUNDERS from "@/data/founders.json";
import PRESIDENCE_2026_1 from "@/data/2026-1/presidence.json";
import DIRECTORS_2026_1 from "@/data/2026-1/directors.json";
import PRESIDENCE_2025 from "@/data/2025/presidence.json";
import DIRECTORS_2025 from "@/data/2025/directors.json";
import PRESIDENCE_2024_2 from "@/data/2024-2/presidence.json";
import DIRECTORS_2024_2 from "@/data/2024-2/directors.json";

/* Ordem explícita: chaves numéricas ("2025") saltam para a frente em Object.keys. */
const CYCLE_IDS = ["2026-1", "2025", "2024-2"];

const CYCLES: Record<string, { presidence: Person[]; directors: Person[] }> = {
  "2026-1": { presidence: PRESIDENCE_2026_1, directors: DIRECTORS_2026_1 },
  "2025": { presidence: PRESIDENCE_2025, directors: DIRECTORS_2025 },
  "2024-2": { presidence: PRESIDENCE_2024_2, directors: DIRECTORS_2024_2 },
};

const EYEBROW =
  "text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--head-cyan)]";
const MONO = "font-mono text-[9px] tracking-[0.14em] text-[var(--head-muted)]";
const GRID =
  "mt-[26px] grid grid-cols-3 gap-[26px] sm:grid-cols-4 lg:grid-cols-6";

const pad = (n: number) => String(n).padStart(2, "0");

function PeopleGrid({ people }: { people: Person[] }) {
  return (
    <div className={GRID}>
      {people.map((person, index) => (
        <PersonCard key={`${person.name}-${index}`} {...person} />
      ))}
    </div>
  );
}

export default function Page() {
  const t = useT();
  const [cycle, setCycle] = useState(CYCLE_IDS[0]);
  const current = CYCLES[cycle];

  return (
    <main className="head-scope w-full">
      <Section secStyle="bg-bg" contStyle="pt-[76px]">
        <div className="flex items-center justify-between gap-4 pb-10">
          <span className={EYEBROW}>{t.team.eyebrow}</span>
          <span className={`hidden whitespace-nowrap sm:block ${MONO}`}>
            {t.team.meta
              .replace("{teachers}", String(TEACHERS.length))
              .replace("{founders}", String(FOUNDERS.length))
              .replace("{cycles}", String(CYCLE_IDS.length))}
          </span>
        </div>
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <h1 className="text-[clamp(32px,3.8vw,50px)] font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--head-text)]">
            {t.team.title}
            <span className="text-[var(--head-cyan)]">.</span>
          </h1>
          <p className="text-pretty text-[15.5px] leading-[1.85] text-[var(--head-muted)]">
            {t.team.description}
          </p>
        </div>
      </Section>

      <Section secStyle="bg-bg" contStyle="pt-24">
        <div className="flex items-baseline gap-3.5">
          <span className={EYEBROW}>{t.team.professors}</span>
          <span className={MONO}>{pad(TEACHERS.length)}</span>
        </div>
        <PeopleGrid people={TEACHERS} />
      </Section>

      <Section secStyle="bg-bg" contStyle="pt-[72px]">
        <div className="flex items-baseline gap-3.5">
          <span className={EYEBROW}>{t.team.founders}</span>
          <span className={MONO}>{pad(FOUNDERS.length)} · 2020</span>
        </div>
        <PeopleGrid people={FOUNDERS} />
      </Section>

      <Section secStyle="bg-bg" contStyle="pt-[104px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className={`block ${EYEBROW}`}>{t.team.cycleEyebrow}</span>
            <h2 className="mt-3.5 text-[clamp(30px,3.6vw,42px)] font-semibold leading-[1.1] tracking-[-0.05em] text-[var(--head-text)]">
              {t.team.cycleTitle}
            </h2>
          </div>
          <div className="flex gap-[2px] rounded-[10px] bg-[#1a1a1a] p-[3px]">
            {CYCLE_IDS.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setCycle(id)}
                aria-pressed={id === cycle}
                className={`rounded-md px-3.5 py-[7px] font-mono text-[11px] tracking-[0.06em] transition-colors ${
                  id === cycle
                    ? "bg-[#262626] text-[var(--head-text)]"
                    : "text-neutral hover:text-[var(--head-text)]"
                }`}
              >
                {id}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-[46px]">
          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--head-muted)]">
            {t.team.presidence}
          </span>
          <PeopleGrid people={current.presidence} />
        </div>

        <div className="mt-[58px]">
          <div className="flex items-baseline gap-3.5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--head-muted)]">
              {t.team.directors}
            </span>
            <span className={MONO}>{pad(current.directors.length)}</span>
          </div>
          <PeopleGrid people={current.directors} />
        </div>
      </Section>
    </main>
  );
}
