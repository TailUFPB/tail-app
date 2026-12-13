"use client";

import { Button } from "@/components/ui/button";
import { Lock } from "lucide-react";
import {
  rotationEnd,
  selectionStatus,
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

  return (
    <div className="w-full max-w-sm border-l border-primary/50 pl-6">
      <p className="flex items-start gap-2 type-h6">
        <span
          aria-hidden="true"
          className={`mt-2 h-2 w-2 shrink-0 rounded-full ${
            status === "open"
              ? "bg-success motion-safe:animate-pulse"
              : status === "upcoming"
                ? "bg-warning"
                : "bg-muted-foreground"
          }`}
        />
        <span role="status">{statusLine}</span>
      </p>
      {(status === "closed" || !dated) && (
        <p className="mt-1 pl-4 type-subtext">
          {underway
            ? t.status.underway.replace("{label}", dated!.label)
            : t.status.nextRound}
        </p>
      )}

      {showSchedule && dated && (
        <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 type-small tabular-nums">
          <dt className="text-muted-foreground">{t.opens}</dt>
          <dd className="text-foreground">{formatDate(dated.opens_at!)}</dd>
          <dt className="text-muted-foreground">{t.closes}</dt>
          <dd className="text-foreground">{formatDate(dated.closes_at!)}</dd>
          {dated.results_at && (
            <>
              <dt className="text-muted-foreground">{t.results}</dt>
              <dd className="text-foreground">
                {formatDate(dated.results_at)}
              </dd>
            </>
          )}
        </dl>
      )}

      {canApply ? (
        <Button asChild className="mt-6">
          <a href={cycle!.apply_url!} target="_blank" rel="noopener noreferrer">
            {t.apply}
          </a>
        </Button>
      ) : (
        <Button
          type="button"
          disabled
          variant="outline"
          className="mt-6 max-w-full"
        >
          <Lock size={14} aria-hidden="true" />
          {status === "upcoming" && dated
            ? t.applyOpensOn.replace("{date}", formatDate(dated.opens_at!))
            : t.applyClosed}
        </Button>
      )}
    </div>
  );
}
