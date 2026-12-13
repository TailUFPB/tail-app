import React from "react";
import Section from "@/components/comp/Section";
import { BackgroundBeams } from "../ui/background-beams";

interface MainSectionProps {
  title: string | React.ReactNode;
  description: string;
  children: React.ReactNode;
}

const MainSection: React.FC<MainSectionProps> = ({
  title,
  description,
  children,
}) => {
  return (
    <Section
      secStyle="bg-surface overflow-hidden relative"
      contStyle="section-space flex items-center justify-between gap-8"
    >
      <div className="z-10 min-w-0 max-w-xl">
        {title}
        <p className="mt-3 type-large text-muted-foreground">{description}</p>
      </div>
      <div className="hidden shrink-0 lg:block z-10">{children}</div>
      <BackgroundBeams className="z-0 motion-reduce:hidden" />
    </Section>
  );
};

export default MainSection;
