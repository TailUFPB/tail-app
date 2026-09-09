import React from "react";
import { TrendingUp } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import CircleFig from "@/components/figures/CircleFig";

const topicCardVariants = cva("flex items-center gap-4", {
  variants: {
    variant: {
      horizontal: "flex-row w-[90%] mx-auto",
      vertical: "flex-col text-center w-full",
    },
  },
  defaultVariants: {
    variant: "horizontal",
  },
});

const topicCardTextVariants = cva("text-sm", {
  variants: {
    textVariant: {
      neutral: "text-neutral-300",
      semibold: "font-semibold",
    },
  },
  defaultVariants: {
    textVariant: "semibold",
  },
});

interface TopicCardProps
  extends VariantProps<typeof topicCardVariants> {
  icon?: React.ReactNode;
  topic?: string;
  textVariant?: "neutral" | "semibold";
}

const TopicCard: React.FC<TopicCardProps> = ({
  icon,
  topic,
  variant,
  textVariant,
}) => {
  return (
    <div className={topicCardVariants({ variant })}>
      <div
        aria-hidden="true"
        className="relative  hover:rotate-12 transition-all duration-200 hover:scale-110 text-text hover:text-primary"
      >
        <span className="absolute top-[3px] left-[3px] p-4 z-10">
          {icon ? icon : <TrendingUp size={24} />}
        </span>
        <CircleFig
          width="62"
          height="60"
        />
      </div>
      <p className={topicCardTextVariants({ textVariant })}>
        {topic || "Sucesso"}
      </p>
    </div>
  );
};

export default TopicCard;
