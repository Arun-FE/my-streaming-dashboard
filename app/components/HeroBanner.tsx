// app/components/HeroBanner.tsx
import Image from "next/image";
import { Movie } from "@/types/movie";

interface Props {
  movie: Movie | null;
}

export default function HeroBanner({ movie }: Props) {
  if (!movie) {
    return (
      <div className="relative h-[60vh] w-full flex items-center justify-center bg-gradient-to-b from-gray-900 to-black">
        <div className="text-center">
          <h2 className="text-3xl font-bold">No featured movie</h2>
        </div>
      </div>
    );
  }

  const backdrop = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : "/fallback.jpg";

  return (
    <div className="relative h-[60vh] w-full">
      <Image
        src={backdrop}
        alt={movie.title ?? "Banner"}
        fill
        priority
        className="object-cover"
      />
      <div className="absolute bottom-8 left-8 max-w-xl">
        <h1 className="text-3xl md:text-5xl font-bold drop-shadow-lg">
          {movie.title}
        </h1>
        {movie.overview && (
          <p className="mt-3 text-sm md:text-base text-gray-200 max-w-md drop-shadow">
            {movie.overview.slice(0, 160)}...
          </p>
        )}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
    </div>
  );
}
