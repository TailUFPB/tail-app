import React from "react";
import Section from "@/components/comp/Section";

interface TopicSectionProps {
  children: React.ReactNode;
}

const TopicSection: React.FC<TopicSectionProps> = ({ children }) => {
  return (
    <Section contStyle="section-space grid gap-8 lg:grid-cols-3">
      {children}
    </Section>
  );
};

export default TopicSection;
