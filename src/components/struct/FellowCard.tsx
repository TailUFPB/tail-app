import React from "react";
import Image from "next/image";

interface FellowCardProps {
  name: string;
  picture?: string;
  mock?: boolean;
}

const FellowCard: React.FC<FellowCardProps> = ({ name, picture, mock }) => {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex flex-col items-center">
      <div className="relative group hover:scale-105 transition-transform duration-300">
        <div className="rounded-full p-[2.5px] md:p-[3px] hover:shadow-glow bg-[conic-gradient(from_0deg,#F5C518_0deg_120deg,#4ECAE0_120deg_240deg,#6BC04A_240deg_360deg)]">
          <div className="relative w-16 h-16 md:w-28 md:h-28 rounded-full overflow-hidden bg-fg">
            {mock || !picture ? (
              <div className="w-full h-full flex items-center justify-center bg-primary/20 text-sm md:text-lg font-semibold text-primary">
                {initials}
              </div>
            ) : (
              <Image
                src={picture}
                alt={name}
                fill
                sizes="(max-width: 768px) 64px, 112px"
                className="object-cover object-center"
              />
            )}
          </div>
        </div>
        <div className="absolute -bottom-0.5 -right-0.5 md:bottom-0 md:right-0 w-[25px] h-[25px] md:w-[35px] md:h-[35px] rounded-full overflow-hidden">
          <Image
            src="/estudar-logo.jpeg"
            alt="Fundação Estudar"
            width={35}
            height={35}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <p className="mt-2 font-poppins text-xs md:text-sm text-center w-24 text-neutral-400">
        {name}
      </p>
    </div>
  );
};

export default FellowCard;
