import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border font-mono uppercase tracking-[0.12em] whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "border-line bg-surface text-muted",
        outline: "border-line bg-transparent text-muted",
        accent: "border-accent/30 bg-accent/[0.08] text-accent",
        success: "border-success/25 bg-success/[0.08] text-success",
        info: "border-info/25 bg-info/[0.08] text-info",
        danger: "border-danger/25 bg-danger/[0.08] text-danger",
        solid: "border-transparent bg-accent text-[#0b0b0e]",
      },
      size: {
        sm: "px-2 py-0.5 text-[10px]",
        md: "px-2.5 py-1 text-[10px]",
        lg: "px-3 py-1.5 text-[11px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export interface BadgeProps
  extends React.ComponentProps<"span">,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
