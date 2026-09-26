"use client";

import Section from "@/components/comp/Section";
import ApplyPanel from "@/components/selection/ApplyPanel";
import CycleFolder from "@/components/selection/CycleFolder";
import {
  currentCycle,
  SELECTION_TIME_ZONE,
  type SelectionCycle,
} from "@/lib/selection";
import { useLanguage } from "@/providers/LanguageProvider";

export default function SelectionContent({
  cycles,
  serverNow,
}: {
  cycles: SelectionCycle[];
  serverNow: number;
}) {
  const { lang, t: dictionary } = useLanguage();
  const t = dictionary.selection;

  const formatDate = (iso: string) =>
    new Intl.DateTimeFormat(lang === "pt" ? "pt-BR" : "en-US", {
      dateStyle: "long",
      timeStyle: "short",
      timeZone: SELECTION_TIME_ZONE,
    }).format(new Date(iso));

  return (
    <main className="w-full">
      <Section
        secStyle="bg-fg"
        contStyle="flex flex-col gap-10 py-16 lg:flex-row lg:items-end lg:justify-between lg:py-24"
      >
        <div className="max-w-[560px]">
          <h1 className="text-4xl font-bold tracking-[-0.02em] text-white lg:text-[56px] lg:leading-[1.05]">
            {t.title}
            <span className="text-primary">.</span>
          </h1>
          <p className="mt-5 max-w-[48ch] text-[17px] leading-relaxed text-neutral-400">
            {t.description}
          </p>
        </div>
        <ApplyPanel
          cycle={currentCycle(cycles)}
          serverNow={serverNow}
          formatDate={formatDate}
        />
      </Section>

      <Section contStyle="py-16 lg:py-24">
        <h2 className="text-2xl font-bold text-white lg:text-3xl">
          {t.phasesTitle}
        </h2>
        <ol className="relative mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <span
            aria-hidden="true"
            className="absolute left-4 right-4 top-4 hidden h-px bg-gradient-to-r from-primary/60 via-primary/25 to-primary/5 lg:block"
          />
          {t.phases.map((phase, i) => (
            <li key={phase.name} className="relative">
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-primary/50 bg-bg text-sm font-semibold tabular-nums text-primary">
                {i + 1}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-white">
                {phase.name}
              </h3>
              <p className="mt-1 text-[13px] font-medium text-primary/90">
                {phase.focus}
              </p>
              <p className="mt-3 max-w-[40ch] text-[15px] leading-relaxed text-neutral-400">
                {phase.text}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {cycles.length > 0 && (
        <Section
          secStyle="border-t border-[#232323]"
          contStyle="py-16 lg:py-24"
        >
          <div className="max-w-[560px]">
            <h2 className="text-2xl font-bold text-white lg:text-3xl">
              {t.archiveTitle}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-neutral-400">
              {t.archiveDescription}
            </p>
          </div>
          <ul className="mt-14 grid gap-x-6 gap-y-14 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {[...cycles].reverse().map((cycle) => (
              <li key={cycle.label}>
                <CycleFolder cycle={cycle} />
              </li>
            ))}
          </ul>
        </Section>
      )}
    </main>
  );
}
