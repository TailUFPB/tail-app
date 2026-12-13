import type { Metadata } from "next";
import { selectionCycles } from "@/lib/selection";
import SelectionContent from "./SelectionContent";

export const metadata: Metadata = {
  title: "Selection process - TAIL",
  description:
    "How TAIL selects new members: initial screening, notebook phase, group phase and interview.",
};

// Re-render every minute so the first paint shows the right open/closed state.
export const revalidate = 60;

export default function SelectionPage() {
  return <SelectionContent cycles={selectionCycles} serverNow={Date.now()} />;
}
