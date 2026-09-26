"use client";

import { MinusCircle, PlusCircle } from "lucide-react";
import { OFFICIAL_CONTACT_LINKS } from "@/components/layout/Footer";
import { useT } from "@/providers/LanguageProvider";

const EMAIL_HREF = OFFICIAL_CONTACT_LINKS.find((link) =>
  link.href.startsWith("mailto:"),
)!.href;

export default function Faq() {
  const t = useT().selection;

  return (
    <div className="mx-auto max-w-[768px]">
      <div className="text-center">
        <h2 className="text-3xl font-bold tracking-[-0.02em] text-white lg:text-4xl">
          {t.faqTitle}
        </h2>
        <p className="mt-4 text-[17px] text-neutral-400">{t.faqDescription}</p>
      </div>

      <div className="mt-12 divide-y divide-white/10">
        {t.faq.map((item, i) => (
          <details
            key={item.q}
            open={i === 0}
            className="group py-6 first:pt-0"
          >
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 rounded-md text-[17px] font-medium text-white outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-bg [&::-webkit-details-marker]:hidden">
              {item.q}
              <PlusCircle
                size={22}
                strokeWidth={1.6}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-neutral-500 group-open:hidden"
              />
              <MinusCircle
                size={22}
                strokeWidth={1.6}
                aria-hidden="true"
                className="mt-0.5 hidden shrink-0 text-neutral-500 group-open:block"
              />
            </summary>
            <p className="mt-2 max-w-[62ch] pr-12 text-[16px] leading-relaxed text-neutral-400">
              {item.a}
            </p>
          </details>
        ))}
      </div>

      <div className="mt-16 rounded-2xl bg-white/[0.03] px-6 py-10 text-center outline outline-1 -outline-offset-1 outline-white/5">
        <h3 className="text-xl font-semibold text-white">{t.moreQuestions}</h3>
        <p className="mt-2 text-[16px] text-neutral-400">
          {t.moreQuestionsText}
        </p>
        <a
          href={EMAIL_HREF}
          className="mt-6 inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-[#06202b] transition-[transform,background-color] duration-150 hover:bg-[#4fd3fe] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {t.emailUs}
        </a>
      </div>
    </div>
  );
}
