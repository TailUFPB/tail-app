import React from "react";
import Section from "@/components/comp/Section";

interface AboutSectionProps {
  eyebrow: string;
  title: string;
  description: string;
  below?: React.ReactNode;
}

/* Tela 5 — conquistas: título à esquerda, parágrafo à direita, fellows abaixo. */
const AboutSection: React.FC<AboutSectionProps> = ({
  eyebrow,
  title,
  description,
  below = null,
}) => {
  return (
    <Section secStyle="bg-bg" contStyle="pt-[110px]">
      <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--head-cyan)]">
        {eyebrow}
      </span>

      <div className="grid grid-cols-1 items-start gap-12 pt-[38px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <h2 className="min-w-0 text-pretty text-[clamp(26px,2.9vw,38px)] font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--head-text)]">
          {title}
          <span className="text-[var(--head-cyan)]">.</span>
        </h2>
        <p className="min-w-0 text-pretty text-[15px] leading-[1.85] text-[var(--head-muted)]">
          {description}
        </p>
      </div>

      {below && <div className="mt-16">{below}</div>}
    </Section>
  );
};

export default AboutSection;
