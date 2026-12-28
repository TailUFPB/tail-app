import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "type-button inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-center transition-[color,background-color,border-color,transform] motion-safe:active:scale-[0.98] disabled:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary/90 active:bg-primary/80",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 active:bg-destructive/80",
        outline:
          "border border-input text-foreground hover:bg-surface-hover active:border-primary aria-expanded:border-primary aria-pressed:border-primary aria-pressed:text-primary",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-border active:text-primary",
        ghost:
          "text-muted-foreground hover:bg-surface-hover hover:text-foreground active:text-primary aria-pressed:bg-surface-hover aria-pressed:text-foreground",
        link: "type-link active:opacity-80",
      },
      size: {
        default: "min-h-control px-4 py-2",
        sm: "min-h-control-sm px-3 py-2",
        lg: "min-h-control-lg px-6 py-3",
        icon: "size-control",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);
export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
