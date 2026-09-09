import HeroSection from "@/components/struct/HeroSection";
import PostCard from "@/components/blog/PostCard";
import Section from "@/components/comp/Section";
import ProjectsGrid from "@/components/blog/ProjectsGrid";

import HOMEPAGE from "@/data/web/homepage.json";
import PROJECTS from "@/data/featured-projects.json";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { parseCSV } from "@/common/lib/parse-csv";
import { promises as fs } from "fs";
import path from "path";

export type Project = {
  title: string;
  description: string;
  category: string;
  author: string;
  link: string;
  bannerUrl?: string;
  avatarUrl: string;
};

export default async function Page() {
  const csvPath = path.join(
    process.cwd(),
    "src",
    "data",
    "projects.csv",
  );
  const csvContent = await fs.readFile(csvPath, "utf-8");
  const allProjects = parseCSV(csvContent);

  return (
    <main id="main-content" tabIndex={-1} className="w-full focus:outline-none">
      <HeroSection
        title={HOMEPAGE.aboutTail.title}
        description={HOMEPAGE.aboutTail.description}
        backgroundStyle={"brightness-[0.3]"}
        main
      >
        <BackgroundBeams className="z-[0]" />
      </HeroSection>
      {/* Featured Projects Section
      <HeroSection
        title={"Featured Projects"}
        description={"Some of our highlighted projects"}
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
      </Section> */}
      {/* All Projects Section */}
      <HeroSection
        title={"All Projects"}
        description={`Explore our complete collection of ${allProjects.length} projects`}
        backgroundStyle={"bg-fg"}
      ></HeroSection>
      <Section
        secStyle="bg-transparent"
        contStyle="w-full max-w-7xl mx-auto px-4"
      >
        <ProjectsGrid projects={allProjects} />
      </Section>
    </main>
  );
}
