"use client";

import MainSection from "@/components/struct/MainSection";
import AboutTailSection from "@/components/struct/AboutTailSection";
import AreasSection from "@/components/struct/AreasSection";
import AboutSection from "@/components/struct/AboutSection";
import FellowsSection from "@/components/struct/FellowsSection";
import LinksSection from "@/components/struct/LinksSection";

import { useT } from "@/providers/LanguageProvider";

export default function HomeContent({
  latestStories,
}: {
  latestStories: React.ReactNode;
}) {
  const t = useT();

  return (
    <main className="head-scope flex w-full flex-col">
      {/* Tela 1 — hero + números */}
      <MainSection />

      {/* Tela 2 — sobre a TAIL */}
      <AboutTailSection />

      {/* Tela 3 — áreas de pesquisa */}
      <AreasSection />

      {/* Tela 4 — HEAD */}
      {latestStories}

      {/* Tela 5 — conquistas + fellows */}
      <AboutSection
        eyebrow={t.home.excellence.eyebrow}
        title={t.home.excellence.title}
        description={t.home.excellence.description}
        below={<FellowsSection />}
      />

      {/* Tela 6 — vínculos */}
      <LinksSection />
    </main>
  );
}
