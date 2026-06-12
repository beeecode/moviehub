import { FormEvent, useEffect, useMemo, useState } from "react";
import { ListFilter, Search, X } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { Button } from "../components/common/Button";
import { EmptyState } from "../components/common/EmptyState";
import { ErrorState } from "../components/common/ErrorState";
import { Input } from "../components/common/Input";
import { MovieGrid } from "../components/movies/MovieGrid";
import { useGenres } from "../features/movies/hooks/useGenres";
import {
  useDiscoverMovies,
  useSearchMovies,
} from "../features/movies/hooks/useSearchMovies";
import type {
  DiscoverMoviesParams,
  Movie,
  MovieSortOption,
} from "../features/movies/types/movie.types";
import { useDebounce } from "../hooks/useDebounce";

type FilterKey = "genre" | "year" | "rating" | "sort";

interface SelectOption {
  label: string;
  value: string;
}

interface FilterSelectProps {
  id: FilterKey;
  label: string;
  onChange: (key: FilterKey, value: string) => void;
  options: SelectOption[];
  value: string;
}

const SORT_OPTIONS: SelectOption[] = [
  { label: "Popularity", value: "popularity.desc" },
  { label: "Rating", value: "vote_average.desc" },
  { label: "Release Date", value: "primary_release_date.desc" },
];
const VALID_SORT_OPTIONS = new Set(SORT_OPTIONS.map((option) => option.value));

const RATING_OPTIONS: SelectOption[] = [
  { label: "All Ratings", value: "" },
  { label: "7+ Rating", value: "7" },
  { label: "8+ Rating", value: "8" },
  { label: "9+ Rating", value: "9" },
];

const DEFAULT_SORT: MovieSortOption = "popularity.desc";

function getYearOptions() {
  const currentYear = new Date().getFullYear();

  return [
    { label: "All Years", value: "" },
    ...Array.from({ length: 35 }, (_, index) => {
      const year = String(currentYear - index);

      return { label: year, value: year };
    }),
  ];
}

