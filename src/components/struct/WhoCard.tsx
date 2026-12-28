import React from "react";
import { resolveTeamPhoto } from "@/common/lib/team-photo";
import AvatarImage from "@/components/struct/AvatarImage";

interface WhoCardProps {
  name: string;
  link: string;
  photo: string;
}

const WhoCard: React.FC<WhoCardProps> = ({ name, link, photo }) => {
  return (
    <div className="flex w-20 flex-col items-center md:w-28">
      <div className="w-16 h-16 md:w-28 md:h-28 rounded-full border overflow-hidden border-border">
        <AvatarImage
          src={resolveTeamPhoto(photo)}
          alt={name}
          width={200}
          height={200}
          className="h-full w-full rounded-full object-cover"
        />
      </div>

      <p className="mt-2 type-subtext w-full break-words text-center">{name}</p>
    </div>
  );
};

export default WhoCard;
