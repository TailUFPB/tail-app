import type { Metadata } from "next";
import { fetchSelectionCycles } from "@/lib/selection";
import SelectionContent from "./SelectionContent";

export const metadata: Metadata = {
  title: "Selection process - TAIL",
  description:
    "How TAIL selects new members: application, notebook phase, group phase and interview.",
};

export const revalidate = 60;

export default async function SelectionPage() {
  const cycles = await fetchSelectionCycles();
  return <SelectionContent cycles={cycles} serverNow={Date.now()} />;
}
