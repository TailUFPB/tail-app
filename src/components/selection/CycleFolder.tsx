"use client";

import { Github } from "lucide-react";
import type { SelectionCycle } from "@/lib/selection";
import { useT } from "@/providers/LanguageProvider";

const EASE =
  "transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";

/** A folder per rotation; the whole folder opens its phase 2 notebook. */
export default function CycleFolder({ cycle }: { cycle: SelectionCycle }) {
  const t = useT().selection;
  const title = t.files.replace("{label}", cycle.label);

  const folder = (
    <>
      {/* back */}
      <span className="absolute left-0 top-0 h-7 w-[104px] rounded-t-[14px] bg-[#1b86f2]" />
      <span className="absolute inset-x-0 bottom-0 top-5 rounded-[16px] rounded-tl-none bg-[#1b86f2]" />

      {cycle.notebook_url && (
        <span
          className={`absolute left-6 top-3 flex h-[110px] w-[150px] -rotate-[3deg] items-start gap-1.5 rounded-[10px] bg-[#f4f7fa] px-3.5 py-3 text-[13px] font-medium text-[#0d2433] shadow-[0_2px_8px_rgba(0,0,0,0.25)] ${EASE} group-hover:-translate-y-8 group-focus-visible:-translate-y-8`}
        >
          <Github size={15} aria-hidden="true" />
          {t.notebook}
        </span>
      )}

      {/* front */}
      <span
        className={`absolute inset-x-0 bottom-0 block h-[104px] origin-bottom rounded-[16px] bg-gradient-to-b from-[#20c5fe] to-[#2159f0] p-4 shadow-[0_18px_30px_-12px_rgba(33,89,240,0.55)] ${EASE} group-hover:[transform:rotateX(-14deg)] group-focus-visible:[transform:rotateX(-14deg)]`}
      >
        <span className="block text-[15px] font-semibold text-white">
          {title}
        </span>
        {!cycle.notebook_url && (
          <span className="mt-1 block text-[12px] text-white/75">
            {t.noFiles}
          </span>
        )}
      </span>
    </>
  );

  const frame =
    "group relative mx-auto block h-[172px] w-[260px] shrink-0 rounded-[16px] [perspective:900px]";

  return cycle.notebook_url ? (
    <a
      href={cycle.notebook_url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${title}: ${t.notebook}`}
      className={`${frame} outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-bg`}
    >
      {folder}
    </a>
  ) : (
    <div className={frame}>{folder}</div>
  );
}
