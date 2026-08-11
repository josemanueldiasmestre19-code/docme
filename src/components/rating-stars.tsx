import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function RatingStars({
  rating,
  size = 14,
  className,
}: {
  rating: number;
  size?: number;
  className?: string;
}) {
  const rounded = Math.round(rating * 2) / 2;

  return (
    <div className={cn("flex items-center gap-0.5", className)} role="img" aria-label={`${rating.toFixed(1)} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i + 1 <= rounded;
        const half = !filled && i + 0.5 === rounded;
        return (
          <span key={i} className="relative inline-flex" style={{ width: size, height: size }}>
            <Star aria-hidden width={size} height={size} className="absolute inset-0 text-border" />
            {(filled || half) && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: half ? "50%" : "100%" }}
              >
                <Star
                  aria-hidden
                  width={size}
                  height={size}
                  className="fill-brand-accent text-brand-accent"
                />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}
