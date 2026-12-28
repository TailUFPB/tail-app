"use client";

import { useEffect, useState } from "react";
import { resolveTeamPhoto } from "@/common/lib/team-photo";
import Section from "@/components/comp/Section";
import WhoCard from "@/components/struct/WhoCard";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useT } from "@/providers/LanguageProvider";

type TeamMember = {
  name: string;
  link: string;
  picture: string;
};

type CycleData = {
  [year: string]: {
    presidence: TeamMember[];
    directors?: TeamMember[];
  };
};

/** Shrinks columns until the last row has 0 or 2+ items, never a lone 1. */
function getSafeColumns(count: number, preferred = 4) {
  if (count <= preferred) return count || preferred;
  let cols = preferred;
  while (cols > 2 && count % cols === 1) cols--;
  return cols;
}

/** Container width that fits exactly `preferred` avatars per row (WhoCard width + gap-12/3rem), so flex-wrap breaks lines there and justify-center centers the remainder. */
function rowWidth(count: number, preferred: number, cardRem: number) {
  const cols = getSafeColumns(count, preferred);
  return `calc(${cols} * ${cardRem}rem + ${cols - 1} * 3rem)`;
}

type CycleTeamSectionProps = {
  cycleData: CycleData;
  availableCycles: string[];
  defaultCycle?: string;
};

export default function CycleTeamSection({
  cycleData,
  availableCycles,
  defaultCycle,
}: CycleTeamSectionProps) {
  const t = useT();
  const [selectedCycle, setSelectedCycle] = useState(
    defaultCycle || availableCycles[0],
  );

  const [visibleCycle, setVisibleCycle] = useState(selectedCycle);
  const isLoading = selectedCycle !== visibleCycle;

  useEffect(() => {
    if (!isLoading) return;

    let cancelled = false;
    const roster = cycleData[selectedCycle];
    const photos = new Set(
      [...(roster?.presidence ?? []), ...(roster?.directors ?? [])]
        .map((member) => resolveTeamPhoto(member.picture))
        .filter((src) => src?.trim()),
    );

    // Decode before showing the roster. Failed photos use the avatar fallback.
    const pendingPhotos = Array.from(photos, (src) => {
      const image = new Image();
      image.src = src;
      return image.decode();
    });

    void Promise.allSettled(pendingPhotos).then(() => {
      if (!cancelled) setVisibleCycle(selectedCycle);
    });

    return () => {
      cancelled = true;
    };
  }, [cycleData, isLoading, selectedCycle]);

  const currentData = cycleData[visibleCycle];
  const presidenceNames = new Set(
    currentData?.presidence.map((member) => member.name),
  );
  const directors = (currentData?.directors ?? []).filter(
    (member) => !presidenceNames.has(member.name),
  );

  return (
    <Section contStyle="section-space flex flex-col items-center gap-8">
      <div className="flex flex-wrap justify-center items-center gap-4">
        <label htmlFor="team-cycle" className="type-label">
          {t.team.selectCycle}
        </label>
        <Select value={selectedCycle} onValueChange={setSelectedCycle}>
          <SelectTrigger id="team-cycle" className="w-44">
            <SelectValue placeholder={t.team.selectYear} />
          </SelectTrigger>
          <SelectContent>
            {availableCycles.map((cycle) => (
              <SelectItem key={cycle} value={cycle}>
                {cycle}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div aria-busy={isLoading} className="w-full">
        <div
          key={visibleCycle}
          className={`grid w-full justify-items-center gap-8${isLoading ? " invisible" : ""}`}
        >
          <h2 className="type-h3">{t.team.presidence}</h2>
          <div className="flex justify-center flex-row gap-12 flex-wrap">
            {currentData?.presidence.map((member) => (
              <WhoCard
                key={member.name}
                name={member.name}
                link={member.link}
                photo={member.picture}
              />
            ))}
          </div>

          {directors.length > 0 && (
            <>
              <h2 className="type-h3 mt-8">{t.team.directors}</h2>
              <div
                className="flex flex-wrap justify-center gap-12 mx-auto max-w-full w-[var(--w-mobile)] md:w-[var(--w-desktop)]"
                style={
                  {
                    "--w-mobile": rowWidth(directors.length, 2, 5),
                    "--w-desktop": rowWidth(directors.length, 4, 7),
                  } as React.CSSProperties
                }
              >
                {directors.map((member) => (
                  <WhoCard
                    key={member.name}
                    name={member.name}
                    link={member.link}
                    photo={member.picture}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </Section>
  );
}
