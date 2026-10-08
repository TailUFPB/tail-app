import type { Metadata } from "next";
import NotebookCatalog from "@/components/notebooks/NotebookCatalog";
export const metadata: Metadata = {
  title: "Notebooks para estudar | TAIL",
  description:
    "Explore as questões dos notebooks da TAIL por período e temática. Leia os enunciados e pratique no Colab.",
};
export default function Page() {
  return <NotebookCatalog />;
}
