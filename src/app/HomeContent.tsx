"use client";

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
import GallerySection from "@/components/struct/GallerySection";
import AbstractFig from "@/components/figures/AbstractFig";
import WhaleNetworkGraph from "@/components/figures/WhaleNetworkGraph";
import MainTitle from "@/components/comp/MainTitle";
import { HeadCta } from "@/components/head/HeadCta";

import { useT } from "@/providers/LanguageProvider";

export default function HomeContent() {
  const t = useT();

  return (
    <main className="w-full flex flex-col">
      <MainSection
        title={<MainTitle titles={t.home.title} />}
        description={t.home.description}
      >
        <AbstractFig />
      </MainSection>
      <HeadCta />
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
        contStyle="px-8 py-6 lg:px-12 lg:py-6 lg:gap-12"
      >
        <div className="w-60 sm:w-96 lg:w-[480px]">
          <WhaleNetworkGraph />
        </div>
      </AboutSection>
      <StatsSection />
      <AboutSection
        title={t.home.excellence.title}
        description={t.home.excellence.description}
      />
      <FellowsSection />
      <TailTalksSection />
      <GallerySection />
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
