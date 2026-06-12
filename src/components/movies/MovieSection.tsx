import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Movie } from "../../features/movies/types/movie.types";
import { MovieGrid } from "./MovieGrid";

interface MovieSectionProps {
  emptyMessage: string;
  id?: string;
  isError?: boolean;
  isLoading?: boolean;
  layout?: "grid" | "rail";
  movies?: Movie[];
  onRetry?: () => void;
  subtitle?: string;
  title: string;
  viewAllHref?: string;
  viewAllLabel?: string;
}

export function MovieSection({
  emptyMessage,
  id,
  isError,
  isLoading,
  layout = "rail",
  movies,
  onRetry,
  subtitle,
  title,
  viewAllHref,
  viewAllLabel = "View all",
}: MovieSectionProps) {
  return (
    <section id={id} className="scroll-mt-28 space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-bold tracking-normal text-ink-900">{title}</h2>
          {subtitle ? <p className="mt-1 text-sm text-ink-500">{subtitle}</p> : null}
        </div>
        {viewAllHref ? (
          <Link
            to={viewAllHref}
            className="focus-ring inline-flex items-center gap-2 rounded-xl text-sm font-semibold text-brand-700 transition hover:text-brand-600"
          >
            {viewAllLabel}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        ) : null}
      </div>
      <MovieGrid
        emptyMessage={emptyMessage}
        isError={isError}
        isLoading={isLoading}
        layout={layout}
        movies={movies}
        onRetry={onRetry}
      />
    </section>
  );
}
