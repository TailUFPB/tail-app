/**
 * Import project registrations from the "[TAIL] Registro de Projetos" Google Form
 * export into src/data/projects.csv.
 *
 *     npm run import-projects -- "<forms-export.csv>" [--dry-run]
 *
 * Existing projects are matched by name and never overwritten except for the
 * fields listed in COMPLETION, so re-running is safe.
 *
 * Everything that changes between rotations lives in the CONFIG block below.
 */
import { promises as fs } from "fs";
import path from "path";
import Papa from "papaparse";

import {
  parseCSV,
  serializeProjects,
  type ProjectFromCSV,
} from "../src/common/lib/parse-csv";
import {
  driveThumbnailUrl,
  extractDriveFileId,
} from "../src/common/lib/project-image";

// ---------------------------------------------------------------- CONFIG ----

/** Form question -> project field. */
const FORM_FIELDS = {
  tipo: "Diretoria:",
  nome: "Nome do Projeto",
  descricao: "Descreva o projeto em um parágrafo",
  ano: "Ano:",
  link: "Link para Repo ou Outro:",
  imagens: "Imagens para divulgação:",
} as const;

/** Directorate label -> the `tipo_proj` code used in the CSV. */
const TYPE_MAP: Record<string, string> = {
  CV: "CV",
  NLP: "NLP",
  DATA: "DATA",
  MUSIC: "MUSIC",
  BIO: "BIO",
  "EDU (Trainee)": "EDU",
};

/**
 * Test submissions and duplicates that must never reach the site. SenteAI is
 * the same project as "Mapeamento Háptico para Acessibilidade Musical".
 */
const SKIP_NAMES = ["Teste de forms", "SenteAI"];

/**
 * The form does not ask whether a project is finished, so imports default to
 * false and the answer is recorded here, per project. Listed rather than
 * defaulted to true because the next rotation will not necessarily be all
 * finished. Applied to existing rows too, so a re-run updates them in place.
 *
 * 2025/2026: confirmed finished by the directors.
 */
const COMPLETION: Record<string, boolean> = {
  imobiliARIA: true,
  "medway-analytics-api": true,
  "Mapeamento Háptico para Acessibilidade Musical": true,
  "Invoice Data Normalizer": true,
  "Detecção Automática de Estatísticas para vídeos de Basquete Amador": true,
  "Trainees 2026.1": true,
  FiscalIA: true,
  "Evolução de Classificadores Especializados: Continuidade e Expansão da Pesquisa de Doutorado em Oncologia Multimodal":
    true,
  "Refino Tecidual na Classificação de mutações missense associadas ao câncer: Foco em Brca e Coad":
    true,
  PAUTA: true,
  InterAI: true,
  "Automação na Construção de Datasets de Emoções em Português: Uma Abordagem Baseada em LLMs.":
    true,
  "API para acompanhamento dos alunos Medway": true,
};

/** Answers that pack several URLs into one field. Keyed by project name. */
const LINK_OVERRIDES: Record<string, string> = {
  InterAI: "https://github.com/TailUFPB/Trainees_InterAI_2026.1",
};

/**
 * Project name -> image, for submissions whose upload is not usable. An empty
 * string means "no image", which renders the neutral placeholder card. Applied
 * to existing rows too, so a re-run does not bring a rejected upload back.
 */
const IMAGE_OVERRIDES: Record<string, string> = {
  // Both teams uploaded the same unrelated stock screenshot.
  PAUTA: "",
  InterAI: "",
};

// ------------------------------------------------------------- normalize ----

// Same resolution the page uses; npm scripts run from the project root.
const PROJECTS_CSV = path.join(process.cwd(), "src", "data", "projects.csv");

