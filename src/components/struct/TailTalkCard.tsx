"use client";

import { Badge } from "@/components/ui/badge";
import { cardVariants } from "@/components/ui/card";
import React from "react";
import Image from "next/image";
import { ArrowUpRight, Calendar } from "lucide-react";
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
      className={cardVariants({
        variant: "interactive",
        className:
          "group flex w-full max-w-sm shrink-0 select-none flex-col justify-between p-6",
      })}
    >
      <div>
        {/* Top category/company badge */}
        <div className="flex items-center justify-between gap-3">
          <Badge>{talk.edition[lang]}</Badge>
        </div>

        {/* Reserve speaker space while allowing long content to grow */}
        <div className="mt-5 flex min-h-40 flex-col justify-center">
          {speakerCount === 1 ? (
            <div className="flex items-center gap-4 rounded-md bg-muted p-3">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-border bg-background transition-transform duration-slow group-hover:scale-105 group-hover:border-primary">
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
                <p className="type-h6">{talk.speakers[0].name}</p>
                <p className="mt-1 type-caption">
                  {talk.speakers[0].role[lang]}
                </p>
                <p className="mt-1 line-clamp-2 type-helper">
                  {talk.speakers[0].credentials[lang]}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {talk.speakers.map((speaker) => (
                <div
                  key={speaker.name}
                  className={`flex items-center gap-3 rounded-md bg-muted ${
                    speakerCount >= 3 ? "px-2 py-1" : "px-3 py-2"
                  }`}
                >
                  <div
                    className={`relative shrink-0 overflow-hidden rounded-full border border-border bg-background ${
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
                    <p className="truncate type-label">{speaker.name}</p>
                    <p className="truncate type-helper">{speaker.role[lang]}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Talk Title with comfortable bottom breathing room */}
        <div className="mt-5 pb-4">
          <h3 className="type-h5">{talk.title[lang]}</h3>
        </div>
      </div>

      {/* Footer metadata & CTA */}
      <div className="border-t pt-4">
        <div className="flex items-center gap-2 type-helper">
          <span className="inline-flex items-center gap-2">
            <Calendar size={13} className="text-primary" />
            {talk.date}
          </span>
        </div>

        <div className="mt-3 inline-flex items-center gap-2 type-label transition-colors group-hover:text-primary">
          <span>{viewOnInstagramLabel}</span>
          <ArrowUpRight
            size={14}
            className="transition-transform duration-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </div>
      </div>
    </a>
  );
};

export default TailTalkCard;
