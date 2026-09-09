"use client";

import { useState } from "react";
import Section from "@/components/comp/Section";
import WhoCard from "@/components/struct/WhoCard";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type TeamMember = {
  name: string;
  link: string;
  picture: string;
};

type CycleData = {
  [year: string]: {
    presidence: TeamMember[];
    directors: TeamMember[];
  };
};

type CycleTeamSectionProps = {
  cycleData: CycleData;
  availableCycles: string[];
  defaultCycle?: string;
};

export default function CycleTeamSection({
  cycleData,
  availableCycles,
  defaultCycle,
}: CycleTeamSectionProps) {
  const [selectedCycle, setSelectedCycle] = useState(
    defaultCycle || availableCycles[0],
  );

  const currentData = cycleData[selectedCycle];

  return (
    <Section contStyle="flex flex-col p-8 pt-4 w-full justify-center items-center gap-6">
      <div className="flex items-center gap-4 mb-4">
        <label
          id="cycle-select-label"
          className="text-xs font-normal"
        >
          Select Cycle:
        </label>
        <Select
          value={selectedCycle}
          onValueChange={setSelectedCycle}
        >
          <SelectTrigger
            aria-labelledby="cycle-select-label"
            className="w-[180px]"
          >
            <SelectValue placeholder="Select year" />
          </SelectTrigger>
          <SelectContent>
            {availableCycles.map((cycle) => (
              <SelectItem
                key={cycle}
                value={cycle}
              >
                {cycle}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <h2 className="text-lg">Presidence</h2>
      <div className="flex justify-center flex-row gap-12 flex-wrap">
        {currentData?.presidence.map((member, index) => (
          <WhoCard
            key={index}
            name={member.name}
            link={member.link}
            photo={member.picture}
          />
        ))}
      </div>

      <h2 className="text-lg mt-8">Directors</h2>
      <div className="flex justify-center flex-row gap-12 max-w-[800px] flex-wrap">
        {currentData?.directors.map((member, index) => (
          <WhoCard
            key={index}
            name={member.name}
            link={member.link}
            photo={member.picture}
          />
        ))}
      </div>
    </Section>
  );
}
