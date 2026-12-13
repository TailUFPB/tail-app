import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export default function MainContainer({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("site-container", className)} {...props} />;
}
