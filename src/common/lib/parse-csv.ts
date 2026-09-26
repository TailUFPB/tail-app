// Utility to parse CSV data
import Papa from "papaparse";

export type ProjectFromCSV = {
  id_proj: string;
  nome_proj: string;
  tipo_proj: string;
  completo_proj: boolean;
  link_proj: string;
  imagem_proj_url: string;
  date: string;
  descricao_proj: string;
};

/** Column order of `src/data/projects.csv`, used when writing the file back. */
export const PROJECT_COLUMNS = [
  "id_proj",
  "nome_proj",
  "tipo_proj",
  "completo_proj",
  "link_proj",
  "imagem_proj_url",
  "date",
  "descricao_proj",
] as const;

export function parseCSV(csvText: string): ProjectFromCSV[] {
  // The file is a Google Sheets export and starts with a BOM; left in place it
  // would turn the first header into "﻿id_proj".
  const { data } = Papa.parse<Record<string, string>>(
    csvText.replace(/^﻿/, ""),
    { header: true, skipEmptyLines: true },
  );

  return data
    .filter((row) => row.nome_proj?.trim())
    .map((row) => ({
      id_proj: row.id_proj ?? "",
      nome_proj: row.nome_proj,
      tipo_proj: row.tipo_proj ?? "",
      completo_proj: row.completo_proj?.toLowerCase() === "true",
      link_proj: row.link_proj ?? "",
      imagem_proj_url: row.imagem_proj_url ?? "",
      date: row.date || "2023",
      descricao_proj: row.descricao_proj ?? "",
    }));
}

export function serializeProjects(projects: ProjectFromCSV[]): string {
  const rows = projects.map((project) => ({
    ...project,
    completo_proj: String(project.completo_proj),
  }));

  return (
    Papa.unparse(rows, {
      columns: [...PROJECT_COLUMNS],
      newline: "\n",
    }) + "\n"
  );
}
