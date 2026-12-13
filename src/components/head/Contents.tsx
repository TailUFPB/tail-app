"use client";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown, List } from "lucide-react";
import { useT } from "@/providers/LanguageProvider";

// Modern UI accordion structure and motion, adapted to HEAD's article navigation.
export function Contents({
  headings,
}: {
  headings: { id: string; text: string; level: number }[];
}) {
  const t = useT();
  if (headings.length < 3) return null;
  return (
    <Accordion.Root type="single" collapsible className="mb-8 border-b">
      <Accordion.Item value="contents">
        <Accordion.Header asChild>
          <h2>
            <Accordion.Trigger className="type-label group flex w-full items-center gap-3 py-4 text-muted-foreground hover:text-primary">
              <List size={17} /> {t.blog.article.contents}{" "}
              <ChevronDown
                size={16}
                className="ml-auto transition-transform duration-base group-data-[state=open]:rotate-180"
              />
            </Accordion.Trigger>
          </h2>
        </Accordion.Header>
        <Accordion.Content className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
          <nav
            className="flex flex-col gap-2 pb-6 type-subtext"
            aria-label={t.blog.article.contentsNav}
          >
            {headings.map((heading) => (
              <a
                key={heading.id}
                href={`#${heading.id}`}
                className={
                  heading.level === 3
                    ? "pl-5 hover:text-primary"
                    : "hover:text-primary"
                }
              >
                {heading.text}
              </a>
            ))}
          </nav>
        </Accordion.Content>
      </Accordion.Item>
    </Accordion.Root>
  );
}
