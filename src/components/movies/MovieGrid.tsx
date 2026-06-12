import { EmptyState } from "../common/EmptyState";
import { ErrorState } from "../common/ErrorState";
import { LoadingSkeleton } from "../common/LoadingSkeleton";
import type { Movie } from "../../features/movies/types/movie.types";
import { MovieCard } from "./MovieCard";

const compactGridClass =
  "grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] xl:grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))]";
const roomyGridClass =
  "grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-[repeat(auto-fill,minmax(10rem,1fr))] xl:grid-cols-[repeat(auto-fill,minmax(10.5rem,1fr))]";

interface MovieGridProps {
  emptyMessage?: string;
  isError?: boolean;
  isLoading?: boolean;
  layout?: "grid" | "rail";
  movies?: Movie[];
  onRetry?: () => void;
}

export function MovieGrid({
  emptyMessage = "No movies were returned for this section.",
  isError = false,
  isLoading = false,
  layout = "grid",
  movies,
  onRetry,
}: MovieGridProps) {
  if (isLoading) {
    return <LoadingSkeleton layout={layout} />;
  }

  if (isError) {
    return <ErrorState onRetry={onRetry} />;
  }

  if (!movies?.length) {
    return (
      <EmptyState
        title="No movies found"
        description={emptyMessage}
      />
    );
  }

  return (
    <div className={layout === "grid" ? roomyGridClass : compactGridClass}>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}
