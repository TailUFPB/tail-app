"use client";

import { CalendarPlus, Download, Lock } from "lucide-react";
import {
  googleCalendarUrl,
  icsFile,
  phaseRanges,
  rotationEnd,
  selectionStatus,
  type CalendarEvent,
  type SelectionCycle,
} from "@/lib/selection";
import { useT } from "@/providers/LanguageProvider";
import { useNow } from "./useNow";

export default function ApplyPanel({
  cycle,
  serverNow,
  formatDate,
}: {
  cycle: SelectionCycle | undefined;
  serverNow: number;
  formatDate: (iso: string) => string;
}) {
  const t = useT().selection;
  const now = useNow(serverNow);

  const status = selectionStatus(cycle, now);
  const dated = cycle?.opens_at && cycle.closes_at ? cycle : undefined;
  const canApply = status === "open" && Boolean(cycle?.apply_url);
  // Applications can be closed while the later phases are still running.
  const underway = Boolean(
    dated && status === "closed" && now <= rotationEnd(dated),
  );
  const showSchedule = Boolean(dated && (status !== "closed" || underway));

  const statusLine = !dated
    ? t.status.unannounced
    : status === "open"
      ? t.status.open.replace("{date}", formatDate(dated.closes_at!))
      : status === "upcoming"
        ? t.status.upcoming.replace("{date}", formatDate(dated.opens_at!))
        : t.status.closed;

  const downloadIcs = () => {
    if (!dated) return;
    const events: CalendarEvent[] = phaseRanges(dated).flatMap((range, i) =>
      range ? [{ title: `TAIL: ${t.phases[i].name}`, ...range }] : [],
    );
    if (dated.results_at)
      events.push({
        title: `TAIL: ${t.results}`,
        starts_at: dated.results_at,
        ends_at: dated.results_at,
      });
    const blob = new Blob([icsFile(events, t.calendarDetails)], {
      type: "text/calendar",
    });
    const url = URL.createObjectURL(blob);
    const link = Object.assign(document.createElement("a"), {
      href: url,
      download: `tail-selection-${dated.label}.ics`,
    });
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full max-w-[380px] border-l border-[#20c5fe]/40 pl-6">
      <p className="flex items-start gap-2.5 text-[15px] font-medium text-white">
        <span
          aria-hidden="true"
          className={`mt-[7px] h-2 w-2 shrink-0 rounded-full ${
            status === "open"
              ? "bg-primary shadow-glow motion-safe:animate-pulse"
              : status === "upcoming"
                ? "bg-[#20c5fe]/60"
                : "bg-neutral"
          }`}
        />
        <span role="status">{statusLine}</span>
      </p>
      {(status === "closed" || !dated) && (
        <p className="mt-1 pl-[18px] text-sm text-neutral">
          {underway
            ? t.status.underway.replace("{label}", dated!.label)
            : t.status.nextRound}
        </p>
      )}

      {showSchedule && dated && (
        <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-sm tabular-nums">
          <dt className="text-neutral">{t.opens}</dt>
          <dd className="text-white/90">{formatDate(dated.opens_at!)}</dd>
          <dt className="text-neutral">{t.closes}</dt>
          <dd className="text-white/90">{formatDate(dated.closes_at!)}</dd>
          {dated.results_at && (
            <>
              <dt className="text-neutral">{t.results}</dt>
              <dd className="text-white/90">{formatDate(dated.results_at)}</dd>
            </>
          )}
        </dl>
      )}

      {canApply ? (
        <a
          href={cycle!.apply_url!}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-[#06202b] transition-[transform,background-color] duration-150 hover:bg-[#4fd3fe] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {t.apply}
        </a>
      ) : (
        <button
          type="button"
          disabled
          className="mt-6 inline-flex h-11 cursor-not-allowed items-center justify-center gap-2 rounded-full border border-white/10 px-6 text-sm font-medium text-neutral"
        >
          <Lock size={14} aria-hidden="true" />
          {status === "upcoming" && dated
            ? t.applyOpensOn.replace("{date}", formatDate(dated.opens_at!))
            : t.applyClosed}
        </button>
      )}

      {showSchedule && dated && (
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[13px]">
          <a
            href={googleCalendarUrl(
              t.calendarTitle,
              dated.opens_at!,
              dated.closes_at!,
              t.calendarDetails,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#a2a5a7] transition-colors hover:text-primary"
          >
            <CalendarPlus size={14} aria-hidden="true" />
            {t.addToGoogle}
          </a>
          <button
            type="button"
            onClick={downloadIcs}
            className="inline-flex items-center gap-1.5 text-[#a2a5a7] transition-colors hover:text-primary"
          >
            <Download size={14} aria-hidden="true" />
            {t.downloadIcs}
          </button>
        </div>
      )}
    </div>
  );
}
