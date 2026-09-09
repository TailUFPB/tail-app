import React from "react";
import Section from "@/components/comp/Section";

interface HeroSectionProps {
  title: string | React.ReactNode;
  description: string;
  children?: React.ReactNode;
  backgroundStyle?: string;
  main?: boolean;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  title,
  description,
  children,
  backgroundStyle,
  main,
}) => {
  return (
    <Section
      secStyle={`relative`}
      contStyle={`flex flex-col text-center p-12 justify-between rounded ${
        main ? "lg:py-32" : "lg:py-16"
      } mb-4 gap-4 flex-wrap lg:flex-nowrap  lg:px-8`}
    >
      <div
        aria-hidden="true"
        className={`bg-cover bg-center ${backgroundStyle} absolute w-full h-full top-0 left-0 z-[0]`}
      ></div>
      <div className="z-[1]">
        {main ? (
          <h1 className="text-3xl font-bold">{title}</h1>
        ) : (
          <h2 className="text-3xl font-bold">{title}</h2>
        )}
        <p className="text-neutral-400">{description}</p>
        {children}
      </div>
    </Section>
  );
};

export default HeroSection;
