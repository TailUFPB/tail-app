"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { type ProjectFromCSV } from "@/common/lib/parse-csv";
import ProjectCard from "@/components/blog/ProjectCard";
import { useT } from "@/providers/LanguageProvider";

/**
 * Curated homepage highlights. Paste `id_proj` values from
 * src/data/projects.csv here, in the order they should appear.
 * Leave the array empty to fall back to the three most recent projects.
 */
const FEATURED_IDS: string[] = [
  // "4c91a34d-ff6c-486e-b140-8efd3db97d75",
];

const COUNT = 3;

function pickFeatured(projects: ProjectFromCSV[]): ProjectFromCSV[] {
  const curated = FEATURED_IDS.map((id) =>
    projects.find((project) => project.id_proj === id),
  ).filter((project): project is ProjectFromCSV => Boolean(project));

  if (curated.length) return curated.slice(0, COUNT);

  return [...projects]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, COUNT);
}

export default function FeaturedProjects({
  projects,
}: {
  projects: ProjectFromCSV[];
}) {
  const t = useT();
  const featured = pickFeatured(projects);

  if (!featured.length) return null;

  return (
    <section className="tail-section">
      <div className="head-container">
        <div className="head-section-heading">
          <div>
            <span className="head-eyebrow">{t.home.featured.eyebrow}</span>
            <h2>{t.home.featured.title}</h2>
          </div>
          <Link className="head-text-link" href="/projects">
            {t.home.featured.all.replace("{count}", String(projects.length))}{" "}
            <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="tail-project-grid">
          {featured.map((project) => (
            <ProjectCard
              key={project.id_proj}
              project={project}
              href={`/projects?p=${project.id_proj}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
