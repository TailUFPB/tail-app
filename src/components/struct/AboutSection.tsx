"use client";

import React from "react";
import Link from "next/link";
import Section from "@/components/comp/Section";
import { Button } from "@/components/ui/button";
import { useT } from "@/providers/LanguageProvider";

interface AboutSectionProps {
  title: string | React.ReactNode;
  description: string;
  children?: React.ReactNode;
  secStyle?: string;
  navLink?: string;
  contStyle?: string;
}

const AboutSection: React.FC<AboutSectionProps> = ({
  title,
  description,
  children = null,
  secStyle = "bg-surface",
  navLink = null,
  contStyle = "",
}) => {
  const t = useT();

  return (
    <Section
      secStyle={secStyle}
      contStyle={`section-space flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-12 ${contStyle}`}
    >
      <div className="min-w-0 flex-1">
        <h2 className="type-h2">{title}</h2>
        <p className="mt-3 max-w-prose text-muted-foreground">{description}</p>
        {navLink && (
          <Button asChild variant="outline" className="mt-6">
            <Link href={navLink}>{t.common.learnMore}</Link>
          </Button>
        )}
      </div>
      {children && <div className="w-full flex-1">{children}</div>}
    </Section>
  );
};

export default AboutSection;
