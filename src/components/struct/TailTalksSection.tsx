"use client";

import { Button } from "@/components/ui/button";
import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Section from "@/components/comp/Section";
import TailTalkCard, {
  type TailTalkEdition,
} from "@/components/struct/TailTalkCard";
import TAIL_TALKS_DATA from "@/data/tail-talks.json";
import { useLanguage } from "@/providers/LanguageProvider";

const TAIL_TALKS = TAIL_TALKS_DATA as TailTalkEdition[];

export default function TailTalksSection() {
  const { lang, t } = useLanguage();
  const trackRef = useRef<HTMLDivElement | null>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [more, setMore] = useState({ start: false, end: true });
  const isPointerDownRef = useRef(false);
  const hasDraggedRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);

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

  const updateFade = () => {
    const track = trackRef.current;
    if (!track) return;
    const start = track.scrollLeft > 1;
    const end = track.scrollLeft + track.clientWidth < track.scrollWidth - 1;
    setMore((prev) =>
      prev.start === start && prev.end === end ? prev : { start, end },
    );
  };

  const scrollByStep = (direction: "prev" | "next") => {
    const track = trackRef.current;
    if (!track) return;

    const [first, second] = track.children;
    if (!first || !second) return;
    const step =
      second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    track.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <Section contStyle="pb-16 pt-12 lg:pb-24 lg:pt-16">
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span className="type-eyebrow text-primary">
            {t.tailTalks.eyebrow}
          </span>

          <h2 className="mt-3 type-h2">
            TAIL <span className="text-primary">Talks</span>.
          </h2>

          <p className="mt-3 type-muted">{t.tailTalks.subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            onClick={() => scrollByStep("prev")}
            aria-label={t.tailTalks.previous}
            variant="outline"
            size="icon"
          >
            <ChevronLeft size={18} />
          </Button>

          <Button
            type="button"
            onClick={() => scrollByStep("next")}
            aria-label={t.tailTalks.next}
            variant="outline"
            size="icon"
          >
            <ChevronRight size={18} />
          </Button>
        </div>
      </div>

      {/* Draggable Horizontal Carousel */}
      <div className="relative mt-8">
        <div
          ref={trackRef}
          onScroll={updateFade}
          data-more-start={more.start}
          data-more-end={more.end}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          onClickCapture={handleClickCapture}
          className={`scroll-fade flex gap-6 overflow-x-auto p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {TAIL_TALKS.map((talk) => (
            <TailTalkCard
              key={talk.id}
              talk={talk}
              lang={lang}
              viewOnInstagramLabel={t.tailTalks.viewOnInstagram}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
