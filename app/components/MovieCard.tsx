// app/components/MovieCard.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { Movie } from "@/types/movie";
import React from "react";

export default function MovieCard({ movie }: { movie: Movie }) {
  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "/fallback.jpg";

  return (
    <div className="min-w-[140px] shrink-0">
      <Link
        href={`/movie/${movie.id}`}
        className="block transform hover:scale-105 transition"
      >
        <div className="w-[140px] h-[210px] relative rounded overflow-hidden">
          <Image
            src={poster}
            alt={movie.title ?? "Poster"}
            fill
            className="object-cover"
          />
        </div>
        <div className="mt-2 text-sm truncate">{movie.title}</div>
      </Link>
    </div>
  );
}
