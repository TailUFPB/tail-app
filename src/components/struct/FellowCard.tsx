import React from "react";
import Image from "next/image";

interface FellowCardProps {
  name: string;
  picture: string;
}

const FellowCard: React.FC<FellowCardProps> = ({ name, picture }) => {
  return (
    <div className="group flex min-w-0 flex-col items-center gap-2">
      <div className="relative aspect-square w-4/5 overflow-hidden rounded-full bg-muted">
        <Image
          src={picture}
          alt={name}
          fill
          sizes="(max-width: 768px) 20vw, 96px"
          className="object-cover object-center grayscale-[0.45] transition duration-slow ease-out group-hover:grayscale-0"
        />
      </div>

      <span className="text-center type-helper break-words transition-colors group-hover:text-foreground">
        {name}
      </span>
    </div>
  );
};

export default FellowCard;
