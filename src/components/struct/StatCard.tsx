import { Card } from "@/components/ui/card";
import { Trophy, Users, FolderGit2, Award } from "lucide-react";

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

  if (variant === "metric") {
    return (
      <Card className="p-6 flex flex-col items-center justify-center text-center h-full border-border hover:shadow-lg transition-all duration-300 border-none bg-fg">
        <div className="mb-2">{getIcon()}</div>
        <h3 className="text-3xl font-bold mb-2">{value}</h3>
        <p className="text-sm text-muted-foreground uppercase tracking-wide">
          {label}
        </p>
      </Card>
    );
  }

  return (
    <Card className="p-6 flex flex-col items-center justify-center text-center h-full border-border hover:shadow-lg transition-all duration-300 border-none bg-fg">
      <div className="mb-1">
        {/* <Trophy className="w-10 h-10" /> */}
        <h3 className="text-3xl font-bold">1st</h3>
      </div>
      <h3 className="text-md text-muted-foreground mb-2">{title}</h3>
      {/* <p className="text-sm text-muted-foreground">{description}</p> */}
    </Card>
  );
}