/** Lowercase, unaccented, whitespace-collapsed name used to match duplicates. */
function nameKey(name: string): string {
  return name
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeLink(raw: string, projectName: string): string {
  const override = LINK_OVERRIDES[projectName];
  if (override) return override;

  const value = raw.trim();
  // "a", "*" and free text like "meu github" are all ways people said "none".
  return /^https?:\/\//i.test(value) ? value : "";
}

/** First uploaded image, rewritten to the thumbnail form the site renders. */
function normalizeImage(raw: string, projectName: string): string {
  const override = IMAGE_OVERRIDES[projectName];
  if (override !== undefined) return override;

  const first = raw.split(";")[0]?.trim();
  if (!first) return "";

  const fileId = extractDriveFileId(first);
  return fileId ? driveThumbnailUrl(fileId) : first;
}

function normalizeType(raw: string, projectName: string): string {
  const mapped = TYPE_MAP[raw.trim()];
  if (!mapped) {
    throw new Error(
      `Unknown directorate "${raw}" on "${projectName}". ` +
        "Add it to TYPE_MAP in scripts/import-projects.ts.",
    );
  }
  return mapped;
}

function toProject(row: Record<string, string>): ProjectFromCSV {
  const nome = row[FORM_FIELDS.nome].trim();

  return {
    id_proj: crypto.randomUUID(),
    nome_proj: nome,
    tipo_proj: normalizeType(row[FORM_FIELDS.tipo] ?? "", nome),
    completo_proj: COMPLETION[nome] ?? false,
    link_proj: normalizeLink(row[FORM_FIELDS.link] ?? "", nome),
    imagem_proj_url: normalizeImage(row[FORM_FIELDS.imagens] ?? "", nome),
    date: (row[FORM_FIELDS.ano] ?? "").trim(),
    descricao_proj: (row[FORM_FIELDS.descricao] ?? "").trim(),
  };
}

// ------------------------------------------------------------------ main ----

function tally(projects: ProjectFromCSV[], key: "tipo_proj" | "date") {
  const counts = new Map<string, number>();
  for (const project of projects) {
    counts.set(project[key], (counts.get(project[key]) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([value, count]) => `${value} ${count}`)
    .join(", ");
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");
  const exportPath = args.find((arg) => !arg.startsWith("--"));

  if (!exportPath) {
    throw new Error(
      'Usage: npm run import-projects -- "<forms-export.csv>" [--dry-run]',
    );
  }

  const existing = parseCSV(await fs.readFile(PROJECTS_CSV, "utf-8"));
  const { data: responses } = Papa.parse<Record<string, string>>(
    (await fs.readFile(exportPath, "utf-8")).replace(/^﻿/, ""),
    { header: true, skipEmptyLines: true },
  );

  const missingColumns = Object.values(FORM_FIELDS).filter(
    (column) => !(column in (responses[0] ?? {})),
  );
  if (missingColumns.length) {
    throw new Error(
      `Export is missing expected columns: ${missingColumns.join(", ")}. ` +
        "The form questions changed; update FORM_FIELDS.",
    );
  }

  const skipped: string[] = [];
  const duplicates: string[] = [];
  const added: ProjectFromCSV[] = [];
  const seen = new Set(existing.map((project) => nameKey(project.nome_proj)));

  for (const row of responses) {
    const nome = (row[FORM_FIELDS.nome] ?? "").trim();
    if (!nome) continue;

    if (SKIP_NAMES.includes(nome)) {
      skipped.push(nome);
      continue;
    }
    if (seen.has(nameKey(nome))) {
      duplicates.push(nome);
      continue;
    }

    added.push(toProject(row));
    seen.add(nameKey(nome));
  }

  // Applied to every row so editing the override maps later updates the rows
  // that are already in the base, which the dedupe above would otherwise skip.
  const merged = [...existing, ...added].map((project) => ({
    ...project,
    completo_proj: COMPLETION[project.nome_proj] ?? project.completo_proj,
    imagem_proj_url:
      IMAGE_OVERRIDES[project.nome_proj] ?? project.imagem_proj_url,
  }));

  const restated = existing.filter((project) => {
    const completion = COMPLETION[project.nome_proj];
    const image = IMAGE_OVERRIDES[project.nome_proj];
    return (
      (completion !== undefined && completion !== project.completo_proj) ||
      (image !== undefined && image !== project.imagem_proj_url)
    );
  });

  console.log(`Read ${existing.length} existing, ${responses.length} responses`);
  console.log(`  skipped (test rows): ${skipped.length} ${skipped.join(", ")}`);
  console.log(
    `  skipped (already in base): ${duplicates.length} ${duplicates.join(", ")}`,
  );
  console.log(
    `  existing rows updated by overrides: ${restated.length}` +
      (restated.length
        ? ` (${restated.map((p) => p.nome_proj).join(", ")})`
        : ""),
  );
  console.log(`  added: ${added.length}`);
  for (const project of added) {
    const flags = [
      project.imagem_proj_url ? "" : "no-image",
      project.link_proj ? "" : "no-link",
    ].filter(Boolean);
    console.log(
      `    [${project.tipo_proj}] ${project.date} ${project.nome_proj}` +
        (flags.length ? `  (${flags.join(", ")})` : ""),
    );
  }
  console.log(`  by type: ${tally(added, "tipo_proj")}`);
  console.log(`  by year: ${tally(added, "date")}`);
  console.log(`Total after import: ${merged.length}`);

  if (dryRun) {
    console.log("\n--dry-run: nothing written.");
    return;
  }

  await fs.writeFile(PROJECTS_CSV, serializeProjects(merged), "utf-8");
  console.log(`\nWrote ${path.relative(process.cwd(), PROJECTS_CSV)}`);
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
