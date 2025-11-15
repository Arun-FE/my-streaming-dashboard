// app/components/MovieRow.tsx
"use client";

import { Movie } from "@/types/movie";
import MovieCard from "./MovieCard";
import React from "react";

export default function MovieRow({
  movies,
  categoryTitle,
}: {
  movies: Movie[];
  categoryTitle: string;
}) {
  return (
    <section className="px-6 mb-8">
      <h3 className="text-lg font-semibold mb-3">{categoryTitle}</h3>
      <div className="flex space-x-4 overflow-x-auto py-2">
        {movies.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </section>
  );
}
