import { useQuery } from "@tanstack/react-query";
import {
  getNowPlayingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getUpcomingMovies,
} from "../api/movieApi";
import type { ApiError, MovieListResponse } from "../types/movie.types";

const MOVIE_LIST_STALE_TIME = 1000 * 60 * 5;

export function useNowPlayingMovies(page = 1) {
  return useQuery<MovieListResponse, ApiError>({
    queryKey: ["movies", "now-playing", page],
    queryFn: () => getNowPlayingMovies(page),
    staleTime: MOVIE_LIST_STALE_TIME,
  });
}

export function usePopularMovies(page = 1) {
  return useQuery<MovieListResponse, ApiError>({
    queryKey: ["movies", "popular", page],
    queryFn: () => getPopularMovies(page),
    staleTime: MOVIE_LIST_STALE_TIME,
  });
}

export function useTopRatedMovies(page = 1) {
  return useQuery<MovieListResponse, ApiError>({
    queryKey: ["movies", "top-rated", page],
    queryFn: () => getTopRatedMovies(page),
    staleTime: MOVIE_LIST_STALE_TIME,
  });
}

export function useUpcomingMovies(page = 1) {
  return useQuery<MovieListResponse, ApiError>({
    queryKey: ["movies", "upcoming", page],
    queryFn: () => getUpcomingMovies(page),
    staleTime: MOVIE_LIST_STALE_TIME,
  });
}
