import type { ReactNode } from "react";
import { Heading, Text } from "./typography";
import { cn } from "@/lib/utils";

export function EmptyState({
  title,
  description,
  children,
  as = "h2",
  variant = "default",
  className,
}: {
  title: string;
  description?: string;
  children?: ReactNode;
  as?: "h1" | "h2" | "h3";
  variant?: "default" | "search" | "error";
  className?: string;
}) {
  return (
    <div
      role={
        variant === "error"
          ? "alert"
          : variant === "search"
            ? "status"
            : undefined
      }
      className={cn(
        "flex flex-col items-center gap-3 rounded-lg border border-dashed px-6 py-12 text-center",
        className,
      )}
    >
      <Heading as={as} variant="h3">
        {title}
      </Heading>
      {description && (
        <Text variant="muted" className="max-w-prose">
          {description}
        </Text>
      )}
      {children}
    </div>
  );
}
