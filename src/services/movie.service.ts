import { api } from "./api";
import type { Movie } from "@/types/movie";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

interface TMDBResponse {
  results: Movie[];
}

export const movieService = {
  async getPopularMovies(): Promise<Movie[]> {
    const response = await api.get<TMDBResponse>("/movie/popular");
    return response.data?.results ?? [];
  },

  async getTopRatedMovies(): Promise<Movie[]> {
    const response = await api.get<TMDBResponse>("/movie/top_rated");
    return response.data?.results ?? [];
  },

  getImageUrl(path: string | null): string {
    if (!path) return "";
    return `${IMAGE_BASE_URL}${path}`;
  },
};
