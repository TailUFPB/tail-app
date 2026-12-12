"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProjectFromCSV } from "@/common/lib/parse-csv";
import ProjectImage from "@/components/blog/ProjectImage";

type ProjectCardProps = {
  project: ProjectFromCSV;
  onSelect?: (project: ProjectFromCSV, trigger: HTMLDivElement) => void;
};

export default function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <Card
      role="button"
      aria-label={project.nome_proj}
      aria-haspopup="dialog"
      tabIndex={0}
      onClick={(event) => onSelect?.(project, event.currentTarget)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect?.(project, e.currentTarget);
        }
      }}
      variant="interactive"
      className="flex h-full min-w-0 flex-col overflow-hidden"
    >
      <ProjectImage url={project.imagem_proj_url} alt={project.nome_proj} />
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="outline">{project.tipo_proj}</Badge>
          <span className="type-helper tabular-nums">{project.date}</span>
        </div>
        <h2 className="type-h5 line-clamp-2">{project.nome_proj}</h2>
        <p className="type-subtext line-clamp-3 break-words">
          {project.descricao_proj}
        </p>
      </div>
    </Card>
  );
}
