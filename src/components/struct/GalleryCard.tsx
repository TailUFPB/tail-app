"use client";

import React from "react";
import Image from "next/image";

export interface GalleryMoment {
  id: string;
  date: string;
  /** Null until a real photo is uploaded for this slot. */
  imageUrl: string | null;
}

interface GalleryCardProps {
  moment: GalleryMoment;
  comingSoonLabel: string;
  photoAltLabel: string;
}

const GalleryCard: React.FC<GalleryCardProps> = ({
  moment,
  comingSoonLabel,
  photoAltLabel,
}) => {
  const hasPhoto = Boolean(moment.imageUrl);

  return (
    <div
      draggable={false}
      className="group relative flex h-[260px] w-[200px] shrink-0 select-none items-center justify-center overflow-hidden rounded-2xl border border-[#2a2c2e] bg-[#161718] transition-all duration-300 ease-out hover:z-10 hover:scale-105 hover:border-[#20c5fe]/50 hover:shadow-[0_0_30px_rgba(32,197,254,0.12)]"
    >
      {hasPhoto ? (
        <Image
          src={moment.imageUrl!}
          alt={`${photoAltLabel} ${moment.date}`}
          fill
          sizes="200px"
          draggable={false}
          className="pointer-events-none object-cover object-center"
        />
      ) : (
        // No photo uploaded yet: the emoji is the only stand-in for the
        // missing image — everything else (frame, date bar, hover) matches
        // the real-photo layout exactly, so swapping in a photo later
        // changes nothing but this one element.
        <span
          role="img"
          aria-label={comingSoonLabel}
          className="select-none text-5xl grayscale opacity-60 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100"
        >
          📷
        </span>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent pb-2 pt-6 text-center text-[11px] font-medium tracking-wide text-white transition-colors duration-300 group-hover:text-[#20c5fe]">
        {moment.date}
      </div>
    </div>
  );
};

export default GalleryCard;
