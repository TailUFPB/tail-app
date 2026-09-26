"use client";

import { Github, Instagram } from "lucide-react";
import type { SelectionCycle } from "@/lib/selection";
import { useT } from "@/providers/LanguageProvider";

/** A folder per round; its links peek out as papers and rise on hover or focus. */
export default function CycleFolder({ cycle }: { cycle: SelectionCycle }) {
  const t = useT().selection;
  const files = [
    cycle.instagram_url && {
      href: cycle.instagram_url,
      label: t.instagram,
      icon: <Instagram size={15} aria-hidden="true" />,
    },
    cycle.notebook_url && {
      href: cycle.notebook_url,
      label: t.notebook,
      icon: <Github size={15} aria-hidden="true" />,
    },
  ].filter(Boolean) as { href: string; label: string; icon: React.ReactNode }[];

  return (
    <div className="group relative mx-auto h-[172px] w-[260px] shrink-0 [perspective:900px]">
      {/* back */}
      <div className="absolute left-0 top-0 h-7 w-[104px] rounded-t-[14px] bg-[#1b86f2]" />
      <div className="absolute inset-x-0 bottom-0 top-5 rounded-[16px] rounded-tl-none bg-[#1b86f2]" />

      {files.map((file, i) => (
        <a
          key={file.href}
          href={file.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${file.label}, ${t.files.replace("{label}", cycle.label)}`}
          className={`absolute flex h-[110px] w-[112px] items-start gap-1.5 rounded-[10px] bg-[#f4f7fa] px-3.5 py-3 text-[13px] font-medium text-[#0d2433] shadow-[0_2px_8px_rgba(0,0,0,0.25)] outline-none transition-transform duration-300 motion-reduce:transition-none ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-[#1b6fe0] focus-visible:ring-2 focus-visible:ring-primary group-hover:-translate-y-9 group-focus-within:-translate-y-9 ${
            i === 0
              ? "left-4 top-2 -rotate-[3deg]"
              : "left-[136px] top-4 rotate-[3deg] delay-[40ms]"
          }`}
        >
          {file.icon}
          {file.label}
        </a>
      ))}

      {/* front */}
      <div className="absolute inset-x-0 bottom-0 h-[104px] origin-bottom rounded-[16px] bg-gradient-to-b from-[#20c5fe] to-[#2159f0] p-4 shadow-[0_18px_30px_-12px_rgba(33,89,240,0.55)] transition-transform duration-300 motion-reduce:transition-none ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:[transform:rotateX(-14deg)] group-focus-within:[transform:rotateX(-14deg)]">
        <p className="text-[15px] font-semibold text-white">
          {t.files.replace("{label}", cycle.label)}
        </p>
        {files.length === 0 && (
          <p className="mt-1 text-[12px] text-white/75">{t.noFiles}</p>
        )}
      </div>
    </div>
  );
}
