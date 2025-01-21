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
    <>
      <Section
        secStyle="bg-fg overflow-hidden relative"
        contStyle="flex p-12 justify-between rounded mb-4 gap-8 flex-wrap lg:flex-nowrap lg:py-16 lg:px-8"
      >
        <div className="px-8 lg:py-12 z-10">
          {title}
          <p className="mb-4 text-neutral-500 z-10">{description}</p>
        </div>
        <div className="hidden lg:block z-10">{children}</div>
        <BackgroundBeams className="z-[0]" />
      </Section>
    </>
  );
};

export default MainSection;
