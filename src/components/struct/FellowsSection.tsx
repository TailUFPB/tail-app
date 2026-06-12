import Section from "@/components/comp/Section";
import FellowCard from "@/components/struct/FellowCard";
import FELLOWS from "@/data/fellows.json";

export default function FellowsSection() {
  return (
    <Section
      secStyle="bg-fg"
      contStyle="flex flex-col px-8 pb-12 w-full justify-center items-center gap-6"
    >
      <h3 className="text-lg">Estudar Fellows</h3>
      <div className="flex justify-center flex-row gap-8 md:gap-12 flex-wrap">
        {FELLOWS.map((fellow, index) => (
          <FellowCard
            key={index}
            name={fellow.name}
            picture={fellow.picture}
            mock={fellow.mock}
          />
        ))}
      </div>
    </Section>
  );
}
