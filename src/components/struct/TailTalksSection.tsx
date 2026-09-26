"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, GripHorizontal } from "lucide-react";
import Section from "@/components/comp/Section";
import TailTalkCard, {
  type TailTalkEdition,
} from "@/components/struct/TailTalkCard";
import TAIL_TALKS_DATA from "@/data/tail-talks.json";
import { useLanguage } from "@/providers/LanguageProvider";

const TAIL_TALKS = TAIL_TALKS_DATA as TailTalkEdition[];
const LOOP_COPIES = [0, 1, 2] as const;
const CARD_STEP_PX = 389; // card width (365px) + gap (24px)

export default function TailTalksSection() {
  const { lang, t } = useLanguage();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstSetRef = useRef<HTMLDivElement | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const isPointerDownRef = useRef(false);
  const hasDraggedRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);

  const getSingleSetWidth = useCallback(() => {
    if (!firstSetRef.current) return 0;
    // Width of one full set of cards plus the 24px (gap-6) between sets
    return firstSetRef.current.offsetWidth + 24;
  }, []);

  const normalizeInfiniteScroll = useCallback(() => {
    const track = trackRef.current;
    const setWidth = getSingleSetWidth();
    if (!track || setWidth <= 0) return;

    if (track.scrollLeft <= setWidth * 0.35) {
      track.scrollLeft += setWidth;
      startScrollLeftRef.current += setWidth;
    } else if (track.scrollLeft >= setWidth * 1.65) {
      track.scrollLeft -= setWidth;
      startScrollLeftRef.current -= setWidth;
    }
  }, [getSingleSetWidth]);

  useEffect(() => {
    const track = trackRef.current;
    const setWidth = getSingleSetWidth();
    if (track && setWidth > 0) {
      // Position in the middle set so the user can drag left or right immediately
      track.scrollLeft = setWidth;
    }
  }, [getSingleSetWidth]);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || e.button !== 0) return;

    isPointerDownRef.current = true;
    hasDraggedRef.current = false;
    setIsDragging(true);
    startXRef.current = e.pageX;
    startScrollLeftRef.current = track.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isPointerDownRef.current || !trackRef.current) return;

    const deltaX = e.pageX - startXRef.current;
    if (Math.abs(deltaX) > 6) {
      hasDraggedRef.current = true;
    }

    trackRef.current.scrollLeft = startScrollLeftRef.current - deltaX;
    normalizeInfiniteScroll();
  };

  const stopDragging = () => {
    if (!isPointerDownRef.current) return;
    isPointerDownRef.current = false;
    setIsDragging(false);
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (hasDraggedRef.current) {
      e.preventDefault();
      e.stopPropagation();
      hasDraggedRef.current = false;
    }
  };

  const scrollByStep = (direction: "prev" | "next") => {
    const track = trackRef.current;
    if (!track) return;

    normalizeInfiniteScroll();
    const delta = direction === "next" ? CARD_STEP_PX : -CARD_STEP_PX;
    track.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <Section secStyle="head-scope bg-bg" contStyle="px-8 py-16">
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--head-cyan)]">
            {t.tailTalks.eyebrow}
          </span>

          <h2 className="mt-3 text-[clamp(28px,3.4vw,40px)] font-semibold leading-[1.1] tracking-[-0.04em] text-[var(--head-text)]">
            TAIL <span className="head-accent">Talks</span>.
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-[var(--head-muted)]">
            {t.tailTalks.subtitle}
          </p>
        </div>

        {/* Drag hint + Left/Right Navigation Buttons */}
        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 text-xs text-[var(--head-muted)] sm:inline-flex">
            <GripHorizontal size={14} className="text-[#20c5fe]" />
            {t.tailTalks.dragHint}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByStep("prev")}
              aria-label="Previous TAIL Talk"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2a2c2e] bg-[#161718] text-[var(--head-text)] transition-colors hover:border-[#20c5fe]/60 hover:text-[#20c5fe]"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              type="button"
              onClick={() => scrollByStep("next")}
              aria-label="Next TAIL Talk"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#2a2c2e] bg-[#161718] text-[var(--head-text)] transition-colors hover:border-[#20c5fe]/60 hover:text-[#20c5fe]"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Infinite Draggable Horizontal Carousel */}
      <div className="relative mt-9">
        {/* Subtle edge fades to indicate infinite horizontal overflow */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#121212] to-transparent sm:w-12" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#121212] to-transparent sm:w-12" />

        <div
          ref={trackRef}
          onScroll={normalizeInfiniteScroll}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          onClickCapture={handleClickCapture}
          className={`flex gap-6 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {LOOP_COPIES.map((copyIndex) => (
            <div
              key={copyIndex}
              ref={copyIndex === 0 ? firstSetRef : undefined}
              className="flex shrink-0 gap-6"
            >
              {TAIL_TALKS.map((talk) => (
                <TailTalkCard
                  key={`${copyIndex}-${talk.id}`}
                  talk={talk}
                  lang={lang}
                  viewOnInstagramLabel={t.tailTalks.viewOnInstagram}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
