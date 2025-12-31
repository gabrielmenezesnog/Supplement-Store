import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

type RatingProps = {
  value: number;
  max?: number;
};

export function Rating({ value, max = 5 }: RatingProps) {
  const filled = Math.round(value);
  return (
    <div className="flex items-center gap-1 text-amber-500">
      {Array.from({ length: max }).map((_, index) => (
        <Star key={index} className={cn("h-4 w-4", index < filled ? "fill-amber-500" : "fill-muted stroke-muted-foreground")} />
      ))}
      <span className="text-xs text-muted-foreground">({value.toFixed(1)})</span>
    </div>
  );
}
