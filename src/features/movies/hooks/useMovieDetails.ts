import { useQuery } from "@tanstack/react-query";
import {
  getMovieCredits,
  getMovieDetails,
  getMovieRecommendations,
} from "../api/movieApi";
import type {
  ApiError,
  CreditsResponse,
  MovieDetails,
  MovieListResponse,
} from "../types/movie.types";

export function useMovieDetails(movieId?: string) {
  return useQuery<MovieDetails, ApiError>({
    queryKey: ["movie", movieId],
    queryFn: () => getMovieDetails(movieId as string),
    enabled: Boolean(movieId),
    staleTime: 1000 * 60 * 10,
  });
}

export function useMovieRecommendations(movieId?: string) {
  return useQuery<MovieListResponse, ApiError>({
    queryKey: ["movie", movieId, "recommendations"],
    queryFn: () => getMovieRecommendations(movieId as string),
    enabled: Boolean(movieId),
    staleTime: 1000 * 60 * 10,
  });
}

export function useMovieCredits(movieId?: string) {
  return useQuery<CreditsResponse, ApiError>({
    queryKey: ["movie", movieId, "credits"],
    queryFn: () => getMovieCredits(movieId as string),
    enabled: Boolean(movieId),
    staleTime: 1000 * 60 * 30,
  });
}
