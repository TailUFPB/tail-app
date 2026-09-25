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
    <Accordion.Root type="single" collapsible className="head-contents">
      <Accordion.Item value="contents">
        <Accordion.Header>
          <Accordion.Trigger className="head-contents-trigger">
            <List size={17} /> {t.blog.article.contents}{" "}
            <ChevronDown size={16} className="head-chevron" />
          </Accordion.Trigger>
        </Accordion.Header>
        <Accordion.Content className="head-contents-body">
          <nav aria-label={t.blog.article.contentsNav}>
            {headings.map((heading) => (
              <a
                key={heading.id}
                href={`#${heading.id}`}
                style={{ paddingLeft: heading.level === 3 ? 20 : 0 }}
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
