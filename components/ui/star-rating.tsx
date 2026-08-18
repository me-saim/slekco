import { cn } from "@/lib/utils";
import { Star } from "lucide-react";

export function StarRating({
  rating,
  count,
  size = "sm",
}: {
  rating: number;
  count?: number;
  size?: "sm" | "md";
}) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center">
        {Array.from({ length: 5 }).map((_, index) => {
          const filled = index + 1 <= Math.round(rating);
          return (
            <Star
              key={index}
              className={cn(
                size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4",
                filled ? "fill-gold text-gold" : "fill-transparent text-border",
              )}
            />
          );
        })}
      </div>
      <span className="text-xs text-muted">
        {rating.toFixed(1)}
        {count != null ? ` · ${count}` : ""}
      </span>
    </div>
  );
}
