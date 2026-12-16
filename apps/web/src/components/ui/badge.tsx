import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/** Mono labels only — no rainbow category colors */
const badgeVariants = cva(
  "inline-flex items-center rounded-sm border border-line px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ink-faint",
  {
    variants: {
      variant: {
        default: "border-line text-ink-muted",
        secondary: "border-line text-ink-faint",
        outline: "border-line text-ink-faint",
        skill: "border-line text-ink-faint",
        mcp: "border-line text-ink-faint",
        rule: "border-line text-ink-faint",
        bundle: "border-line text-ink-faint",
        directory: "border-line text-ink-faint",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
