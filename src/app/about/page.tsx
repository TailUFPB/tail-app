"use client";

import { TrendingUp, Map, Server } from "lucide-react";

import TopicSection from "@/components/struct/TopicSection";
import TopicCard from "@/components/struct/TopicCard";
import HeroSection from "@/components/struct/HeroSection";
import ImageTextSection from "@/components/struct/ImageTextSection";

import { useT } from "@/providers/LanguageProvider";
import ABOUT from "@/data/web/about.json";

export default function Page() {
  const t = useT();

  return (
    <main className="w-full">
      <HeroSection
        title={t.home.aboutTail.title}
        description={t.home.aboutTail.description}
        backgroundStyle={"bg-meet-image brightness-[0.3]"}
        main
      ></HeroSection>
      <TopicSection>
        <TopicCard
          icon={<TrendingUp size={24} />}
          topic={t.topics.ai}
        />
        <TopicCard
          icon={<Map size={24} />}
          topic={t.topics.ml}
        />
        <TopicCard
          icon={<Server size={24} />}
          topic={t.topics.ds}
        />
      </TopicSection>

      {ABOUT.sections.map((section, index) => (
        <ImageTextSection
          key={index}
          title={t.about.sections[index]?.title ?? section.title}
          description={
            t.about.sections[index]?.description ?? section.description
          }
          image={section.image}
          imageAlt={section.imageAlt}
          imagePosition={section.imagePosition as "left" | "right"}
          backgroundColor={index % 2 === 0 ? "bg-fg" : "bg-bg"}
        />
      ))}

      <HeroSection
        title={t.about.objective.title}
        description={t.about.objective.description}
        backgroundStyle={"bg-fg"}
      ></HeroSection>
    </main>
  );
}
