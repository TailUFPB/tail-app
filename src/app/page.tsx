import Image from "next/image";
import { LatestStories } from "@/components/head/LatestStories";
export const dynamic = "force-dynamic";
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
import AbstractFig from "@/components/figures/AbstractFig";
import MainTitle from "@/components/comp/MainTitle";

import HOMEPAGE from "@/data/web/homepage.json";

export default function Home() {
  return (
    <main className="w-full flex flex-col">
      <MainSection
        title={<MainTitle titles={HOMEPAGE.title} />}
        description={HOMEPAGE.description}
      >
        <AbstractFig />
      </MainSection>
      <LatestStories />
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
      <AboutSection
        title={HOMEPAGE.aboutTail.title}
        description={HOMEPAGE.aboutTail.description}
        navLink="/about"
      >
        <Image
          src="/tail.png"
          alt="Abstract"
          width={700}
          height={700}
        />
      </AboutSection>
      <StatsSection />
      <AboutSection
        title="Excellence in Student Achievement"
        description="Our members consistently excel in hackathons and competitions across the country. They regularly publish research papers and present at prestigious conferences. Among our community are eight Fellows honored by Fundação Estudar, one of Brazil's most selective scholarship programs. We take great pride in our students' outstanding accomplishments."
      />
      <FellowsSection />
      <TopicSection>
        <TopicCard
          icon={<Award size={24} />}
          topic={HOMEPAGE.factsTopics[0]}
          variant={"vertical"}
          textVariant={"neutral"}
        />
        <TopicCard
          icon={<Monitor size={24} />}
          topic={HOMEPAGE.factsTopics[1]}
          variant={"vertical"}
          textVariant={"neutral"}
        />
        <TopicCard
          icon={<Codepen size={24} />}
          topic={HOMEPAGE.factsTopics[2]}
          variant={"vertical"}
          textVariant={"neutral"}
        />
      </TopicSection>
    </main>
  );
}
