import React from "react";
import Image from "next/image";
import AvatarImage from "@/components/struct/AvatarImage";

interface FellowCardProps {
  name: string;
  picture: string;
}

const FellowCard: React.FC<FellowCardProps> = ({ name, picture }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="relative group hover:scale-105 transition-transform duration-300">
        <div className="rounded-full p-[2px] md:p-[2.5px] hover:shadow-glow bg-[conic-gradient(from_0deg,#F5C518_0deg_120deg,#4ECAE0_120deg_240deg,#6BC04A_240deg_360deg)]">
          <div className="relative w-[51px] h-[51px] md:w-[90px] md:h-[90px] rounded-full overflow-hidden bg-fg">
            <AvatarImage
              src={picture}
              alt={name}
              fill
              className="object-cover object-center"
            />
          </div>
        </div>
        <div className="absolute -bottom-0.5 -right-0.5 md:bottom-0 md:right-0 w-5 h-5 md:w-7 md:h-7 rounded-full overflow-hidden">
          <Image
            src="/estudar-logo.jpeg"
            alt="Fundação Estudar"
            width={28}
            height={28}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <p className="mt-2 font-poppins text-[10px] md:text-xs text-center w-20 text-neutral-400">
        {name}
      </p>
    </div>
  );
};

export default FellowCard;
