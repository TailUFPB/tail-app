"use client";

import React from "react";
import Image from "next/image";
import { ImageIcon } from "lucide-react";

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
      className={`group relative flex h-[260px] w-[200px] shrink-0 select-none flex-col items-center justify-center overflow-hidden rounded-2xl transition-all duration-300 ease-out hover:z-10 hover:scale-105 hover:shadow-[0_0_30px_rgba(32,197,254,0.12)] ${
        hasPhoto
          ? "border border-[#2a2c2e] bg-[#161718] hover:border-[#20c5fe]/50"
          : "border border-dashed border-[#2a2c2e] bg-[#161718]/60 hover:border-[#20c5fe]/50"
      }`}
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
        <>
          <ImageIcon
            size={26}
            strokeWidth={1.5}
            className="text-[var(--head-muted)] transition-colors duration-300 group-hover:text-[#20c5fe]"
          />
          <span className="mt-2 px-4 text-center text-[11px] leading-snug text-[var(--head-muted)]">
            {comingSoonLabel}
          </span>
        </>
      )}

      <div
        className={`absolute inset-x-0 bottom-0 py-2 text-center text-[11px] font-medium tracking-wide transition-colors duration-300 ${
          hasPhoto
            ? "bg-gradient-to-t from-black/80 to-transparent pt-6 text-white group-hover:text-[#20c5fe]"
            : "border-t border-[#2a2c2e]/70 bg-[#121212]/40 text-[var(--head-muted)] group-hover:text-[#20c5fe]"
        }`}
      >
        {moment.date}
      </div>
    </div>
  );
};

export default GalleryCard;
