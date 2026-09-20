import React from "react";
import AvatarImage from "@/components/struct/AvatarImage";

interface WhoCardProps {
  name: string;
  link: string;
  photo: string;
}

const WhoCard: React.FC<WhoCardProps> = ({ name, link, photo }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="w-16 h-16 md:w-28 md:h-28 rounded-full border-2 overflow-hidden group border-primary hover:shadow-glow hover:scale-105 transition-transform duration-300">
        <AvatarImage
          src={photo}
          alt={name}
          width={200}
          height={200}
          className="h-full w-full rounded-full object-cover transition-transform duration-300"
        />
      </div>

      <p className=" mt-2 font-poppins text-xs md:text-sm text-center w-20 text-neutral-400">
        {name}
      </p>
    </div>
  );
};

export default WhoCard;
