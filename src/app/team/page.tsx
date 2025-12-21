import Section from "@/components/comp/Section";
import HeroSection from "@/components/struct/HeroSection";
import WhoCard from "@/components/struct/WhoCard";
import CycleTeamSection from "@/components/struct/CycleTeamSection";

import TEAM_PAGE from "@/data/teampage.json";
import TEACHERS from "@/data/teachers.json";
import FOUNDERS from "@/data/founders.json";
import PRESIDENCE_2026 from "@/data/by-cycle/presidence2026.json";
import DIRECTORS_2026 from "@/data/by-cycle/directors2026.json";
import PRESIDENCE_2025 from "@/data/by-cycle/presidence2025.json";
import DIRECTORS_2025 from "@/data/by-cycle/directors2025.json";
import PRESIDENCE_2024 from "@/data/by-cycle/presidence2024.json";
import DIRECTORS_2024 from "@/data/by-cycle/directors2024.json";

export default function Page() {
  const cycleData = {
    "2026.1": {
      presidence: PRESIDENCE_2026,
      directors: DIRECTORS_2026,
    },
    "2025.2": {
      presidence: PRESIDENCE_2025,
      directors: DIRECTORS_2025,
    },
    "2024.2": {
      presidence: PRESIDENCE_2024,
      directors: DIRECTORS_2024,
    },
  };

  const availableCycles = ["2026.1", "2025.2", "2024.2"];

  return (
    <main className="w-full">
      <HeroSection
        title={TEAM_PAGE.title}
        description={TEAM_PAGE.description}
        backgroundStyle={"bg-tail-day-2025 brightness-[0.3]"}
        main
      ></HeroSection>
      <Section contStyle="flex flex-col p-8 pt-4 w-full justify-center items-center gap-6">
        <p>
          <span>Professors:</span>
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
          <span>Founders:</span>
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
        defaultCycle="2025.2"
      />
    </main>
  );
}
