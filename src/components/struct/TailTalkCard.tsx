"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Calendar, Instagram, MapPin } from "lucide-react";
import type { Language } from "@/common/i18n/dictionaries";

export interface TailTalkSpeaker {
  name: string;
  role: Record<Language, string>;
  credentials: Record<Language, string>;
  picture: string;
}

export interface TailTalkEdition {
  id: string;
  edition: Record<Language, string>;
  title: Record<Language, string>;
  date: string;
  location: string;
  instagramUrl: string;
  speakers: TailTalkSpeaker[];
}

interface TailTalkCardProps {
  talk: TailTalkEdition;
  lang: Language;
  viewOnInstagramLabel: string;
}

const TailTalkCard: React.FC<TailTalkCardProps> = ({
  talk,
  lang,
  viewOnInstagramLabel,
}) => {
  const speakerCount = talk.speakers.length;

  return (
    <a
      href={talk.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      draggable={false}
      className="group relative flex h-[395px] w-[330px] shrink-0 select-none flex-col justify-between overflow-hidden rounded-2xl border border-[#2a2c2e] bg-[#161718] p-6 transition-colors duration-300 hover:border-[#20c5fe]/50 hover:shadow-[0_0_30px_rgba(32,197,254,0.10)] sm:w-[365px]"
    >
      <div>
        {/* Top category/company badge + Instagram icon (matching neutral tone before hover) */}
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2a2c2e] bg-[#1c1e1f] px-3 py-1 text-[11px] font-medium tracking-wide text-[var(--head-muted)] transition-colors duration-300 group-hover:border-[#20c5fe]/40 group-hover:text-[#20c5fe]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--head-muted)] transition-colors duration-300 group-hover:bg-[#20c5fe]" />
            {talk.edition[lang]}
          </span>

          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#2a2c2e] bg-[#1c1e1f] text-[var(--head-muted)] transition-colors duration-300 group-hover:border-[#20c5fe]/40 group-hover:text-[#20c5fe]">
            <Instagram size={15} />
          </span>
        </div>

        {/* Fixed-height speakers area (152px) so all cards align identically */}
        <div className="mt-5 flex h-[152px] flex-col justify-center">
          {speakerCount === 1 ? (
            <div className="flex items-center gap-4 rounded-xl border border-[#232527] bg-[#1b1c1e]/65 p-3.5 transition-colors group-hover:border-[#20c5fe]/25">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#20c5fe]/40 bg-[#1c1e1f] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#20c5fe]">
                <Image
                  src={talk.speakers[0].picture}
                  alt={talk.speakers[0].name}
                  fill
                  sizes="64px"
                  draggable={false}
                  className="pointer-events-none object-cover object-center"
                />
              </div>

              <div className="min-w-0">
                <h4 className="truncate text-[16px] font-bold tracking-[-0.02em] text-[var(--head-text)]">
                  {talk.speakers[0].name}
                </h4>
                <p className="mt-0.5 truncate text-xs font-medium text-[var(--head-text)]">
                  {talk.speakers[0].role[lang]}
                </p>
                <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[var(--head-muted)]">
                  {talk.speakers[0].credentials[lang]}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-1.5">
              {talk.speakers.map((speaker) => (
                <div
                  key={speaker.name}
                  className={`flex items-center gap-3 rounded-xl border border-[#232527] bg-[#1b1c1e]/65 transition-colors group-hover:border-[#20c5fe]/25 ${
                    speakerCount >= 3 ? "px-2.5 py-1.5" : "px-3 py-2"
                  }`}
                >
                  <div
                    className={`relative shrink-0 overflow-hidden rounded-full border border-[#20c5fe]/40 bg-[#1c1e1f] ${
                      speakerCount >= 3 ? "h-8 w-8" : "h-10 w-10"
                    }`}
                  >
                    <Image
                      src={speaker.picture}
                      alt={speaker.name}
                      fill
                      sizes="40px"
                      draggable={false}
                      className="pointer-events-none object-cover object-center"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-bold text-[var(--head-text)]">
                      {speaker.name}
                    </p>
                    <p className="truncate text-[11px] text-[var(--head-muted)]">
                      {speaker.role[lang]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Talk Title with comfortable bottom breathing room */}
        <div className="mt-5 pb-4">
          <h5 className="line-clamp-2 text-[15px] font-semibold leading-snug text-[var(--head-text)]">
            {talk.title[lang]}
          </h5>
        </div>
      </div>

      {/* Footer metadata & CTA */}
      <div className="border-t border-[#26282a] pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[var(--head-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={13} className="text-[#20c5fe]" />
            {talk.date}
          </span>
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin size={13} className="shrink-0 text-[#20c5fe]" />
            <span className="truncate">{talk.location}</span>
          </span>
        </div>

        <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--head-text)] transition-colors group-hover:text-[#20c5fe]">
          <span>{viewOnInstagramLabel}</span>
          <ArrowUpRight
            size={14}
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </div>
      </div>
    </a>
  );
};

export default TailTalkCard;
