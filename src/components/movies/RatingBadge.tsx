import { Star } from "lucide-react";
import { formatRating } from "../../features/movies/api/movieApi";

interface RatingBadgeProps {
  rating?: number;
  variant?: "overlay" | "panel";
}

export function RatingBadge({ rating, variant = "overlay" }: RatingBadgeProps) {
  const className =
    variant === "panel"
      ? "inline-flex items-center gap-2 rounded-lg border border-ink-200 bg-white px-4 py-3 text-sm font-bold text-ink-900"
      : "inline-flex items-center gap-1 rounded-md bg-ink-900/90 px-2 py-1 text-xs font-bold text-white shadow-sm";

  return (
    <span className={className}>
      <Star aria-hidden="true" className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
      {formatRating(rating)}
    </span>
  );
}
