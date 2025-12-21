"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, CheckCircle2, Clock } from "lucide-react";
import Image from "next/image";
import { ProjectFromCSV } from "@/common/lib/parse-csv";

type ProjectCardProps = {
  project: ProjectFromCSV;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const hasValidLink =
    project.link_proj &&
    project.link_proj !== "a" &&
    project.link_proj.trim() !== "";
  const hasValidImage =
    project.imagem_proj_url && project.imagem_proj_url.trim() !== "";

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col h-full border-gray-800">
      {/* Image Section */}
      <div className="relative w-full aspect-video bg-gradient-to-br from-primary/10 to-primary/5 overflow-hidden">
        {hasValidImage ? (
          <Image
            src={project.imagem_proj_url}
            alt={project.nome_proj}
            fill
            className="object-cover"
            unoptimized
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            <div className="text-6xl opacity-20">🚀</div>
          </div>
        )}

        {/* Status Badge */}
        {/* <div className="absolute top-3 right-3">
          {project.completo_proj ? (
            <Badge className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-1 shadow-md">
              <CheckCircle2 size={14} />
              Completed
            </Badge>
          ) : (
            <Badge
              variant="secondary"
              className="bg-amber-500 hover:bg-amber-600 text-white flex items-center gap-1 shadow-md"
            >
              <Clock size={14} />
              In Progress
            </Badge>
          )}
        </div> */}
      </div>

      <div className="p-5 flex flex-col flex-grow pb-2">
        <div className="flex items-center justify-between mb-3">
          <Badge
            variant="outline"
            className="text-white"
          >
            {project.tipo_proj}
          </Badge>
          <span className="text-xs text-muted-foreground">
            {project.date}
          </span>
        </div>

        <h3 className="font-bold text-lg mb-2 line-clamp-2 overflow-hidden text-ellipsis leading-tight">
          {project.nome_proj}
        </h3>

        <p className="text-xs text-muted-foreground line-clamp-3 mb-4 overflow-hidden">
          {project.descricao_proj}
        </p>

        <div className="mt-auto">
          {/* {hasValidLink && (
           <a
             href={project.link_proj}
             target="_blank"
             rel="noopener noreferrer"
             className="flex items-center gap-2 text-sm text-primary hover:underline mt-auto"
           >
             View project
             <ExternalLink size={14} />
           </a>
         )} */}
        </div>
      </div>
    </Card>
  );
}
