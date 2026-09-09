"use client";

import { Card } from "@/components/ui/card";
import { Users, FolderGit2, Award } from "lucide-react";
import { useCountAnimation } from "@/common/hooks/useCountAnimation";

type StatCardProps = {
  title?: string;
  description?: string;
  value?: string;
  label?: string;
  variant?: "achievement" | "metric";
};

export default function StatCard({
  title,
  description = "",
  value,
  label,
  variant = "achievement",
}: StatCardProps) {
  const numericValue = value ? parseInt(value.replace(/\D/g, "")) : 0;
  const suffix = value ? value.replace(/\d/g, "") : "";

  const { count, elementRef } = useCountAnimation(numericValue, 2000);

  const getIcon = () => {
    if (variant === "metric") {
      if (label?.toLowerCase().includes("enrollment")) {
        return <Users className="w-8 h-8" aria-hidden="true" />;
      }
      if (label?.toLowerCase().includes("member")) {
        return <Users className="w-8 h-8" aria-hidden="true" />;
      }
      if (label?.toLowerCase().includes("project")) {
        return <FolderGit2 className="w-8 h-8" aria-hidden="true" />;
      }
    }
    return <Award className="w-8 h-8" aria-hidden="true" />;
  };

  if (variant === "metric") {
    return (
      <Card
        ref={elementRef}
        className="p-6 flex flex-col items-center justify-center text-center h-full border-border hover:shadow-glow transition-all duration-300 border-none bg-fg"
      >
        <div className="mb-2">{getIcon()}</div>
        <p className="text-3xl font-bold mb-2">
          {count}
          {suffix}
        </p>
        <p className="text-sm text-muted-foreground uppercase tracking-wide">
          {label}
        </p>
      </Card>
    );
  }

  return (
    <Card className="p-6 flex flex-col items-center justify-center text-center h-full border-border hover:shadow-glow transition-all duration-300 border-none bg-fg">
      <div className="mb-1">
        <p className="text-3xl font-bold">1st</p>
      </div>
      <p className="text-md text-muted-foreground mb-2">{title}</p>
    </Card>
  );
}
