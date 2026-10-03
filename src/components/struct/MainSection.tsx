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
        contStyle="flex py-10 px-6 sm:px-8 lg:py-12 lg:px-8 justify-between rounded mb-4 gap-8 flex-wrap lg:flex-nowrap items-center min-h-[640px] lg:min-h-[460px]"
      >
        <div className="flex-1 min-w-0 max-w-2xl px-2 lg:px-6 z-10 flex flex-col justify-center min-h-[190px] sm:min-h-[210px] lg:min-h-[400px]">
          <div className="min-h-[105px] sm:min-h-[115px] lg:min-h-[170px] flex flex-col justify-center mb-2">
            {title}
          </div>
          <div className="min-h-[60px] sm:min-h-[64px] lg:min-h-[80px] flex items-start">
            <p className="text-sm sm:text-base text-neutral-400 z-10 leading-relaxed">{description}</p>
          </div>
        </div>
        <div className="w-full lg:w-[480px] shrink-0 flex justify-center items-center z-10 min-h-[360px] lg:min-h-[400px]">
          {children}
        </div>
        <BackgroundBeams className="z-[0]" />
      </Section>
    </>
  );
};

export default MainSection;
