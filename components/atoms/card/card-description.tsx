import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export const CardDescription = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("text-sm text-muted-foreground", className)} {...props} />
  ),
);

CardDescription.displayName = "CardDescription";
