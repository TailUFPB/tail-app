import React from "react";
import Image from "next/image";

interface WhoCardProps {
  name: string;
  link: string;
  photo: string;
}

const WhoCard: React.FC<WhoCardProps> = ({ name, link, photo }) => {
  return (
    <div>
      <div className=" w-20 h-20 md:w-28 md:h-28 rounded-full border-2 overflow-hidden group border-primary">
        <Image
          src={photo}
          alt={name}
          width={200}
          height={200}
          className="rounded-full transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      <p className="w-full mt-2 font-poppins text-sm text-center max-w-28">
        {name}
      </p>
    </div>
  );
};

export default WhoCard;
