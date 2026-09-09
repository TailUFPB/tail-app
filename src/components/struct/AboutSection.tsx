import React from "react";
import Link from "next/link";
import Section from "@/components/comp/Section";
import { Button } from "@/components/ui/button";

interface AboutSectionProps {
  title: string | React.ReactNode;
  description: string;
  children?: React.ReactNode;
  secStyle?: string;
  navLink?: string;
}

const AboutSection: React.FC<AboutSectionProps> = ({
  title,
  description,
  children = null,
  secStyle = "bg-fg",
  navLink = null,
}) => {
  return (
    <Section
      secStyle={secStyle}
      contStyle="flex px-16 py-8 lg:p-12 gap-8 rounded mb-4
        flex-wrap lg:px-16 justify-between
        lg:flex-nowrap lg:items-center lg:gap-24"
    >
      <div className="lg:py-4">
        <h2 className="text-lg mb-3">{title}</h2>
        <p className="mb-2 text-neutral-400">{description}</p>
        {navLink && (
          <Link href={navLink}>
            <Button
              variant="outline"
              className="bg-fg text-neutral-200"
            >
              Saiba mais
            </Button>
          </Link>
        )}
      </div>
      {children && <div>{children}</div>}
    </Section>
  );
};

export default AboutSection;
