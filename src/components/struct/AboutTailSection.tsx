"use client";

import Section from "@/components/comp/Section";
import { useT } from "@/providers/LanguageProvider";

/* Tela 2 — "Sobre a TAIL": texto longo à esquerda, três frentes à direita. */
export default function AboutTailSection() {
  const t = useT();
  /* Os textos dos tópicos estão em ordem inversa aos títulos no dicionário. */
  const cards = [t.topics.ai, t.topics.ml, t.topics.ds].map((title, i) => ({
    title,
    text: t.home.factsTopics[2 - i],
  }));

  return (
    <Section secStyle="bg-bg" contStyle="pt-24">
      <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--head-cyan)]">
        {t.home.aboutTail.eyebrow}
      </span>

      <div className="grid grid-cols-1 items-start gap-12 pt-[38px] lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)]">
        <div className="min-w-0">
          <h2 className="text-[clamp(30px,3.4vw,44px)] font-semibold leading-[1.1] tracking-[-0.035em] text-[var(--head-text)]">
            {t.home.aboutTail.title}
            <span className="text-[var(--head-cyan)]">.</span>
          </h2>
          <p className="mt-9 max-w-[560px] text-pretty text-[15.5px] leading-[1.85] text-[var(--head-muted)]">
            {t.home.aboutTail.description}
          </p>
        </div>

        <div className="grid min-w-0 gap-[30px]">
          {cards.map((card) => (
            <div key={card.title}>
              <p className="text-[22px] font-semibold tracking-[-0.045em] text-[var(--head-text)]">
                {card.title}
              </p>
              <p className="mt-2.5 text-[13px] leading-[1.75] text-[var(--head-muted)]">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
