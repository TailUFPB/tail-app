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
        secStyle="bg-surface"
        contStyle="flex flex-col gap-10 section-space lg:flex-row lg:items-end lg:justify-between"
      >
        <div className="max-w-xl">
          <h1 className="type-h1">
            {t.title}
            <span className="text-primary">.</span>
          </h1>
          <p className="mt-3 max-w-prose type-large text-muted-foreground">
            {t.description}
          </p>
        </div>
        <ApplyPanel
          cycle={currentCycle(cycles)}
          serverNow={serverNow}
          formatDate={formatDate}
        />
      </Section>

      <Section contStyle="section-space">
        <h2 className="type-h2">{t.phasesTitle}</h2>
        {scheduled && current && (
          <p className="mt-3 type-muted">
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
                        : "bg-border"
                    }`}
                  />
                )}
                <span
                  className={`relative flex h-8 w-8 items-center justify-center rounded-full border type-label tabular-nums ${
                    state === "active"
                      ? "border-primary bg-primary text-primary-foreground"
                      : state === "done"
                        ? "border-primary/50 bg-primary/10 text-primary"
                        : "border-primary/50 bg-background text-primary"
                  }`}
                >
                  {state === "done" ? (
                    <Check size={15} aria-label={t.phaseDone} />
                  ) : (
                    i + 1
                  )}
                </span>
                {range && (
                  <p className="mt-4 flex items-center gap-2 type-subtext tabular-nums">
                    {formatRange(range.starts_at, range.ends_at)}
                  </p>
                )}
                <h3
                  className={`${range ? "mt-2" : "mt-5"} type-h5 ${
                    state === "done"
                      ? "text-muted-foreground"
                      : "text-foreground"
                  }`}
                >
                  {phase.name}
                </h3>
                <p className="mt-1 type-label text-primary">{phase.focus}</p>
                <p className="mt-3 max-w-[40ch] type-muted">{phase.text}</p>
              </li>
            );
          })}
        </ol>
        {current?.results_at && (
          <p className="mt-10 border-t pt-6 type-body">
            {t.resultsOn.replace("{date}", formatDate(current.results_at))}
          </p>
        )}
      </Section>

      {cycles.length > 0 && (
        <Section secStyle="border-t" contStyle="section-space">
          <div className="max-w-xl">
            <h2 className="type-h2">{t.archiveTitle}</h2>
            <p className="mt-3 type-muted">{t.archiveDescription}</p>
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

      <Section secStyle="border-t" contStyle="section-space">
        <Faq />
      </Section>
    </main>
  );
}
