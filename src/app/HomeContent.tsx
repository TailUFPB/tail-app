"use client";

import Image from "next/image";
import {
  TrendingUp,
  Map,
  Server,
  Award,
  Monitor,
  Codepen,
} from "lucide-react";

import MainSection from "@/components/struct/MainSection";
import AboutSection from "@/components/struct/AboutSection";
import TopicSection from "@/components/struct/TopicSection";
import TopicCard from "@/components/struct/TopicCard";
import StatsSection from "@/components/struct/StatsSection";
import FellowsSection from "@/components/struct/FellowsSection";
import TailTalksSection from "@/components/struct/TailTalksSection";
import AbstractFig from "@/components/figures/AbstractFig";
import NotebookPreview from "@/components/notebooks/NotebookPreview";
import MainTitle from "@/components/comp/MainTitle";

import { useT } from "@/providers/LanguageProvider";

export default function HomeContent({
  latestStories,
}: {
  latestStories: React.ReactNode;
}) {
  const t = useT();

  return (
    <main className="w-full flex flex-col">
      <MainSection
        title={<MainTitle titles={t.home.title} />}
        description={t.home.description}
      >
        <AbstractFig />
      </MainSection>
      {latestStories}
      <NotebookPreview />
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
      <AboutSection
        title={t.home.aboutTail.title}
        description={t.home.aboutTail.description}
      >
        <Image
          src="/tail.png"
          alt="Abstract"
          width={700}
          height={700}
          className="w-40 h-auto lg:w-[700px]"
        />
      </AboutSection>
      <StatsSection />
      <AboutSection
        title={t.home.excellence.title}
        description={t.home.excellence.description}
      />
      <FellowsSection />
      <TailTalksSection />
      <TopicSection>
        <TopicCard
          icon={<Award size={24} />}
          topic={t.home.factsTopics[0]}
          variant={"vertical"}
          textVariant={"neutral"}
        />
        <TopicCard
          icon={<Monitor size={24} />}
          topic={t.home.factsTopics[1]}
          variant={"vertical"}
          textVariant={"neutral"}
        />
        <TopicCard
          icon={<Codepen size={24} />}
          topic={t.home.factsTopics[2]}
          variant={"vertical"}
          textVariant={"neutral"}
        />
      </TopicSection>
    </main>
  );
}
