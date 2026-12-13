"use client";

import { Github } from "lucide-react";
import type { SelectionCycle } from "@/lib/selection";
import { useT } from "@/providers/LanguageProvider";

const EASE =
  "transition-transform duration-slow ease-out motion-reduce:transition-none";

/** A folder per rotation; the whole folder opens its phase 2 notebook. */
export default function CycleFolder({ cycle }: { cycle: SelectionCycle }) {
  const t = useT().selection;
  const title = t.files.replace("{label}", cycle.label);

  const folder = (
    <>
      {/* back */}
      <span className="absolute left-0 top-0 h-7 w-[104px] rounded-t-lg folder-back" />
      <span className="absolute inset-x-0 bottom-0 top-5 rounded-xl rounded-tl-none folder-back" />

      {cycle.notebook_url && (
        <span
          className={`absolute left-6 top-3 flex h-[110px] w-[150px] -rotate-[3deg] items-start gap-2 rounded-md folder-paper px-3 py-3 type-label shadow-popover ${EASE} group-hover:-translate-y-8 group-focus-visible:-translate-y-8`}
        >
          <Github size={15} aria-hidden="true" />
          {t.notebook}
        </span>
      )}

      {/* front */}
      <span
        className={`absolute inset-x-0 bottom-0 block h-[104px] origin-bottom rounded-xl folder-front p-4 ${EASE} group-hover:[transform:rotateX(-14deg)] group-focus-visible:[transform:rotateX(-14deg)]`}
      >
        <span className="block type-h6 text-foreground">{title}</span>
        {!cycle.notebook_url && (
          <span className="mt-1 block type-caption text-foreground">
            {t.noFiles}
          </span>
        )}
      </span>
    </>
  );

  const frame =
    "group relative mx-auto block h-[172px] w-full max-w-[260px] shrink-0 rounded-xl [perspective:900px]";

  return cycle.notebook_url ? (
    <a
      href={cycle.notebook_url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${title}: ${t.notebook}`}
      className={frame}
    >
      {folder}
    </a>
  ) : (
    <div className={frame}>{folder}</div>
  );
}
