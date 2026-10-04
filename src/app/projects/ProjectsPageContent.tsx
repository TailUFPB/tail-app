"use client";

import HeroSection from "@/components/struct/HeroSection";
import Section from "@/components/comp/Section";
import ProjectsGrid from "@/components/blog/ProjectsGrid";
import { ProjectFromCSV } from "@/common/lib/parse-csv";
import { useT } from "@/providers/LanguageProvider";

export default function ProjectsPageContent({
  projects,
}: {
  projects: ProjectFromCSV[];
}) {
  const t = useT();

  return (
    <main className="w-full">
      <HeroSection
        title={t.projects.allTitle}
        description={t.projects.allDescription.replace(
          "{count}",
          String(projects.length),
        )}
        backgroundStyle={"bg-fg"}
      ></HeroSection>
      <Section
        secStyle="bg-transparent"
        contStyle="w-full max-w-7xl mx-auto px-4"
      >
        <ProjectsGrid projects={projects} />
      </Section>
    </main>
  );
}
