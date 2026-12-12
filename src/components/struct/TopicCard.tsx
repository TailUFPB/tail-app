import React from "react";
import { TrendingUp } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import CircleFig from "@/components/figures/CircleFig";

const topicCardVariants = cva("flex items-center gap-4", {
  variants: {
    variant: {
      horizontal: "flex-row",
      vertical: "flex-col text-center w-full",
    },
  },
  defaultVariants: {
    variant: "horizontal",
  },
});

const topicCardTextVariants = cva("", {
  variants: {
    textVariant: {
      neutral: "type-subtext",
      semibold: "type-h6",
    },
  },
  defaultVariants: {
    textVariant: "semibold",
  },
});

interface TopicCardProps extends VariantProps<typeof topicCardVariants> {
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
      <div className="relative shrink-0 transition-colors hover:text-primary">
        <span className="absolute inset-0 grid place-items-center z-10">
          {icon ? icon : <TrendingUp size={24} />}
        </span>
        <CircleFig width="62" height="60" />
      </div>
      <p className={topicCardTextVariants({ textVariant })}>
        {topic || "Sucesso"}
      </p>
    </div>
  );
};

export default TopicCard;
