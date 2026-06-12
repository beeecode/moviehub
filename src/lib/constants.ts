export const APP_NAME = "MovieHub";

export const TMDB_API_BASE_URL = "https://api.themoviedb.org/3";

export const TMDB_IMAGE_BASE_URL =
  import.meta.env.VITE_TMDB_IMAGE_BASE_URL ?? "https://image.tmdb.org/t/p";

export const POSTER_SIZES = {
  card: "w342",
  detail: "w500",
  backdrop: "w1280",
} as const;

export const DEFAULT_MOVIE_PAGE_SIZE = 20;
