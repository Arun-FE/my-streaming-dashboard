// app/components/Header.tsx
"use client";

import Link from "next/link";
import React from "react";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/70 backdrop-blur-md px-6 py-4 flex items-center justify-between">
      <Link href="/" className="text-2xl font-extrabold text-red-500">
        StreamX
      </Link>

      <nav className="space-x-6 text-sm md:text-lg flex items-center">
        <Link href="/" className="hover:text-red-400 transition">
          Home
        </Link>

        <Link href="/movies" className="hover:text-red-400 transition">
          Movies
        </Link>
      </nav>
    </header>
  );
}
