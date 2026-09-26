export type SelectionCycle = {
  label: string;
  opens_at: string | null;
  closes_at: string | null;
  apply_url: string | null;
  instagram_url: string | null;
  notebook_url: string | null;
};

export type SelectionStatus = "open" | "upcoming" | "closed";

/** Brazil (João Pessoa) time, so deadlines read the same for every visitor. */
export const SELECTION_TIME_ZONE = "America/Fortaleza";

/** Cycles oldest first, as returned by tail-cms. Empty when the CMS is unreachable. */
export async function fetchSelectionCycles(): Promise<SelectionCycle[]> {
  const base = process.env.CMS_API_URL;
  if (!base) return [];
  try {
    const response = await fetch(`${base}/selection-cycles`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) return [];
    return ((await response.json()) as SelectionCycle[]).sort((a, b) =>
      a.label.localeCompare(b.label, undefined, { numeric: true }),
    );
  } catch {
    return [];
  }
}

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

export function icsFile(
  title: string,
  opensAt: string,
  closesAt: string,
  details: string,
) {
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//TAIL//Selection process//EN",
    "BEGIN:VEVENT",
    `UID:tail-selection-${calendarStamp(opensAt)}@tail`,
    `DTSTAMP:${calendarStamp(new Date().toISOString())}`,
    `DTSTART:${calendarStamp(opensAt)}`,
    `DTEND:${calendarStamp(closesAt)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${details.replace(/\n/g, "\\n")}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
