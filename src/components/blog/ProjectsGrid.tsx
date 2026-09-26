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
import { useT } from "@/providers/LanguageProvider";

type ProjectsGridProps = {
  projects: ProjectFromCSV[];
};

type SortOption = "name-asc" | "name-desc" | "type-asc" | "type-desc" | "date-asc" | "date-desc";
/** "all", or any `tipo_proj` present in the data. */
type FilterType = string;
type FilterStatus = "all" | "completed" | "in-progress";

export default function ProjectsGrid({
  projects,
}: ProjectsGridProps) {
  const t = useT();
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
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            size={20}
          />
          <Input
            type="text"
            placeholder={t.projects.search}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 h-12"
          />
        </div>

        <div className="flex flex-wrap gap-3 items-center ">
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2"
          >
            <SlidersHorizontal size={16} />
            {t.projects.filters}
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
            className="flex items-center gap-2"
          >
            {t.projects.sortName}
            <ArrowUpDown size={16} />
            {sortBy.startsWith("name") && (
              <span className="text-xs">
                {sortBy === "name-asc" ? "↑" : "↓"}
              </span>
            )}
          </Button>

          <Button
            variant="outline"
            onClick={() => toggleSort("type")}
            className="flex items-center gap-2"
          >
            {t.projects.sortType}
            <ArrowUpDown size={16} />
            {sortBy.startsWith("type") && (
              <span className="text-xs">
                {sortBy === "type-asc" ? "↑" : "↓"}
              </span>
            )}
          </Button>

          <Button
            variant="outline"
            onClick={() => toggleSort("date")}
            className="flex items-center gap-2"
          >
            {t.projects.sortDate}
            <ArrowUpDown size={16} />
            {sortBy.startsWith("date") && (
              <span className="text-xs">
                {sortBy === "date-asc" ? "↑" : "↓"}
              </span>
            )}
          </Button>

          <div className="ml-auto text-sm text-muted-foreground">
            {filteredAndSortedProjects.length}{" "}
            {filteredAndSortedProjects.length === 1
              ? t.projects.countOne
              : t.projects.countOther}
          </div>
        </div>

        {showFilters && (
          <div className="flex flex-wrap gap-3 p-4 border-none rounded-lg bg-muted/30">
            <div className="flex-1 min-w-[200px]">
              <label className="text-sm font-medium mb-2 block">
                {t.projects.projectType}
              </label>
              <Select
                value={filterType}
                onValueChange={(value) =>
                  setFilterType(value as FilterType)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder={t.projects.allTypes} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t.projects.allTypes}</SelectItem>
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
              <label className="text-sm font-medium mb-2 block">
                {t.projects.status}
              </label>
              <Select
                value={filterStatus}
                onValueChange={(value) =>
                  setFilterStatus(value as FilterStatus)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder={t.projects.allStatuses} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t.projects.allStatuses}</SelectItem>
                  <SelectItem value="completed">{t.projects.completed}</SelectItem>
                  <SelectItem value="in-progress">
                    {t.projects.inProgress}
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
                  {t.projects.clearFilters}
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
            {t.projects.empty}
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
              {t.projects.clearAllFilters}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
