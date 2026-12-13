"use client";

import Image from "next/image";
import Section from "@/components/comp/Section";
import { Card } from "@/components/ui/card";
import { Heading } from "@/components/ui/typography";
import gallery from "@/data/gallery.json";
import { useLanguage } from "@/providers/LanguageProvider";

export default function GallerySection() {
  const { lang, t } = useLanguage();

  return (
    <Section secStyle="bg-surface" contStyle="section-space">
      <Heading as="h2" className="mb-6">
        {t.gallery.title}
      </Heading>
      <div className="grid gap-6 sm:grid-cols-2">
        {gallery.map(({ id, imageUrl, caption }) => (
          <Card key={id} className="overflow-hidden">
            <figure>
              <div className="relative aspect-video bg-muted">
                <Image
                  src={imageUrl}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 type-caption">{caption[lang]}</figcaption>
            </figure>
          </Card>
        ))}
      </div>
    </Section>
  );
}
