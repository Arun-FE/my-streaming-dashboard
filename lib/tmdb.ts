// lib/tmdb.ts
import { Movie } from "@/types/movie";

const API_KEY = process.env.TMDB_API_KEY;
const BASE_URL = process.env.TMDB_BASE_URL || "https://api.themoviedb.org/3";

if (!API_KEY) {
  // Throw early so developer knows
  throw new Error("TMDB_API_KEY is not set in environment variables");
}

type TMDBListResponse = {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
};

export async function getPopularMovies(): Promise<Movie[]> {
  const res = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`,
    { next: { revalidate: 60 } }
  );
  if (!res.ok) throw new Error("Failed to fetch popular movies");
  const data = (await res.json()) as TMDBListResponse;
  return data.results ?? [];
}

export async function getTrendingMovies(): Promise<Movie[]> {
  const res = await fetch(
    `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`,
    { next: { revalidate: 60 } }
  );
  if (!res.ok) throw new Error("Failed to fetch trending movies");
  const data = (await res.json()) as TMDBListResponse;
  return data.results ?? [];
}

export async function getTopRatedMovies(): Promise<Movie[]> {
  const res = await fetch(
    `${BASE_URL}/movie/top_rated?api_key=${API_KEY}&language=en-US&page=1`,
    { next: { revalidate: 60 } }
  );
  if (!res.ok) throw new Error("Failed to fetch top rated movies");
  const data = (await res.json()) as TMDBListResponse;
  return data.results ?? [];
}

export async function getMovieDetails(id: string): Promise<Movie> {
  const res = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`,
    { next: { revalidate: 60 } }
  );
  if (!res.ok) throw new Error(`Failed to fetch movie details for id ${id}`);
  const data = (await res.json()) as Movie;
  return data;
}
