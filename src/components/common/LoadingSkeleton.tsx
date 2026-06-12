import { clsx } from "clsx";

const compactGridClass =
  "grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] xl:grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))]";
const roomyGridClass =
  "grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] xl:grid-cols-[repeat(auto-fill,minmax(10.5rem,1fr))]";

interface LoadingSkeletonProps {
  className?: string;
  count?: number;
  layout?: "grid" | "rail";
  variant?: "card" | "line";
}

export function LoadingSkeleton({
  className,
  count = 6,
  layout = "rail",
  variant = "card",
}: LoadingSkeletonProps) {
  if (variant === "line") {
    return (
      <div aria-busy="true" className={clsx("space-y-3", className)}>
        {Array.from({ length: count }).map((_, index) => (
          <div
            key={index}
            className="h-4 animate-pulse rounded-full bg-ink-100"
            style={{ width: `${Math.max(42, 96 - index * 9)}%` }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      aria-busy="true"
      className={clsx(
        layout === "grid" ? roomyGridClass : compactGridClass,
        className,
      )}
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-xl bg-white"
        >
          <div className="aspect-[2/3] animate-pulse rounded-xl bg-ink-100" />
          <div className="space-y-3 py-4">
            <div className="h-4 w-3/4 animate-pulse rounded-full bg-ink-100" />
            <div className="h-3 w-1/2 animate-pulse rounded-full bg-ink-100" />
          </div>
        </div>
      ))}
    </div>
  );
}
