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
  secStyle = "bg-fg",
  navLink = null,
  contStyle = "px-16 py-8 lg:p-12 lg:px-16 lg:gap-24",
}) => {
  const t = useT();

  return (
    <Section
      secStyle={secStyle}
      contStyle={`flex gap-8 rounded mb-4 flex-wrap justify-between
        lg:flex-nowrap lg:items-center ${contStyle}`}
    >
      <div className="lg:py-4">
        <h3 className="text-lg mb-3">{title}</h3>
        <p className="mb-2 text-neutral-400">{description}</p>
        {navLink && (
          <Link href={navLink}>
            <Button
              variant="outline"
              className="bg-fg text-neutral"
            >
              {t.common.learnMore}
            </Button>
          </Link>
        )}
      </div>
      {children && <div>{children}</div>}
    </Section>
  );
};

export default AboutSection;
