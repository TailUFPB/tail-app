"use client";

import { useEffect } from "react";
import { Check } from "lucide-react";
import Section from "@/components/comp/Section";
import ApplyPanel from "@/components/selection/ApplyPanel";
import CycleFolder from "@/components/selection/CycleFolder";
import Faq from "@/components/selection/Faq";
import { useNow } from "@/components/selection/useNow";
import {
  currentCycle,
  phaseRanges,
  phaseState,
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
  const now = useNow(serverNow);
  // The server metadata is English; keep the tab title in the chosen language.
  useEffect(() => {
    document.title = `${t.title} - TAIL`;
  }, [t.title]);
  const current = currentCycle(cycles);
  const ranges = phaseRanges(current);
  const states = ranges.map((range) => range && phaseState(range, now));
  const scheduled = ranges.some(Boolean);

  const locale = lang === "pt" ? "pt-BR" : "en-US";
  const format = (iso: string, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, {
      ...options,
      timeZone: SELECTION_TIME_ZONE,
    }).format(new Date(iso));
  const formatDate = (iso: string) =>
    format(iso, { dateStyle: "long", timeStyle: "short" });
  const formatRange = (start: string, end: string) =>
    `${format(start, { month: "short", day: "numeric" })} – ${format(end, {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    })}`;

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
        {scheduled && current && (
          <p className="mt-3 text-[15px] text-neutral-400">
            {t.scheduleFor.replace("{label}", current.label)}
          </p>
        )}
        <ol className="relative mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {t.phases.map((phase, i) => {
            const range = ranges[i];
            const state = states[i];
            return (
              <li
                key={phase.name}
                className="relative"
                aria-current={state === "active" ? "step" : undefined}
              >
                {i < t.phases.length - 1 && (
                  // Connector to the next phase; lit once that phase has started.
                  <span
                    aria-hidden="true"
                    className={`absolute left-8 top-4 hidden h-px w-full lg:block ${
                      states[i + 1] && states[i + 1] !== "upcoming"
                        ? "bg-primary"
                        : "bg-white/10"
                    }`}
                  />
                )}
                <span
                  className={`relative flex h-8 w-8 items-center justify-center rounded-full border text-sm font-semibold tabular-nums ${
                    state === "active"
                      ? "border-primary bg-primary text-[#06202b] shadow-glow"
                      : state === "done"
                        ? "border-[#20c5fe]/40 bg-[#0f2a33] text-primary"
                        : "border-[#20c5fe]/50 bg-bg text-primary"
                  }`}
                >
                  {state === "done" ? (
                    <Check size={15} aria-label={t.phaseDone} />
                  ) : (
                    i + 1
                  )}
                </span>
                {range && (
                  <p className="mt-4 flex items-center gap-2 text-[13px] tabular-nums text-white/80">
                    {formatRange(range.starts_at, range.ends_at)}
                  </p>
                )}
                <h3
                  className={`${range ? "mt-2" : "mt-5"} text-lg font-semibold ${
                    state === "done" ? "text-white/60" : "text-white"
                  }`}
                >
                  {phase.name}
                </h3>
                <p className="mt-1 text-[13px] font-medium text-[#20c5fe]/90">
                  {phase.focus}
                </p>
                <p className="mt-3 max-w-[40ch] text-[15px] leading-relaxed text-neutral-400">
                  {phase.text}
                </p>
              </li>
            );
          })}
        </ol>
        {current?.results_at && (
          <p className="mt-10 border-t border-white/10 pt-6 text-[15px] text-white/85">
            {t.resultsOn.replace("{date}", formatDate(current.results_at))}
          </p>
        )}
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

      <Section secStyle="border-t border-[#232323]" contStyle="py-16 lg:py-24">
        <Faq />
      </Section>
    </main>
  );
}
