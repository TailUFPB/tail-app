import React from "react";
import Section from "@/components/comp/Section";

interface AboutSectionProps {
  title: string | React.ReactNode;
  description: string;
  children: React.ReactNode;
  secStyle?: string;
}

const AboutSection: React.FC<AboutSectionProps> = ({
  title,
  description,
  children,
  secStyle = "bg-fg",
}) => {
  return (
    <Section
      secStyle={secStyle}
      contStyle="flex px-12 py-8 lg:p-12 gap-8 rounded mb-4
        flex-wrap lg:px-10 justify-between
        lg:flex-nowrap lg:items-center lg:gap-24"
    >
      <div className="lg:py-4">
        <h3 className="text-lg mb-3">{title}</h3>
        <p className="mb-4 text-neutral-400">{description}</p>
      </div>
      <div>{children}</div>
    </Section>
  );
};

export default AboutSection;
