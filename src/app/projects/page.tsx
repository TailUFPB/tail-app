import { promises as fs } from "fs";
import path from "path";

import { parseCSV } from "@/common/lib/parse-csv";
import ProjectsPageContent from "./ProjectsPageContent";

export default async function Page() {
  const csvPath = path.join(
    process.cwd(),
    "src",
    "data",
    "projects.csv",
  );
  const csvContent = await fs.readFile(csvPath, "utf-8");
  const allProjects = parseCSV(csvContent);

  return <ProjectsPageContent projects={allProjects} />;
}
