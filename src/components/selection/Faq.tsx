"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MinusCircle, PlusCircle } from "lucide-react";
import { OFFICIAL_CONTACT_LINKS } from "@/components/layout/Footer";
import { useT } from "@/providers/LanguageProvider";

const EMAIL_HREF = OFFICIAL_CONTACT_LINKS.find((link) =>
  link.href.startsWith("mailto:"),
)!.href;

export default function Faq() {
  const t = useT().selection;

  return (
    <div className="mx-auto max-w-reading">
      <div className="text-center">
        <h2 className="type-h2">{t.faqTitle}</h2>
        <p className="mt-3 type-large text-muted-foreground">
          {t.faqDescription}
        </p>
      </div>

      <div className="mt-12 divide-y divide-border">
        {t.faq.map((item) => (
          <details key={item.q} className="group py-6 first:pt-0">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 rounded-md type-h5 [&::-webkit-details-marker]:hidden">
              {item.q}
              <PlusCircle
                size={22}
                strokeWidth={1.6}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-muted-foreground group-open:hidden"
              />
              <MinusCircle
                size={22}
                strokeWidth={1.6}
                aria-hidden="true"
                className="mt-0.5 hidden shrink-0 text-muted-foreground group-open:block"
              />
            </summary>
            <p className="mt-2 max-w-[62ch] pr-12 type-muted">{item.a}</p>
          </details>
        ))}
      </div>

      <Card variant="flat" className="mt-12 p-6 text-center">
        <h3 className="type-h4">{t.moreQuestions}</h3>
        <p className="mt-3 type-muted">{t.moreQuestionsText}</p>
        <Button asChild className="mt-6">
          <a href={EMAIL_HREF}>{t.emailUs}</a>
        </Button>
      </Card>
    </div>
  );
}
