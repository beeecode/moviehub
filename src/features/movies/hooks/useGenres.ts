import { useQuery } from "@tanstack/react-query";
import { getMovieGenres } from "../api/movieApi";
import type { ApiError, Genre } from "../types/movie.types";

export function useGenres() {
  return useQuery<Genre[], ApiError>({
    queryKey: ["genres"],
    queryFn: getMovieGenres,
    staleTime: 1000 * 60 * 60,
  });
}
