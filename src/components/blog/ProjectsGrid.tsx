"use client";

import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, ArrowUpDown, SlidersHorizontal } from "lucide-react";
import ProjectCard from "@/components/blog/ProjectCard";
import ProjectDetailDialog from "@/components/blog/ProjectDetailDialog";
import { ProjectFromCSV } from "@/common/lib/parse-csv";

type ProjectsGridProps = {
  projects: ProjectFromCSV[];
};

type SortOption = "name-asc" | "name-desc" | "type-asc" | "type-desc" | "date-asc" | "date-desc";
type FilterType = "all" | "Aplicação" | "Educativo" | "Outro";
type FilterStatus = "all" | "completed" | "in-progress";

export default function ProjectsGrid({
  projects,
}: ProjectsGridProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("date-desc");
  const [filterType, setFilterType] = useState<FilterType>("all");
  const [filterStatus, setFilterStatus] =
    useState<FilterStatus>("all");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProject, setSelectedProject] =
    useState<ProjectFromCSV | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const projectTypes = useMemo(() => {
    const types = new Set(projects.map((p) => p.tipo_proj));
    return Array.from(types).sort();
  }, [projects]);

  const filteredAndSortedProjects = useMemo(() => {
    let filtered = projects;

    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (project) =>
          project.nome_proj.toLowerCase().includes(lowerSearch) ||
          project.descricao_proj.toLowerCase().includes(lowerSearch),
      );
    }

    if (filterType !== "all") {
      filtered = filtered.filter(
        (project) => project.tipo_proj === filterType,
      );
    }

    if (filterStatus !== "all") {
      filtered = filtered.filter((project) =>
        filterStatus === "completed"
          ? project.completo_proj
          : !project.completo_proj,
      );
    }

    // Apply sorting
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "name-asc":
          return a.nome_proj.localeCompare(b.nome_proj);
        case "name-desc":
          return b.nome_proj.localeCompare(a.nome_proj);
        case "type-asc":
          return a.tipo_proj.localeCompare(b.tipo_proj);
        case "type-desc":
          return b.tipo_proj.localeCompare(a.tipo_proj);
        case "date-asc":
          return a.date.localeCompare(b.date);
        case "date-desc":
          return b.date.localeCompare(a.date);
        default:
          return 0;
      }
    });

    return sorted;
  }, [projects, searchTerm, sortBy, filterType, filterStatus]);

  const toggleSort = (field: "name" | "type" | "date") => {
    if (field === "name") {
      setSortBy(sortBy === "name-asc" ? "name-desc" : "name-asc");
    } else if (field === "type") {
      setSortBy(sortBy === "type-asc" ? "type-desc" : "type-asc");
    } else {
      setSortBy(sortBy === "date-asc" ? "date-desc" : "date-asc");
    }
  };

  const sortLabel = (field: "name" | "type" | "date", name: string) => {
    if (!sortBy.startsWith(field)) return `Ordenar por ${name}`;
    return `Ordenar por ${name}, ${
      sortBy.endsWith("asc") ? "crescente" : "decrescente"
    } (ativo)`;
  };

  return (
    <div className="max-w-[1080px] mx-auto px-4 space-y-6">
      <ProjectDetailDialog
        project={selectedProject}
        open={detailOpen}
        onOpenChange={(open) => {
          setDetailOpen(open);
          if (!open) {
            setTimeout(() => setSelectedProject(null), 200);
          }
        }}
      />
      <div className="flex flex-col gap-4">
        <div className="relative flex-1">
          <label htmlFor="project-search" className="sr-only">
            Buscar projetos por nome ou descrição
          </label>
          <Search
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={20}
          />
          <Input
            id="project-search"
            type="text"
            placeholder="Search projects by name or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 h-12 text-base"
          />
        </div>

        <div className="flex flex-wrap gap-3 items-center ">
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            aria-expanded={showFilters}
            aria-controls="project-filters"
            className="flex items-center gap-2"
          >
            <SlidersHorizontal size={16} aria-hidden="true" />
            Filters
            {(filterType !== "all" || filterStatus !== "all") && (
              <span className="ml-1 bg-primary text-primary-foreground rounded-full px-2 py-0.5 text-xs">
                {(filterType !== "all" ? 1 : 0) +
                  (filterStatus !== "all" ? 1 : 0)}
              </span>
            )}
          </Button>

          <Button
            variant="outline"
            onClick={() => toggleSort("name")}
            aria-pressed={sortBy.startsWith("name")}
            aria-label={sortLabel("name", "nome")}
            className="flex items-center gap-2"
          >
            Name
            <ArrowUpDown size={16} aria-hidden="true" />
            {sortBy.startsWith("name") && (
              <span className="text-xs" aria-hidden="true">
                {sortBy === "name-asc" ? "↑" : "↓"}
              </span>
            )}
          </Button>

          <Button
            variant="outline"
            onClick={() => toggleSort("type")}
            aria-pressed={sortBy.startsWith("type")}
            aria-label={sortLabel("type", "tipo")}
            className="flex items-center gap-2"
          >
            Type
            <ArrowUpDown size={16} aria-hidden="true" />
            {sortBy.startsWith("type") && (
              <span className="text-xs" aria-hidden="true">
                {sortBy === "type-asc" ? "↑" : "↓"}
              </span>
            )}
          </Button>

          <Button
            variant="outline"
            onClick={() => toggleSort("date")}
            aria-pressed={sortBy.startsWith("date")}
            aria-label={sortLabel("date", "data")}
            className="flex items-center gap-2"
          >
            Date
            <ArrowUpDown size={16} aria-hidden="true" />
            {sortBy.startsWith("date") && (
              <span className="text-xs" aria-hidden="true">
                {sortBy === "date-asc" ? "↑" : "↓"}
              </span>
            )}
          </Button>

          <div
            role="status"
            aria-live="polite"
            className="ml-auto text-sm text-muted-foreground"
          >
            {filteredAndSortedProjects.length}{" "}
            {filteredAndSortedProjects.length === 1
              ? "project"
              : "projects"}
          </div>
        </div>

        {showFilters && (
          <div
            id="project-filters"
            className="flex flex-wrap gap-3 p-4 border-none rounded-lg bg-muted/30"
          >
            <div className="flex-1 min-w-[200px]">
              <label
                id="filter-type-label"
                className="text-sm font-medium mb-2 block"
              >
                Project Type
              </label>
              <Select
                value={filterType}
                onValueChange={(value) =>
                  setFilterType(value as FilterType)
                }
              >
                <SelectTrigger aria-labelledby="filter-type-label">
                  <SelectValue placeholder="All types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All types</SelectItem>
                  {projectTypes.map((type) => (
                    <SelectItem
                      key={type}
                      value={type}
                    >
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex-1 min-w-[200px]">
              <label
                id="filter-status-label"
                className="text-sm font-medium mb-2 block"
              >
                Status
              </label>
              <Select
                value={filterStatus}
                onValueChange={(value) =>
                  setFilterStatus(value as FilterStatus)
                }
              >
                <SelectTrigger aria-labelledby="filter-status-label">
                  <SelectValue placeholder="All statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All statuses</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="in-progress">
                    In Progress
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {(filterType !== "all" || filterStatus !== "all") && (
              <div className="flex items-end">
                <Button
                  variant="ghost"
                  onClick={() => {
                    setFilterType("all");
                    setFilterStatus("all");
                  }}
                  className="text-sm"
                >
                  Clear filters
                </Button>
              </div>
            )}
          </div>
        )}
      </div>

      {filteredAndSortedProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredAndSortedProjects.map((project) => (
            <ProjectCard
              key={project.id_proj}
              project={project}
              onSelect={(project) => {
                setSelectedProject(project);
                setDetailOpen(true);
              }}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">
            No projects found with the applied filters.
          </p>
          {(searchTerm ||
            filterType !== "all" ||
            filterStatus !== "all") && (
            <Button
              variant="link"
              onClick={() => {
                setSearchTerm("");
                setFilterType("all");
                setFilterStatus("all");
              }}
              className="mt-2"
            >
              Clear all filters
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
