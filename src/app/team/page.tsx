import Section from "@/components/comp/Section";
import HeroSection from "@/components/struct/HeroSection";
import WhoCard from "@/components/struct/WhoCard";

import TEAM_PAGE from "@/data/teampage.json";
import TEACHERS from "@/data/teachers.json";
import FOUNDERS from "@/data/founders.json";

export default function Page() {
  return (
    <main className="w-full">
      <HeroSection
        title={TEAM_PAGE.title}
        description={TEAM_PAGE.description}
        backgroundStyle={"bg-meet-image brightness-[0.3]"}
        main
      ></HeroSection>
      <Section contStyle="flex p-8 justify-center flex-row w-full gap-12">
        {TEACHERS.map((teacher, index) => (
          <WhoCard
            key={index}
            name={teacher.name}
            link={teacher.link}
            photo={teacher.picture}
          />
        ))}
      </Section>
      <Section
        secStyle="bg-fg"
        contStyle="flex p-8 justify-center flex-row w-full gap-12"
      >
        {FOUNDERS.map((founder, index) => (
          <WhoCard
            key={index}
            name={founder.name}
            link={founder.link}
            photo={founder.picture}
          />
        ))}
      </Section>
    </main>
  );
}
