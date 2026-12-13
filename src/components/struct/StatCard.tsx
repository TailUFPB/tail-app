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
  value,
  label,
  variant = "achievement",
}: StatCardProps) {
  const numericValue = value ? parseInt(value.replace(/\D/g, "")) : 0;
  const suffix = value ? value.replace(/\d/g, "") : "";

  const { count, elementRef } = useCountAnimation(numericValue);

  const getIcon = () => {
    if (variant === "metric") {
      if (label?.toLowerCase().includes("enrollment")) {
        return <Users className="w-8 h-8" />;
      }
      if (label?.toLowerCase().includes("member")) {
        return <Users className="w-8 h-8" />;
      }
      if (label?.toLowerCase().includes("project")) {
        return <FolderGit2 className="w-8 h-8" />;
      }
    }
    return <Award className="w-8 h-8" />;
  };

  const metric = variant === "metric";
  return (
    <Card
      variant="flat"
      ref={metric ? elementRef : undefined}
      className="flex h-full flex-col items-center justify-center gap-2 p-6 text-center"
    >
      {metric && <div className="text-primary">{getIcon()}</div>}
      <p className="type-h2 tabular-nums">{metric ? count + suffix : "1st"}</p>
      <p className="type-subtext">{metric ? label : title}</p>
    </Card>
  );
}
