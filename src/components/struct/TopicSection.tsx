import React from "react";
import Section from "@/components/comp/Section";

interface TopicSectionProps {
  children: React.ReactNode;
}

const mountStyle = () => {
  const baseStyle =
    "flex flex-wrap gap-8 rounded mb-4 justify-between";

  const mobileStyle = "flex-col items-start p-4";

  const desktopStyle = "lg:flex-nowrap lg:flex-row lg:p-12";

  return `${baseStyle} ${mobileStyle} ${desktopStyle}`;
};

const TopicSection: React.FC<TopicSectionProps> = ({ children }) => {
  return (
    <Section
      secStyle="bg-bg"
      contStyle={mountStyle()}
    >
      {children}
    </Section>
  );
};

export default TopicSection;
