import Section from "@/components/comp/Section";
import { Heading, Text } from "@/components/ui/typography";

export default function HeroSection({
  title,
  description,
  photo = false,
  children,
}: {
  title: React.ReactNode;
  description: string;
  photo?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <Section
      secStyle="relative isolate bg-surface"
      contStyle="section-space text-center"
    >
      {photo && (
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-tail-day-2025 bg-cover bg-center brightness-[0.25]"
        />
      )}
      <Heading as="h1" className="mx-auto max-w-4xl">
        {title}
      </Heading>
      <Text
        variant="large"
        className={photo ? "mt-3" : "mt-3 text-muted-foreground"}
      >
        {description}
      </Text>
      {children}
    </Section>
  );
}
