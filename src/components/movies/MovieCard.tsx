import { Film } from "lucide-react";
import { Link } from "react-router-dom";
import {
  formatMovieYear,
  getMovieImageUrl,
} from "../../features/movies/api/movieApi";
import type { Movie } from "../../features/movies/types/movie.types";
import { RatingBadge } from "./RatingBadge";

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const posterUrl = getMovieImageUrl(movie.poster_path);

  return (
    <Link
      to={`/movies/${movie.id}`}
      className="group focus-ring block min-w-0 rounded-xl transition duration-200 hover:-translate-y-1"
      aria-label={`View details for ${movie.title}`}
    >
      <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-ink-100 shadow-sm ring-1 ring-ink-100 transition group-hover:shadow-soft">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={`${movie.title} poster`}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-ink-400">
            <Film aria-hidden="true" className="h-10 w-10" />
          </div>
        )}
        <div className="absolute right-3 top-3">
          <RatingBadge rating={movie.vote_average} />
        </div>
      </div>
      <div className="pt-2.5">
        <h3 className="line-clamp-2 text-[0.8125rem] font-bold leading-5 text-ink-900 transition group-hover:text-brand-700 sm:text-sm">
          {movie.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-ink-500">
          {formatMovieYear(movie.release_date)}
        </p>
      </div>
    </Link>
  );
}
