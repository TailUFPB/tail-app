import {
  TrendingUp,
  Map,
  Server,
  Award,
  Monitor,
  Codepen,
} from "lucide-react";

import TopicSection from "@/components/struct/TopicSection";
import TopicCard from "@/components/struct/TopicCard";
import HeroSection from "@/components/struct/HeroSection";

import HOMEPAGE from "@/data/homepage.json";

export default function Page() {
  return (
    <main className="w-full">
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
      <HeroSection
        title={"Objective"}
        description={
          "Our aim is to promote an environment for exchanging knowledge in areas such as artificial intelligence, data science, calculus and statistics, as well as to promote and disseminate scientific studies, publications and courses."
        }
        backgroundStyle={"bg-fg"}
      ></HeroSection>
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
