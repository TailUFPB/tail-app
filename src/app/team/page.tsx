import Section from "@/components/comp/Section";
import HeroSection from "@/components/struct/HeroSection";
import WhoCard from "@/components/struct/WhoCard";

import TEAM_PAGE from "@/data/teampage.json";
import TEACHERS from "@/data/teachers.json";
import FOUNDERS from "@/data/founders.json";
import PRESIDENCE from "@/data/presidence.json";
import DIRECTORS from "@/data/directors.json";

export default function Page() {
  return (
    <main className="w-full">
      <HeroSection
        title={TEAM_PAGE.title}
        description={TEAM_PAGE.description}
        backgroundStyle={"bg-meet-image brightness-[0.3]"}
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
      <Section contStyle="flex flex-col p-8 pt-4 w-full justify-center items-center gap-6">
        <p>
          <span>Presidence:</span>
        </p>
        <div className="flex justify-center flex-row gap-12 flex-wrap">
          {PRESIDENCE.map((teacher, index) => (
            <WhoCard
              key={index}
              name={teacher.name}
              link={teacher.link}
              photo={teacher.picture}
            />
          ))}
        </div>
        <p>
          <span>Directors:</span>
        </p>
        <div className="flex justify-center flex-row gap-12 max-w-[800px] flex-wrap">
          {DIRECTORS.map((teacher, index) => (
            <WhoCard
              key={index}
              name={teacher.name}
              link={teacher.link}
              photo={teacher.picture}
            />
          ))}
        </div>
      </Section>
    </main>
  );
}
