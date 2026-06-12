import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Film, Heart } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "../components/common/Button";
import { EmptyState } from "../components/common/EmptyState";
import { ErrorState } from "../components/common/ErrorState";
import { LoadingSkeleton } from "../components/common/LoadingSkeleton";
import { GenrePill } from "../components/movies/GenrePill";
import { MovieSection } from "../components/movies/MovieSection";
import { RatingBadge } from "../components/movies/RatingBadge";
import {
  formatCurrency,
  formatFullDate,
  formatLanguage,
  formatMovieYear,
  formatRuntime,
  getMovieImageUrl,
} from "../features/movies/api/movieApi";
import {
  useMovieCredits,
  useMovieDetails,
  useMovieRecommendations,
} from "../features/movies/hooks/useMovieDetails";
import type {
  CreditsResponse,
  MovieDetails,
} from "../features/movies/types/movie.types";

const FAVORITES_STORAGE_KEY = "moviehub:favorites";

function readFavoriteIds() {
  try {
    const storedValue = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    const parsedValue: unknown = storedValue ? JSON.parse(storedValue) : [];

    return Array.isArray(parsedValue)
      ? parsedValue.filter((value): value is string => typeof value === "string")
      : [];
  } catch {
    return [];
  }
}

function writeFavoriteId(movieId: string, shouldFavorite: boolean) {
  const favoriteIds = readFavoriteIds();
  const nextFavoriteIds = shouldFavorite
    ? Array.from(new Set([...favoriteIds, movieId]))
    : favoriteIds.filter((favoriteId) => favoriteId !== movieId);

  window.localStorage.setItem(
    FAVORITES_STORAGE_KEY,
    JSON.stringify(nextFavoriteIds),
  );
}

function getCertification(movie?: MovieDetails) {
  const usReleaseDates = movie?.release_dates?.results.find(
    (country) => country.iso_3166_1 === "US",
  );

  return (
    usReleaseDates?.release_dates.find((releaseDate) => releaseDate.certification)
      ?.certification || "N/A"
  );
}

function getDirector(credits?: CreditsResponse) {
  return credits?.crew.find((member) => member.job === "Director")?.name ?? "N/A";
}

function getCast(credits?: CreditsResponse) {
  const cast = credits?.cast
    .slice(0, 3)
    .map((member) => member.name)
    .join(", ");

  return cast || "N/A";
}

