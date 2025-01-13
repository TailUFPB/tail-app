import Image from "next/image";
import {
  TrendingUp,
  Map,
  Server,
  Award,
  Monitor,
  Codepen,
} from "lucide-react";

import Section from "@/components/comp/Section";
import MainSection from "@/components/struct/MainSection";
import AboutSection from "@/components/struct/AboutSection";
import TopicSection from "@/components/struct/TopicSection";
import TopicCard from "@/components/struct/TopicCard";
import AbstractFig from "@/components/figures/AbstractFig";

import HOMEPAGE from "@/data/homepage.json";

export default function Home() {
  return (
    <main className="w-full">
      <MainSection
        title={
          <h1
            className="mb-2
            text-3xl font-bold
            lg:text-5xl lg:leading-[3.5rem]
            "
          >
            {HOMEPAGE.title[0]} <br />
            {HOMEPAGE.title[1]} <br />
            {HOMEPAGE.title[2]}
            <span className="text-primary">{HOMEPAGE.title[3]}</span>
          </h1>
        }
        description={HOMEPAGE.description}
      >
        <AbstractFig />
      </MainSection>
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
      >
        <Image
          src="/tail.png"
          alt="Abstract"
          width={700}
          height={700}
        />
      </AboutSection>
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
