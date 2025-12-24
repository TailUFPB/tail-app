import Image from "next/image";
import Section from "@/components/comp/Section";

type ImageTextSectionProps = {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: "left" | "right";
  backgroundColor?: "bg-bg" | "bg-fg";
};

export default function ImageTextSection({
  title,
  description,
  image,
  imageAlt,
  imagePosition = "right",
  backgroundColor = "bg-bg",
}: ImageTextSectionProps) {
  return (
    <Section
      secStyle={backgroundColor}
      contStyle="flex flex-col lg:flex-row items-center justify-center gap-12 p-8 py-16 w-full max-w-7xl mx-auto"
    >
      <div
        className={`flex-1 space-y-6 ${
          imagePosition === "right" ? "lg:order-1" : "lg:order-2"
        }`}
      >
        <h2 className="text-4xl font-bold">{title}</h2>
        <p className="text-lg text-muted-foreground leading-relaxed">
          {description}
        </p>
      </div>

      <div
        className={`flex-1 relative w-full h-[300px] lg:h-[400px] ${
          imagePosition === "right" ? "lg:order-2" : "lg:order-1"
        }`}
      >
        <div className="relative w-full h-full rounded-lg overflow-hidden shadow-xl">
          <Image
            src={image}
            alt={imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </Section>
  );
}