export function MovieDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);
  const movieDetails = useMovieDetails(id);
  const movieCredits = useMovieCredits(id);
  const movieRecommendations = useMovieRecommendations(id);
  const movie = movieDetails.data;
  const posterUrl = getMovieImageUrl(movie?.poster_path ?? null, "w500");
  const backdropUrl = getMovieImageUrl(movie?.backdrop_path ?? null, "w1280");
  const certification = getCertification(movie);
  const director = useMemo(
    () => getDirector(movieCredits.data),
    [movieCredits.data],
  );
  const cast = useMemo(() => getCast(movieCredits.data), [movieCredits.data]);
  const metadata = movie
    ? [
        ["Release Date", formatFullDate(movie.release_date)],
        ["Runtime", formatRuntime(movie.runtime)],
        ["Language", formatLanguage(movie.original_language)],
        ["Budget", formatCurrency(movie.budget)],
        ["Revenue", formatCurrency(movie.revenue)],
        ["Director", movieCredits.isLoading ? "Loading..." : director],
        ["Cast", movieCredits.isLoading ? "Loading..." : cast],
      ]
    : [];

  useEffect(() => {
    if (!id) {
      return;
    }

    setIsFavorite(readFavoriteIds().includes(id));
  }, [id]);

  function handleToggleFavorite() {
    if (!id) {
      return;
    }

    setIsFavorite((currentValue) => {
      const nextValue = !currentValue;
      writeFavoriteId(id, nextValue);

      return nextValue;
    });
  }

  if (!id) {
    return (
      <div className="page-shell">
        <EmptyState
          title="Movie not found"
          description="A valid movie identifier is required to load details."
        />
      </div>
    );
  }

  if (movieDetails.isLoading) {
    return (
      <div className="page-shell">
        <div className="h-6 w-24 animate-pulse rounded-full bg-ink-100" />
        <section className="grid gap-7 lg:grid-cols-[minmax(220px,320px)_minmax(0,1fr)]">
          <LoadingSkeleton count={1} layout="grid" className="max-w-xs" />
          <LoadingSkeleton variant="line" count={8} className="max-w-3xl" />
        </section>
      </div>
    );
  }

  if (movieDetails.isError) {
    return (
      <div className="page-shell">
        <ErrorState
          description={movieDetails.error.message}
          onRetry={() => void movieDetails.refetch()}
        />
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="page-shell">
        <EmptyState
          title="Movie details unavailable"
          description="TMDB did not return details for this movie."
        />
      </div>
    );
  }

  return (
    <div className="page-shell gap-8">
      <button
        type="button"
        className="focus-ring inline-flex w-fit items-center gap-2 rounded-xl text-sm font-bold text-ink-900 transition hover:text-brand-700"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        Back
      </button>

      {backdropUrl ? (
        <div className="overflow-hidden rounded-2xl border border-ink-100 bg-ink-100 shadow-sm lg:hidden">
          <img
            src={backdropUrl}
            alt={`${movie.title} backdrop`}
            className="h-44 w-full object-cover"
          />
        </div>
      ) : null}

      <section className="grid gap-7 lg:grid-cols-[minmax(220px,320px)_minmax(0,1fr)] lg:items-start xl:grid-cols-[minmax(240px,340px)_minmax(0,1fr)]">
        <div className="mx-auto w-full max-w-xs overflow-hidden rounded-xl bg-ink-100 shadow-sm ring-1 ring-ink-100 sm:max-w-sm lg:max-w-none">
          {posterUrl ? (
            <img
              src={posterUrl}
              alt={`${movie.title} poster`}
              className="w-full object-cover"
            />
          ) : (
            <div className="flex aspect-[2/3] items-center justify-center text-ink-400">
              <Film aria-hidden="true" className="h-14 w-14" />
            </div>
          )}
        </div>

        <article className="min-w-0 lg:pt-1">
          <div className="space-y-4">
            <div>
              <h1 className="text-3xl font-black tracking-normal text-ink-900 sm:text-4xl lg:text-[2.35rem]">
                {movie.title}
              </h1>
              <p className="mt-4 text-base font-medium text-ink-600">
                {formatMovieYear(movie.release_date)}
                <span className="px-2">-</span>
                {formatRuntime(movie.runtime)}
                <span className="px-2">-</span>
                {certification}
              </p>
            </div>

            <div className="flex flex-col gap-4 border-b border-ink-100 pb-6 sm:flex-row sm:items-center">
              <RatingBadge rating={movie.vote_average} variant="panel" />
              <span className="text-sm font-medium text-ink-600">
                ({movie.vote_count.toLocaleString()} votes)
              </span>
              <Button className="w-full sm:ml-auto sm:w-auto" onClick={handleToggleFavorite}>
                <Heart
                  aria-hidden="true"
                  className={isFavorite ? "h-4 w-4 fill-white" : "h-4 w-4"}
                />
                {isFavorite ? "Added to Favorites" : "Add to Favorites"}
              </Button>
            </div>
          </div>

          <div className="mt-7">
            <h2 className="text-lg font-bold text-ink-900">Overview</h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-ink-900">
              {movie.overview || "No overview is available for this movie."}
            </p>
          </div>

          <div className="mt-8">
            <h2 className="text-lg font-bold text-ink-900">Genres</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {movie.genres.length ? (
                movie.genres.map((genre) => (
                  <GenrePill key={genre.id} label={genre.name} />
                ))
              ) : (
                <span className="text-sm font-medium text-ink-500">N/A</span>
              )}
            </div>
          </div>

          <dl className="mt-7 grid gap-x-5 gap-y-4 text-sm sm:grid-cols-[132px_minmax(0,1fr)]">
            {metadata.map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="font-medium text-ink-700">{label}</dt>
                <dd className="min-w-0 font-medium leading-6 text-ink-900">{value}</dd>
              </div>
            ))}
          </dl>
        </article>
      </section>

      <MovieSection
        title="Recommended Movies"
        emptyMessage="TMDB did not return recommended movies for this title."
        isError={movieRecommendations.isError}
        isLoading={movieRecommendations.isLoading}
        movies={movieRecommendations.data?.results.slice(0, 6)}
        onRetry={() => void movieRecommendations.refetch()}
      />
    </div>
  );
}
