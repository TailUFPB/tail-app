"use client";

import { ExternalLink, CheckCircle2, Clock } from "lucide-react";
import { ProjectFromCSV } from "@/common/lib/parse-csv";
import { hasProjectImage, OPAQUE_BG } from "@/common/lib/project-image";
import ProjectImage from "@/components/blog/ProjectImage";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useT } from "@/providers/LanguageProvider";

type ProjectDetailDialogProps = {
  project: ProjectFromCSV | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

function hasValidLink(link: string) {
  return link && link !== "a" && link.trim() !== "";
}

export default function ProjectDetailDialog({
  project,
  open,
  onOpenChange,
}: ProjectDetailDialogProps) {
  const t = useT();
  const showLink = project ? hasValidLink(project.link_proj) : false;
  const showImage = project ? hasProjectImage(project.imagem_proj_url) : false;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {project && (
      <DialogContent className="block max-w-2xl max-h-[90vh] overflow-y-auto p-0 gap-0 border-gray-800 bg-[#121212]">
        {showImage ? (
          <ProjectImage
            url={project.imagem_proj_url}
            alt={project.nome_proj}
            variant="detail"
            className="sm:rounded-t-lg"
          />
        ) : (
          <div
            className="relative w-full aspect-video overflow-hidden sm:rounded-t-lg flex items-center justify-center text-muted-foreground opacity-100"
            style={{ backgroundColor: OPAQUE_BG }}
          >
            <div className="text-6xl opacity-20">🚀</div>
          </div>
        )}

        <div className="p-6 space-y-4">
          <DialogHeader className="space-y-3 text-left">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className="text-white">
                {project.tipo_proj}
              </Badge>
              {project.completo_proj ? (
                <Badge className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-1">
                  <CheckCircle2 size={14} />
                  {t.projects.completed}
                </Badge>
              ) : (
                <Badge
                  variant="secondary"
                  className="bg-amber-500 hover:bg-amber-600 text-white flex items-center gap-1"
                >
                  <Clock size={14} />
                  {t.projects.inProgress}
                </Badge>
              )}
              <span className="text-sm text-muted-foreground ml-auto">
                {project.date}
              </span>
            </div>
            <DialogTitle className="text-2xl font-bold leading-tight pr-8">
              {project.nome_proj}
            </DialogTitle>
          </DialogHeader>

          <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
            {project.descricao_proj}
          </p>

          {showLink && (
            <Button asChild className="w-full sm:w-auto">
              <a
                href={project.link_proj}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                {t.projects.viewProject}
                <ExternalLink size={16} />
              </a>
            </Button>
          )}
        </div>
      </DialogContent>
      )}
    </Dialog>
  );
}
