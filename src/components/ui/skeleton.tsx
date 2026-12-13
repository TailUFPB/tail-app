import { cn } from "@/lib/utils";

export function Skeleton({
  variant = "block",
  className,
}: {
  variant?: "block" | "text" | "circle";
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "bg-muted motion-safe:animate-pulse",
        {
          text: "h-5 w-2/3 rounded-sm",
          block: "h-64 w-full rounded-lg",
          circle: "size-12 rounded-full",
        }[variant],
        className,
      )}
    />
  );
}
