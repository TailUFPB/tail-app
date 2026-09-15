import React from "react";
import Image from "next/image";

interface FellowCardProps {
  name: string;
  picture: string;
}

const FellowCard: React.FC<FellowCardProps> = ({ name, picture }) => {
  return (
    <div className="group flex min-w-0 flex-col items-center gap-2.5">
      <div className="relative aspect-square w-full overflow-hidden rounded-full bg-[#1c1e1f]">
        <Image
          src={picture}
          alt={name}
          fill
          sizes="(max-width: 768px) 25vw, 120px"
          className="object-cover object-center grayscale-[0.45] transition duration-300 ease-out group-hover:grayscale-0"
        />
      </div>

      <span className="text-center text-[11.5px] leading-[1.35] text-[var(--head-muted)] transition-colors duration-300 group-hover:text-[var(--head-text)]">
        {name}
      </span>
    </div>
  );
};

export default FellowCard;
