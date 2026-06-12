import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { MovieSection } from "../components/movies/MovieSection";
import {
  useNowPlayingMovies,
  usePopularMovies,
  useTopRatedMovies,
  useUpcomingMovies,
} from "../features/movies/hooks/useMovies";

export function HomePage() {
  const location = useLocation();
  const nowPlayingMovies = useNowPlayingMovies();
  const popularMovies = usePopularMovies();
  const topRatedMovies = useTopRatedMovies();
  const upcomingMovies = useUpcomingMovies();

  useEffect(() => {
    if (location.pathname !== "/") {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      if (!location.hash) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const sectionId = decodeURIComponent(location.hash.replace("#", ""));
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);

    return () => window.clearTimeout(timeoutId);
  }, [location.hash, location.key, location.pathname]);

  return (
    <div className="page-shell gap-9">
      <section className="space-y-2">
        <h1 className="text-2xl font-black tracking-normal text-ink-900 sm:text-3xl">
          Discover Movies
        </h1>
        <p className="text-base font-medium text-ink-700">
          Find and explore your next favorite movie.
        </p>
      </section>

      <MovieSection
        id="now-playing"
        title="Now Playing"
        movies={nowPlayingMovies.data?.results.slice(0, 6)}
        isLoading={nowPlayingMovies.isLoading}
        isError={nowPlayingMovies.isError}
        emptyMessage="No now playing movies are available right now."
        onRetry={() => void nowPlayingMovies.refetch()}
        viewAllHref="/#now-playing"
      />

      <MovieSection
        id="popular"
        title="Popular Movies"
        movies={popularMovies.data?.results.slice(0, 6)}
        isLoading={popularMovies.isLoading}
        isError={popularMovies.isError}
        emptyMessage="No popular movies are available right now."
        onRetry={() => void popularMovies.refetch()}
        viewAllHref="/#popular"
      />

      <MovieSection
        id="top-rated"
        title="Top Rated"
        movies={topRatedMovies.data?.results.slice(0, 6)}
        isLoading={topRatedMovies.isLoading}
        isError={topRatedMovies.isError}
        emptyMessage="No top rated movies are available right now."
        onRetry={() => void topRatedMovies.refetch()}
        viewAllHref="/#top-rated"
      />

      <MovieSection
        id="upcoming"
        title="Upcoming"
        movies={upcomingMovies.data?.results.slice(0, 6)}
        isLoading={upcomingMovies.isLoading}
        isError={upcomingMovies.isError}
        emptyMessage="No upcoming movies are available right now."
        onRetry={() => void upcomingMovies.refetch()}
        viewAllHref="/#upcoming"
      />
    </div>
  );
}
