import { RatingStars } from "@/components/rating-stars";
import { formatDate } from "@/lib/format";
import type { Review } from "@/generated/prisma/client";

export function ReviewList({ reviews, average }: { reviews: Review[]; average: number }) {
  if (reviews.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        No reviews yet for this template.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <p className="font-display text-4xl font-medium text-foreground">{average.toFixed(1)}</p>
        <div>
          <RatingStars rating={average} size={16} />
          <p className="mt-1 text-sm text-muted-foreground">
            Based on {reviews.length} review{reviews.length === 1 ? "" : "s"}
          </p>
        </div>
      </div>

      <ul className="flex flex-col gap-6">
        {reviews.map((review) => (
          <li key={review.id} className="border-t border-border pt-6 first:border-t-0 first:pt-0">
            <div className="mb-2 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-foreground">{review.authorName}</p>
                <p className="text-xs text-muted-foreground">{review.authorRole}</p>
              </div>
              <p className="shrink-0 text-xs text-muted-foreground">{formatDate(review.createdAt)}</p>
            </div>
            <RatingStars rating={review.rating} />
            <p className="mt-2 text-sm leading-relaxed text-foreground">{review.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
