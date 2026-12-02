"use client";

import type { TmdbMovie } from "@/lib/tmdb";
import { useWatch } from "@/providers/watchlist-provider";
import { useEffect, useState } from "react";

export default function SaveMovieButton({ movie }: { movie: TmdbMovie }) {
  const { watchlistIds, setMovies, setWatchListIds } = useWatch();
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  const isSaved = hasHydrated && watchlistIds.includes(movie.id);

  function toggleSaved() {
    if (isSaved) {
      setWatchListIds((currentIds) =>
        currentIds.filter((movieId) => movieId !== movie.id),
      );
      setMovies((currentMovies) =>
        currentMovies.filter((savedMovie) => savedMovie.id !== movie.id),
      );
      return;
    }

    setWatchListIds((currentIds) =>
      currentIds.includes(movie.id) ? currentIds : [...currentIds, movie.id],
    );
    setMovies((currentMovies) =>
      currentMovies.some((savedMovie) => savedMovie.id === movie.id)
        ? currentMovies
        : [...currentMovies, { ...movie, addedAt: Date.now() }],
    );
  }

  return (
    <button
      type="button"
      aria-label={`${isSaved ? "Remove" : "Save"} ${movie.title} ${isSaved ? "from" : "to"} your watchlist`}
      aria-pressed={isSaved}
      onClick={toggleSaved}
      className={`absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border shadow-lg backdrop-blur-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300 ${isSaved ? "border-violet-300 bg-violet-500 text-white" : "border-white/15 bg-[#101321]/75 text-white hover:border-violet-300/60 hover:bg-violet-500/80"}`}
    >
      <svg
        aria-hidden="true"
        className="h-[18px] w-[18px]"
        fill={isSaved ? "currentColor" : "none"}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        viewBox="0 0 24 24"
      >
        <path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-4-6 4V4.75Z" />
      </svg>
    </button>
  );
}
