import { useQuery } from "@tanstack/react-query";
import { discoverMovies, searchMovies } from "../api/movieApi";
import type {
  ApiError,
  DiscoverMoviesParams,
  MovieListResponse,
  SearchMoviesParams,
} from "../types/movie.types";

const SEARCH_STALE_TIME = 1000 * 60 * 3;

export function useSearchMovies(params: SearchMoviesParams, enabled = true) {
  const normalizedQuery = params.query.trim();

  return useQuery<MovieListResponse, ApiError>({
    queryKey: ["movies", "search", { ...params, query: normalizedQuery }],
    queryFn: () => searchMovies({ ...params, query: normalizedQuery }),
    enabled: enabled && normalizedQuery.length > 1,
    staleTime: SEARCH_STALE_TIME,
  });
}

export function useDiscoverMovies(params: DiscoverMoviesParams, enabled = true) {
  return useQuery<MovieListResponse, ApiError>({
    queryKey: ["movies", "discover", params],
    queryFn: () => discoverMovies(params),
    enabled,
    staleTime: SEARCH_STALE_TIME,
  });
}
