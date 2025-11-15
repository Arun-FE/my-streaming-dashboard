// app/page.tsx
import HeroBanner from "./components/HeroBanner";
import MovieRow from "./components/MovieRow";
import {
  getTrendingMovies,
  getPopularMovies,
  getTopRatedMovies,
} from "@/lib/tmdb";
import { Movie } from "@/types/movie";

export const revalidate = 60; // ISR cache

export default async function HomePage() {
  // server-side fetches
  const [trending, popular, topRated] = await Promise.all([
    getTrendingMovies().catch(() => [] as Movie[]),
    getPopularMovies().catch(() => [] as Movie[]),
    getTopRatedMovies().catch(() => [] as Movie[]),
  ]);

  const hero = trending.length > 0 ? trending[0] : popular[0] ?? null;

  return (
    <div>
      <HeroBanner movie={hero ?? null} />

      <div className="max-w-7xl mx-auto mt-6">
        <MovieRow
          categoryTitle="Trending This Week"
          movies={trending.slice(0, 10)}
        />
        <MovieRow
          categoryTitle="Popular Movies"
          movies={popular.slice(0, 10)}
        />
        <MovieRow categoryTitle="Top Rated" movies={topRated.slice(0, 10)} />
      </div>
    </div>
  );
}
