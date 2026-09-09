import { TrendingUp, Map, Server } from "lucide-react";

import TopicSection from "@/components/struct/TopicSection";
import TopicCard from "@/components/struct/TopicCard";
import HeroSection from "@/components/struct/HeroSection";
import ImageTextSection from "@/components/struct/ImageTextSection";

import HOMEPAGE from "@/data/web/homepage.json";
import ABOUT from "@/data/web/about.json";

export default function Page() {
  return (
    <main id="main-content" tabIndex={-1} className="w-full focus:outline-none">
      <HeroSection
        title={HOMEPAGE.aboutTail.title}
        description={HOMEPAGE.aboutTail.description}
        backgroundStyle={"bg-meet-image brightness-[0.3]"}
        main
      ></HeroSection>
      <TopicSection>
        <TopicCard
          icon={<TrendingUp size={24} />}
          topic="Artificial Intelligence"
        />
        <TopicCard
          icon={<Map size={24} />}
          topic="Machine Learning"
        />
        <TopicCard
          icon={<Server size={24} />}
          topic="Data Science"
        />
      </TopicSection>

      {ABOUT.sections.map((section, index) => (
        <ImageTextSection
          key={index}
          title={section.title}
          description={section.description}
          image={section.image}
          imageAlt={section.imageAlt}
          imagePosition={section.imagePosition as "left" | "right"}
          backgroundColor={index % 2 === 0 ? "bg-fg" : "bg-bg"}
        />
      ))}

      <HeroSection
        title={"Objective"}
        description={
          "Our aim is to promote an environment for exchanging knowledge in areas such as artificial intelligence, data science, calculus and statistics, as well as to promote and disseminate scientific studies, publications and courses."
        }
        backgroundStyle={"bg-fg"}
      ></HeroSection>
    </main>
  );
}
