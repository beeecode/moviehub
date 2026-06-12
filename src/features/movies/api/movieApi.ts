import { isAxiosError } from "axios";
import { tmdbClient } from "../../../lib/axios";
import { POSTER_SIZES, TMDB_IMAGE_BASE_URL } from "../../../lib/constants";
import type {
  ApiError,
  CreditsResponse,
  DiscoverMoviesParams,
  GenreResponse,
  MovieCategory,
  MovieDetails,
  MovieListResponse,
  SearchMoviesParams,
  TmdbErrorResponse,
} from "../types/movie.types";

type MovieImageSize = (typeof POSTER_SIZES)[keyof typeof POSTER_SIZES];

function normalizeApiError(error: unknown): ApiError {
  if (isAxiosError<TmdbErrorResponse>(error)) {
    return {
      message:
        error.response?.data.status_message ??
        error.message ??
        "Unable to load movie data.",
      status: error.response?.status,
      statusCode: error.response?.data.status_code,
    };
  }

  if (error instanceof Error) {
    return {
      message: error.message,
    };
  }

  return {
    message: "Unable to load movie data.",
  };
}

async function getMovieList(endpoint: string, page = 1): Promise<MovieListResponse> {
  try {
    const response = await tmdbClient.get<MovieListResponse>(endpoint, {
      params: { page },
    });

    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
}

export function getNowPlayingMovies(page = 1) {
  return getMovieList("/movie/now_playing", page);
}

export function getPopularMovies(page = 1) {
  return getMovieList("/movie/popular", page);
}

export function getTopRatedMovies(page = 1) {
  return getMovieList("/movie/top_rated", page);
}

export function getUpcomingMovies(page = 1) {
  return getMovieList("/movie/upcoming", page);
}

export function getMovieImageUrl(
  path: string | null,
  size: MovieImageSize = POSTER_SIZES.card,
) {
  if (!path) {
    return null;
  }

  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}

export function formatMovieYear(date?: string) {
  if (!date) {
    return "TBA";
  }

  const year = new Date(date).getFullYear();

  return Number.isNaN(year) ? "TBA" : year.toString();
}

export function formatRating(value?: number | null) {
  if (typeof value !== "number") {
    return "NR";
  }

  return value.toFixed(1);
}

export function formatRuntime(minutes?: number | null) {
  if (!minutes) {
    return "N/A";
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  return hours ? `${hours}h ${remainingMinutes}m` : `${remainingMinutes}m`;
}

export function formatFullDate(date?: string) {
  if (!date) {
    return "N/A";
  }

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "N/A";
  }

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsedDate);
}

export function formatCurrency(value?: number | null) {
  if (!value) {
    return "N/A";
  }

  return new Intl.NumberFormat("en", {
    currency: "USD",
    maximumFractionDigits: 0,
    style: "currency",
  }).format(value);
}

export function formatLanguage(code?: string) {
  if (!code) {
    return "N/A";
  }

  try {
    const languageNames = new Intl.DisplayNames(["en"], { type: "language" });

    return languageNames.of(code) ?? code.toUpperCase();
  } catch {
    return code.toUpperCase();
  }
}

export async function searchMovies({
  page = 1,
  query,
  year,
}: SearchMoviesParams) {
  try {
    const response = await tmdbClient.get<MovieListResponse>("/search/movie", {
      params: {
        include_adult: false,
        page,
        primary_release_year: year || undefined,
        query,
      },
    });

    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
}

export async function discoverMovies({
  genre,
  page = 1,
  rating,
  sort = "popularity.desc",
  year,
}: DiscoverMoviesParams = {}) {
  try {
    const response = await tmdbClient.get<MovieListResponse>("/discover/movie", {
      params: {
        include_adult: false,
        page,
        primary_release_year: year || undefined,
        sort_by: sort,
        "vote_average.gte": rating || undefined,
        with_genres: genre || undefined,
      },
    });

    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
}

export async function getMovieGenres() {
  try {
    const response = await tmdbClient.get<GenreResponse>("/genre/movie/list");

    return response.data.genres;
  } catch (error) {
    throw normalizeApiError(error);
  }
}

export async function getMovieDetails(movieId: string) {
  try {
    const response = await tmdbClient.get<MovieDetails>(`/movie/${movieId}`, {
      params: {
        append_to_response: "release_dates",
      },
    });

    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
}

export async function getMovieRecommendations(movieId: string) {
  return getMovieList(`/movie/${movieId}/recommendations`);
}

export async function getMovieCredits(movieId: string) {
  try {
    const response = await tmdbClient.get<CreditsResponse>(`/movie/${movieId}/credits`);

    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
}

export const movieApi = {
  discoverMovies,
  formatFullDate,
  formatCurrency,
  formatLanguage,
  formatMovieYear,
  formatRating,
  formatRuntime,
  getMovieCredits,
  getMovieDetails,
  getMovieGenres,
  getMovieImageUrl,
  getMovieRecommendations,
  getNowPlayingMovies,
  getPopularMovies,
  searchMovies,
  getTopRatedMovies,
  getUpcomingMovies,

  getMovies(category: MovieCategory = "popular", page = 1) {
    return getMovieList(`/movie/${category}`, page);
  },
  getGenres: getMovieGenres,
};