function FilterSelect({ id, label, onChange, options, value }: FilterSelectProps) {
  return (
    <label htmlFor={id} className="space-y-2 text-xs font-bold text-ink-900">
      <span>{label}</span>
      <select
        id={id}
        value={value}
        className="focus-ring h-11 w-full rounded-lg border border-ink-200 bg-white px-3 text-sm font-medium text-ink-900 shadow-sm transition hover:border-ink-300"
        onChange={(event) => onChange(id, event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value || option.label} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function getParam(searchParams: URLSearchParams, key: string) {
  return searchParams.get(key)?.trim() ?? "";
}

function getSortParam(searchParams: URLSearchParams): MovieSortOption {
  const sortParam = getParam(searchParams, "sort");

  return VALID_SORT_OPTIONS.has(sortParam)
    ? (sortParam as MovieSortOption)
    : DEFAULT_SORT;
}

function filterSearchedMovies(
  movies: Movie[],
  filters: Pick<DiscoverMoviesParams, "genre" | "rating" | "sort" | "year">,
) {
  const filteredMovies = movies.filter((movie) => {
    const matchesGenre = filters.genre
      ? movie.genre_ids.includes(Number(filters.genre))
      : true;
    const matchesRating = filters.rating
      ? movie.vote_average >= Number(filters.rating)
      : true;
    const matchesYear = filters.year
      ? movie.release_date?.startsWith(filters.year)
      : true;

    return matchesGenre && matchesRating && matchesYear;
  });

  return [...filteredMovies].sort((firstMovie, secondMovie) => {
    if (filters.sort === "vote_average.desc") {
      return secondMovie.vote_average - firstMovie.vote_average;
    }

    if (filters.sort === "primary_release_date.desc") {
      return (
        new Date(secondMovie.release_date || 0).getTime() -
        new Date(firstMovie.release_date || 0).getTime()
      );
    }

    return secondMovie.popularity - firstMovie.popularity;
  });
}

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryParam = getParam(searchParams, "q");
  const genre = getParam(searchParams, "genre");
  const year = getParam(searchParams, "year");
  const rating = getParam(searchParams, "rating");
  const sort = getSortParam(searchParams);
  const [searchValue, setSearchValue] = useState(queryParam);
  const debouncedSearchValue = useDebounce(searchValue, 400);
  const genres = useGenres();
  const hasSearchQuery = queryParam.length > 1;

  const discoverParams = useMemo<DiscoverMoviesParams>(
    () => ({
      genre,
      rating,
      sort,
      year,
    }),
    [genre, rating, sort, year],
  );

  const searchMovies = useSearchMovies(
    {
      query: queryParam,
      year,
    },
    hasSearchQuery,
  );
  const discoverMovies = useDiscoverMovies(discoverParams, !hasSearchQuery);
  const activeQuery = hasSearchQuery ? searchMovies : discoverMovies;
  const genreOptions = useMemo<SelectOption[]>(() => {
    return [
      { label: "All Genres", value: "" },
      ...(genres.data?.map((genreItem) => ({
        label: genreItem.name,
        value: String(genreItem.id),
      })) ?? []),
    ];
  }, [genres.data]);
  const yearOptions = useMemo(() => getYearOptions(), []);
  const visibleMovies = useMemo(() => {
    const movies = activeQuery.data?.results ?? [];

    if (!hasSearchQuery) {
      return movies;
    }

    return filterSearchedMovies(movies, {
      genre,
      rating,
      sort,
      year,
    });
  }, [activeQuery.data?.results, genre, hasSearchQuery, rating, sort, year]);
  const hasActiveFilters = Boolean(genre || year || rating || sort !== DEFAULT_SORT);
  const resultCount = hasSearchQuery
    ? visibleMovies.length
    : activeQuery.data?.total_results ?? visibleMovies.length;

  useEffect(() => {
    setSearchValue(queryParam);
  }, [queryParam]);

  useEffect(() => {
    const normalizedValue = debouncedSearchValue.trim();

    if (normalizedValue === queryParam) {
      return;
    }

    const nextParams = new URLSearchParams(searchParams);

    if (normalizedValue) {
      nextParams.set("q", normalizedValue);
    } else {
      nextParams.delete("q");
    }

    setSearchParams(nextParams, { replace: true });
  }, [debouncedSearchValue, queryParam, searchParams, setSearchParams]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedValue = searchValue.trim();
    const nextParams = new URLSearchParams(searchParams);

    if (normalizedValue) {
      nextParams.set("q", normalizedValue);
    } else {
      nextParams.delete("q");
    }

    setSearchParams(nextParams);
  }

  function handleFilterChange(key: FilterKey, value: string) {
    const nextParams = new URLSearchParams(searchParams);

    if (!value || (key === "sort" && value === DEFAULT_SORT)) {
      nextParams.delete(key);
    } else {
      nextParams.set(key, value);
    }

    setSearchParams(nextParams);
  }

  function handleClearFilters() {
    const nextParams = new URLSearchParams(searchParams);

    nextParams.delete("genre");
    nextParams.delete("year");
    nextParams.delete("rating");
    nextParams.delete("sort");
    setSearchParams(nextParams);
  }

  return (
    <div className="page-shell gap-7">
      <section className="space-y-5">
        <form
          className="flex flex-col gap-3 sm:flex-row sm:items-center"
          onSubmit={handleSubmit}
        >
          <div className="min-w-0 flex-1">
            <Input
              aria-label="Search movies"
              className="rounded-lg"
              icon={<Search aria-hidden="true" className="h-5 w-5" />}
              placeholder="Search movies..."
              type="search"
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
            />
          </div>
          <Button size="lg" type="submit" className="rounded-lg sm:w-auto">
            <Search aria-hidden="true" className="h-4 w-4" />
            Search
          </Button>
        </form>

        <div className="rounded-2xl border border-ink-100 bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-ink-900">
              <ListFilter aria-hidden="true" className="h-4 w-4 text-brand-600" />
              Filters
            </div>
            <button
              type="button"
              className="focus-ring inline-flex w-fit items-center gap-2 rounded-lg text-sm font-bold text-brand-700 transition hover:text-brand-600 disabled:cursor-not-allowed disabled:text-ink-400"
              disabled={!hasActiveFilters}
              onClick={handleClearFilters}
            >
              <X aria-hidden="true" className="h-4 w-4" />
              Clear Filters
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <FilterSelect
              id="genre"
              label="Genre"
              options={genreOptions}
              value={genre}
              onChange={handleFilterChange}
            />
            <FilterSelect
              id="year"
              label="Year"
              options={yearOptions}
              value={year}
              onChange={handleFilterChange}
            />
            <FilterSelect
              id="rating"
              label="Rating"
              options={RATING_OPTIONS}
              value={rating}
              onChange={handleFilterChange}
            />
            <FilterSelect
              id="sort"
              label="Sort By"
              options={SORT_OPTIONS}
              value={sort}
              onChange={handleFilterChange}
            />
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-xl font-black tracking-normal text-ink-900 sm:text-2xl">
              {hasSearchQuery ? `Search Results for "${queryParam}"` : "Browse Movies"}
            </h1>
            <p className="mt-1 text-sm font-medium text-ink-500">
              {resultCount.toLocaleString()} results found
            </p>
          </div>
        </div>

        {queryParam.length === 1 ? (
          <EmptyState
            title="Keep typing"
            description="Enter at least two characters to search movie titles."
          />
        ) : activeQuery.isError || genres.isError ? (
          <ErrorState
            description="Movie results or filters could not be loaded. Check your TMDB token and try again."
            onRetry={() => {
              void activeQuery.refetch();
              void genres.refetch();
            }}
          />
        ) : (
          <MovieGrid
            emptyMessage="No movies match those search and filter choices."
            isLoading={activeQuery.isLoading || genres.isLoading}
            layout="grid"
            movies={visibleMovies}
            onRetry={() => void activeQuery.refetch()}
          />
        )}
      </section>
    </div>
  );
}
