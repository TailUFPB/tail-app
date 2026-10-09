"use client";

import React, { useEffect, useRef, useState } from "react";
import Section from "@/components/comp/Section";
import GalleryCard, {
  type GalleryMoment,
} from "@/components/struct/GalleryCard";
import GALLERY_DATA from "@/data/gallery.json";
import { useLanguage } from "@/providers/LanguageProvider";

const GALLERY = GALLERY_DATA as GalleryMoment[];
// Slow, continuous drift so the feed reads as "alive" without being
// distracting or hard to look at while it moves.
const SCROLL_SPEED_PX_PER_SEC = 32;

export default function GallerySection() {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  const [isHovering, setIsHovering] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const isPointerDownRef = useRef(false);
  const hasDraggedRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);

  // Auto-scroll loop. The track renders every moment twice back-to-back so
  // wrapping past the first copy can jump back by exactly half the track's
  // width with no visible jump — the classic seamless-marquee trick, which
  // is what makes the "loop infinito" feel continuous instead of resetting.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const step = (time: number) => {
      if (lastTimeRef.current === null) lastTimeRef.current = time;
      const delta = time - lastTimeRef.current;
      lastTimeRef.current = time;

      if (!isHovering && !isPointerDownRef.current) {
        const halfWidth = track.scrollWidth / 2;
        let next = track.scrollLeft + (SCROLL_SPEED_PX_PER_SEC * delta) / 1000;
        if (halfWidth > 0 && next >= halfWidth) next -= halfWidth;
        track.scrollLeft = next;
      }
      frameRef.current = requestAnimationFrame(step);
    };

    frameRef.current = requestAnimationFrame(step);
    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      lastTimeRef.current = null;
    };
  }, [isHovering]);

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
    if (Math.abs(deltaX) > 6) hasDraggedRef.current = true;
    trackRef.current.scrollLeft = startScrollLeftRef.current - deltaX;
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

  return (
    <Section secStyle="head-scope bg-bg" contStyle="px-8 py-16">
      <div className="max-w-2xl">
        <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--head-cyan)]">
          {t.gallery.eyebrow}
        </span>

        <h2 className="mt-3 text-[clamp(28px,3.4vw,40px)] font-semibold leading-[1.1] tracking-[-0.04em] text-[var(--head-text)]">
          {t.gallery.title}
        </h2>
      </div>

      <div className="relative -mx-8 mt-9 sm:-mx-12">
        {/* Subtle edge fades to indicate horizontal overflow */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-8 bg-gradient-to-r from-[#121212] to-transparent sm:w-12" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-8 bg-gradient-to-l from-[#121212] to-transparent sm:w-12" />

        <div
          ref={trackRef}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => {
            setIsHovering(false);
            stopDragging();
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onClickCapture={handleClickCapture}
          className={`overflow-x-auto px-8 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-12 ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {/* w-max: sized to its own content (not the viewport), so the
              connecting line below spans exactly the scrollable width and
              scrolls together with the cards instead of staying pinned. */}
          <div className="relative flex w-max items-center gap-5">
            {/* Connecting line, same gradient/cap as the people graph's edges.
                Drawn before the cards so it sits behind them, visible only
                in the gaps — reads as one thread running through the feed. */}
            <svg
              aria-hidden="true"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-0 top-1/2 h-[2px] w-full -translate-y-1/2"
            >
              <defs>
                <linearGradient id="gallery-edge" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#00E3FF" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#0284C7" stopOpacity="0.85" />
                </linearGradient>
              </defs>
              <line
                x1="0"
                y1="1"
                x2="100%"
                y2="1"
                stroke="url(#gallery-edge)"
                strokeWidth={2}
                strokeLinecap="round"
              />
            </svg>

            {[...GALLERY, ...GALLERY].map((moment, index) => (
              <GalleryCard
                key={`${moment.id}-${index}`}
                moment={moment}
                comingSoonLabel={t.gallery.comingSoon}
                photoAltLabel={t.gallery.photoAlt}
              />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
