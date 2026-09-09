"use client";

import { useMemo, useState } from "react";
import Section from "@/components/comp/Section";
import { ProjectFromCSV } from "@/common/lib/parse-csv";
import { useT } from "@/providers/LanguageProvider";

const ALL = "ALL";

/* O CSV traz lixo no lugar de URL em alguns projetos ("a"). */
const projectLink = (project: ProjectFromCSV) =>
  project.link_proj.trim().startsWith("http") ? project.link_proj.trim() : "";

export default function ProjectsPageContent({
  projects,
}: {
  projects: ProjectFromCSV[];
}) {
  const t = useT();
  const [filter, setFilter] = useState(ALL);

  const areas = t.home.areas.items;
  const counts = useMemo(() => {
    const byType: Record<string, number> = {};
    for (const project of projects) {
      byType[project.tipo_proj] = (byType[project.tipo_proj] ?? 0) + 1;
    }
    return byType;
  }, [projects]);

  const list =
    filter === ALL
      ? projects
      : projects.filter((project) => project.tipo_proj === filter);
  const activeArea = areas.find((area) => area.tag === filter);

  return (
    <main className="head-scope w-full">
      <Section secStyle="bg-bg" contStyle="pt-[76px]">
        <div className="flex items-center justify-between gap-4 pb-10">
          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--head-cyan)]">
            {t.projects.eyebrow}
          </span>
          <span className="hidden whitespace-nowrap font-mono text-[9px] tracking-[0.14em] text-[var(--head-muted)] sm:block">
            {t.projects.meta
              .replace("{count}", String(projects.length))
              .replace("{areas}", String(areas.length))}
          </span>
        </div>
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <h1 className="text-[clamp(32px,3.8vw,50px)] font-semibold leading-[1.08] tracking-[-0.035em] text-[var(--head-text)]">
            {t.projects.allTitle}
            <span className="text-[var(--head-cyan)]">.</span>
          </h1>
          <p className="text-pretty text-[15.5px] leading-[1.85] text-[var(--head-muted)]">
            {t.projects.intro}
          </p>
        </div>
      </Section>

      <Section secStyle="bg-bg" contStyle="pt-16">
        <div className="flex flex-wrap items-center gap-3">
          {[{ tag: ALL, name: t.projects.all }, ...areas].map((area) => {
            const active = area.tag === filter;
            return (
              <button
                key={area.tag}
                type="button"
                onClick={() => setFilter(area.tag)}
                aria-pressed={active}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-[9px] text-[12px] font-medium transition-colors ${
                  active
                    ? "border-[var(--head-cyan)] bg-[#20c5fe1a] text-[var(--head-text)]"
                    : "border-[#232527] text-[var(--head-muted)] hover:border-[#3a3d3f]"
                }`}
              >
                {area.name}
                <span
                  className={`font-mono text-[9px] tracking-[0.08em] ${
                    active ? "text-[var(--head-cyan)]" : "text-neutral"
                  }`}
                >
                  {area.tag === ALL ? projects.length : (counts[area.tag] ?? 0)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-[34px] flex items-baseline justify-between gap-5">
          <h2 className="text-[clamp(24px,2.8vw,32px)] tracking-[-0.045em] text-[var(--head-text)]">
            {activeArea ? activeArea.name : t.projects.allTitle}.
          </h2>
          <span className="whitespace-nowrap text-[11px] text-[var(--head-muted)]">
            {list.length}{" "}
            {list.length === 1 ? t.projects.countOne : t.projects.countOther}
          </span>
        </div>

        {list.length ? (
          <div className="mt-[26px] grid grid-cols-1 gap-[2px] bg-[#1c1e1f] md:grid-cols-2 lg:grid-cols-3">
            {list.map((project) => {
              const link = projectLink(project);
              return (
                <article
                  key={project.id_proj}
                  className="flex min-h-[230px] flex-col gap-3.5 bg-fg px-[22px] pb-[26px] pt-6 transition-colors hover:bg-[#1a1a1a]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[9px] tracking-[0.14em] text-[var(--head-cyan)]">
                      {project.tipo_proj}
                    </span>
                    <span className="flex items-center gap-2.5 font-mono text-[9px] uppercase tracking-[0.12em] text-neutral">
                      {project.completo_proj
                        ? t.projects.completed
                        : t.projects.inProgress}
                      <span className="block h-2.5 w-px bg-[#2c2e30]" />
                      {project.date}
                    </span>
                  </div>
                  <h3 className="text-pretty text-[17.5px] font-semibold leading-[1.25] tracking-[-0.035em] text-[var(--head-text)]">
                    {project.nome_proj}
                  </h3>
                  <p className="line-clamp-4 text-[12.5px] leading-[1.75] text-[var(--head-muted)]">
                    {project.descricao_proj}
                  </p>
                  {link && (
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center gap-2 text-[11.5px] font-medium !text-[var(--head-cyan)]"
                    >
                      {t.projects.viewProject} ↗
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <p className="mt-[26px] text-[13px] text-[var(--head-muted)]">
            {t.projects.empty}
          </p>
        )}
      </Section>
    </main>
  );
}
