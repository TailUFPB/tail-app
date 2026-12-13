import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const headings = {
  display: "type-display",
  h1: "type-h1",
  h2: "type-h2",
  h3: "type-h3",
  h4: "type-h4",
  h5: "type-h5",
  h6: "type-h6",
};
const text = {
  large: "type-large",
  body: "type-body",
  small: "type-small",
  subtext: "type-subtext",
  muted: "type-muted",
  caption: "type-caption",
  helper: "type-helper",
  error: "type-error",
  eyebrow: "type-eyebrow",
  label: "type-label",
};

type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  as: Exclude<keyof typeof headings, "display">;
  variant?: keyof typeof headings;
};
export function Heading({
  as: Tag,
  variant = Tag,
  className,
  ...props
}: HeadingProps) {
  return <Tag className={cn(headings[variant], className)} {...props} />;
}

type TextProps = HTMLAttributes<HTMLElement> & {
  as?: "p" | "span" | "small";
  variant?: keyof typeof text;
};
export function Text({
  as: Tag = "p",
  variant = "body",
  className,
  ...props
}: TextProps) {
  return <Tag className={cn(text[variant], className)} {...props} />;
}
