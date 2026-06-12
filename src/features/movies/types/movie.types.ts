export interface Genre {
  id: number;
  name: string;
}

export interface Movie {
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[];
  id: number;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  release_date: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
}

export interface MovieListResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

export interface MovieDetails extends Omit<Movie, "genre_ids"> {
  budget: number;
  genres: Genre[];
  homepage: string | null;
  imdb_id: string | null;
  release_dates?: ReleaseDatesResponse;
  revenue: number;
  runtime: number | null;
  status: string;
  tagline: string | null;
}

export interface CastMember {
  cast_id: number;
  character: string;
  id: number;
  name: string;
  order: number;
  profile_path: string | null;
}

export interface CrewMember {
  department: string;
  id: number;
  job: string;
  name: string;
  profile_path: string | null;
}

export interface CreditsResponse {
  id: number;
  cast: CastMember[];
  crew: CrewMember[];
}

export interface ReleaseDateItem {
  certification: string;
  descriptors: string[];
  iso_639_1: string;
  note: string;
  release_date: string;
  type: number;
}

export interface ReleaseDateCountry {
  iso_3166_1: string;
  release_dates: ReleaseDateItem[];
}

export interface ReleaseDatesResponse {
  results: ReleaseDateCountry[];
}

export interface GenreResponse {
  genres: Genre[];
}

export type MovieCategory = "now_playing" | "popular" | "top_rated" | "upcoming";

export interface ApiError {
  message: string;
  status?: number;
  statusCode?: number;
}

export interface TmdbErrorResponse {
  status_code?: number;
  status_message?: string;
  success?: boolean;
}

export type MovieSortOption =
  | "popularity.desc"
  | "vote_average.desc"
  | "primary_release_date.desc";

export interface SearchMoviesParams {
  page?: number;
  query: string;
  year?: string;
}

export interface DiscoverMoviesParams {
  genre?: string;
  page?: number;
  rating?: string;
  sort?: MovieSortOption;
  year?: string;
}
