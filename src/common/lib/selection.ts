import cycles from "@/data/selection.json";

export type SelectionCycle = {
  label: string;
  opens_at: string | null;
  closes_at: string | null;
  apply_url: string | null;
  instagram_url: string | null;
  notebook_url: string | null;
  /** Optional dates for the phases after the application window. */
  phases?: Partial<Record<"notebook" | "group" | "interview", DateRange>>;
  /** When final results are announced. */
  results_at?: string | null;
};

export type DateRange = { starts_at: string; ends_at: string };
export type SelectionStatus = "open" | "upcoming" | "closed";
export type PhaseState = "done" | "active" | "upcoming";

/** Phase order on the page; the first phase is the application window. */
export const PHASES = [
  "application",
  "notebook",
  "group",
  "interview",
] as const;

/** Brazil (João Pessoa) time, so deadlines read the same for every visitor. */
export const SELECTION_TIME_ZONE = "America/Fortaleza";

/**
 * Every rotation, oldest first. Edit src/data/selection.json to change dates
 * or links. Dates are ISO with the -03:00 offset, e.g. "2026-10-15T23:59:00-03:00".
 */
export const selectionCycles = [...(cycles as SelectionCycle[])].sort((a, b) =>
  a.label.localeCompare(b.label, undefined, { numeric: true }),
);

/** The cycle with the latest opening date: the one the apply button refers to. */
export function currentCycle(cycles: SelectionCycle[]) {
  return cycles
    .filter((cycle) => cycle.opens_at && cycle.closes_at)
    .sort((a, b) => Date.parse(b.opens_at!) - Date.parse(a.opens_at!))[0];
}

export function selectionStatus(
  cycle: Pick<SelectionCycle, "opens_at" | "closes_at"> | undefined,
  now: number,
): SelectionStatus {
  if (!cycle?.opens_at || !cycle.closes_at) return "closed";
  if (now < Date.parse(cycle.opens_at)) return "upcoming";
  if (now <= Date.parse(cycle.closes_at)) return "open";
  return "closed";
}

/** Date range per entry of PHASES; null where the rotation has no dates for it. */
export function phaseRanges(cycle: SelectionCycle | undefined) {
  if (!cycle) return PHASES.map(() => null);
  return PHASES.map((phase): DateRange | null =>
    phase === "application"
      ? cycle.opens_at && cycle.closes_at
        ? { starts_at: cycle.opens_at, ends_at: cycle.closes_at }
        : null
      : (cycle.phases?.[phase] ?? null),
  );
}

export function phaseState(range: DateRange, now: number): PhaseState {
  if (now < Date.parse(range.starts_at)) return "upcoming";
  if (now <= Date.parse(range.ends_at)) return "active";
  return "done";
}

/** The last date in the rotation's schedule; after it the rotation is over. */
export function rotationEnd(cycle: SelectionCycle) {
  const dates = [
    cycle.closes_at,
    cycle.results_at,
    ...phaseRanges(cycle).map((range) => range?.ends_at),
  ].filter((date): date is string => Boolean(date));
  return Math.max(...dates.map(Date.parse));
}

const calendarStamp = (iso: string) =>
  new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, "");

export function googleCalendarUrl(
  title: string,
  opensAt: string,
  closesAt: string,
  details: string,
) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${calendarStamp(opensAt)}/${calendarStamp(closesAt)}`,
    details,
    ctz: SELECTION_TIME_ZONE,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

export type CalendarEvent = {
  title: string;
  starts_at: string;
  ends_at: string;
};

export function icsFile(events: CalendarEvent[], details: string) {
  const stamp = calendarStamp(new Date().toISOString());
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//TAIL//Selection process//EN",
    ...events.flatMap((event, i) => [
      "BEGIN:VEVENT",
      `UID:tail-selection-${calendarStamp(events[0].starts_at)}-${i}@tail`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${calendarStamp(event.starts_at)}`,
      `DTEND:${calendarStamp(event.ends_at)}`,
      `SUMMARY:${event.title}`,
      `DESCRIPTION:${details.replace(/\n/g, "\\n")}`,
      "END:VEVENT",
    ]),
    "END:VCALENDAR",
  ].join("\r\n");
}
