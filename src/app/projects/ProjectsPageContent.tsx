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
      ></HeroSection>
      <Section contStyle="section-space">
        <ProjectsGrid projects={projects} />
      </Section>
    </main>
  );
}
