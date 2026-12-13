"use client";

import { ExternalLink, CheckCircle2, Clock } from "lucide-react";
import { ProjectFromCSV } from "@/common/lib/parse-csv";
import ProjectImage from "@/components/blog/ProjectImage";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useT } from "@/providers/LanguageProvider";

type ProjectDetailDialogProps = {
  project: ProjectFromCSV | null;
  open: boolean;
  onCloseAutoFocus?: (event: Event) => void;
  onOpenChange: (open: boolean) => void;
};

function hasValidLink(link: string) {
  return link && link !== "a" && link.trim() !== "";
}

export default function ProjectDetailDialog({
  project,
  open,
  onOpenChange,
  onCloseAutoFocus,
}: ProjectDetailDialogProps) {
  const t = useT();
  const showLink = project ? hasValidLink(project.link_proj) : false;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {project && (
        <DialogContent
          onCloseAutoFocus={onCloseAutoFocus}
          className="block max-w-2xl gap-0 p-0"
        >
          <ProjectImage
            url={project.imagem_proj_url}
            alt={project.nome_proj}
            variant="detail"
          />
          <div className="p-6 space-y-4">
            <DialogHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline">{project.tipo_proj}</Badge>
                {project.completo_proj ? (
                  <Badge variant="success">
                    <CheckCircle2 size={14} />
                    {t.projects.completed}
                  </Badge>
                ) : (
                  <Badge variant="warning">
                    <Clock size={14} />
                    {t.projects.inProgress}
                  </Badge>
                )}
                <span className="type-helper tabular-nums ml-auto">
                  {project.date}
                </span>
              </div>
              <DialogTitle>{project.nome_proj}</DialogTitle>
            </DialogHeader>

            <DialogDescription className="whitespace-pre-wrap break-words">
              {project.descricao_proj}
            </DialogDescription>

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
