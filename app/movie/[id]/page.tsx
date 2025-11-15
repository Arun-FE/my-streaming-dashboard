// app/movie/[id]/page.tsx
import Image from "next/image";
import { getMovieDetails } from "@/lib/tmdb";
import { Movie } from "@/types/movie";

type Props = {
  params: {
    id: string;
  };
};

export default async function MovieDetailPage({ params }: Props) {
  const movie: Movie = await getMovieDetails(params.id).catch(
    () => null as unknown as Movie
  );

  if (!movie) {
    return (
      <div className="p-8">
        <h2 className="text-2xl font-bold">Movie not found</h2>
      </div>
    );
  }

  const backdrop = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : "/fallback.jpg";
  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "/fallback.jpg";

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="relative w-full h-[400px] rounded overflow-hidden mb-6">
        <Image src={backdrop} alt={movie.title} fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-1/3 relative h-[420px] rounded overflow-hidden">
          <Image src={poster} alt={movie.title} fill className="object-cover" />
        </div>

        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2">{movie.title}</h1>
          <p className="text-gray-300 mb-4">{movie.overview}</p>

          <div className="text-sm text-gray-400">
            <div>Release Date: {movie.release_date ?? "N/A"}</div>
            <div>Rating: {movie.vote_average ?? "N/A"}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
