import HeroSection from "@/components/struct/HeroSection";
import PostCard from "@/components/blog/PostCard";
import Section from "@/components/comp/Section";

import HOMEPAGE from "@/data/homepage.json";
import PROJECTS from "@/data/featured-projects.json";
import { BackgroundBeams } from "@/components/ui/background-beams";

export type Project = {
  title: string;
  description: string;
  category: string;
  author: string;
  link: string;
  bannerUrl?: string;
  avatarUrl: string;
};

export default function Page() {
  return (
    <main className="w-full">
      <HeroSection
        title={HOMEPAGE.aboutTail.title}
        description={HOMEPAGE.aboutTail.description}
        backgroundStyle={"brightness-[0.3]"}
      >
        <BackgroundBeams className="z-[0]" />
      </HeroSection>
      {/* <TopicSection>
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
        </TopicSection> */}
      <HeroSection
        title={"Featured Projects"}
        description={""}
        backgroundStyle={"bg-fg"}
      ></HeroSection>
      <Section
        secStyle="bg-transparent"
        contStyle="flex flex-row justify-center gap-4 items-center flex-wrap"
      >
        {PROJECTS.projects.map((project: Project, index: number) => (
          <PostCard
            key={index}
            title={project.title}
            description={project.description}
            category={project.category}
            author={project.author}
            link={project.link}
            bannerUrl={project?.bannerUrl}
            avatarUrl={project.avatarUrl}
          />
        ))}
      </Section>
    </main>
  );
}
