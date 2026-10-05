"use client";

import Section from "@/components/comp/Section";
import HeroSection from "@/components/struct/HeroSection";
import WhoCard from "@/components/struct/WhoCard";
import CycleTeamSection from "@/components/struct/CycleTeamSection";

import { useT } from "@/providers/LanguageProvider";
import TEACHERS from "@/data/teachers.json";
import FOUNDERS from "@/data/founders.json";
import PRESIDENCE_2026_2 from "@/data/2026-2/presidence.json";
import DIRECTORS_2026_2 from "@/data/2026-2/directors.json";
import PRESIDENCE_2026_1 from "@/data/2026-1/presidence.json";
import DIRECTORS_2026_1 from "@/data/2026-1/directors.json";
import PRESIDENCE_2025 from "@/data/2025/presidence.json";
import DIRECTORS_2025 from "@/data/2025/directors.json";
import PRESIDENCE_2024_2 from "@/data/2024-2/presidence.json";
import DIRECTORS_2024_2 from "@/data/2024-2/directors.json";
import PRESIDENCE_2023_2 from "@/data/2023-2/presidence.json";
import DIRECTORS_2023_2 from "@/data/2023-2/directors.json";
import PRESIDENCE_2023_1 from "@/data/2023-1/presidence.json";
import DIRECTORS_2023_1 from "@/data/2023-1/directors.json";
import PRESIDENCE_2022_2 from "@/data/2022-2/presidence.json";
import PRESIDENCE_2022_1 from "@/data/2022-1/presidence.json";
import PRESIDENCE_2021_2 from "@/data/2021-2/presidence.json";
import PRESIDENCE_2021_1 from "@/data/2021-1/presidence.json";
import PRESIDENCE_2020_2 from "@/data/2020-2/presidence.json";

export default function Page() {
  const t = useT();

  const cycleData = {
    "2026-2": {
      presidence: PRESIDENCE_2026_2,
      directors: DIRECTORS_2026_2,
    },
    "2026-1": {
      presidence: PRESIDENCE_2026_1,
      directors: DIRECTORS_2026_1,
    },
    "2025": {
      presidence: PRESIDENCE_2025,
      directors: DIRECTORS_2025,
    },
    "2024-2": {
      presidence: PRESIDENCE_2024_2,
      directors: DIRECTORS_2024_2,
    },
    "2023-2": {
      presidence: PRESIDENCE_2023_2,
      directors: DIRECTORS_2023_2,
    },
    "2023-1": {
      presidence: PRESIDENCE_2023_1,
      directors: DIRECTORS_2023_1,
    },
    "2022-2": { presidence: PRESIDENCE_2022_2 },
    "2022-1": { presidence: PRESIDENCE_2022_1 },
    "2021-2": { presidence: PRESIDENCE_2021_2 },
    "2021-1": { presidence: PRESIDENCE_2021_1 },
    "2020-2": { presidence: PRESIDENCE_2020_2 },
  };

  const availableCycles = [
    "2026-2",
    "2026-1",
    "2025",
    "2024-2",
    "2023-2",
    "2023-1",
    "2022-2",
    "2022-1",
    "2021-2",
    "2021-1",
    "2020-2",
  ];

  return (
    <main className="w-full">
      <HeroSection
        title={t.team.title}
        description={t.team.description}
        backgroundStyle={"bg-tail-day-2025 brightness-[0.3]"}
        main
        padStyle="py-[98px] lg:py-[178px]"
      ></HeroSection>
      <Section contStyle="flex flex-col p-8 pt-4 w-full justify-center items-center gap-6">
        <p>
          <span>{t.team.professors}</span>
        </p>
        <div className="flex justify-center flex-row gap-12 flex-wrap">
          {TEACHERS.map((teacher, index) => (
            <WhoCard
              key={index}
              name={teacher.name}
              link={teacher.link}
              photo={teacher.picture}
            />
          ))}
        </div>
      </Section>
      <Section
        secStyle="bg-fg"
        contStyle="flex flex-col p-8 pt-4 w-full justify-center items-center gap-6"
      >
        <p>
          <span>{t.team.founders}</span>
        </p>
        <div className="flex justify-center flex-row gap-12 flex-wrap">
          {FOUNDERS.map((founder, index) => (
            <WhoCard
              key={index}
              name={founder.name}
              link={founder.link}
              photo={founder.picture}
            />
          ))}
        </div>
      </Section>
      <CycleTeamSection
        cycleData={cycleData}
        availableCycles={availableCycles}
      />
    </main>
  );
}
