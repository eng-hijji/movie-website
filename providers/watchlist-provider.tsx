"use client";

import type { TmdbMovie } from "@/lib/tmdb";
import { createContext, Dispatch, ReactNode, SetStateAction, useContext, useEffect, useState } from "react";

// i will need a watch list array for ids and an array for the actual movies
// so an array for the ids whichare numbers
// and an array with the movie details
// a setstate for the watch list and for the ids
interface Watch {
  isLoaded: boolean;
  watchlistIds: number[],
  // this one is faster for the save button
  setWatchListIds: Dispatch<SetStateAction<number[]>>;
  movies: WatchlistMovie[],
  setMovies: Dispatch<SetStateAction<WatchlistMovie[]>>;
}

export type WatchlistMovie = TmdbMovie & { addedAt?: number };

const watchProvider = createContext<undefined | Watch>(undefined)
export function WatchProvider({ children }: { children: ReactNode }) {
  const [watchlistIds, setWatchListIds] = useState<number[]>([]);
  const [movies, setMovies] = useState<WatchlistMovie[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('watchlist');
      if (saved) {
        setMovies(JSON.parse(saved))
      }
      const ids = localStorage.getItem('watchlistIds');
      if (ids) {
        setWatchListIds(JSON.parse(ids));
      }
    } catch (err) {
      console.log(err)
    } finally {
      setIsLoaded(true)
    }
  }, []);
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('watchlist', JSON.stringify(movies));

    } catch (error) {
      console.error("Failed to save favorites to localStorage:", error);
    }
  }, [movies, isLoaded]);
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem('watchlistIds', JSON.stringify(watchlistIds));

    } catch (error) {
      console.error("Failed to save favorites to localStorage:", error);
    }
  }, [watchlistIds, isLoaded]);
  return (
    <watchProvider.Provider value={{ isLoaded, watchlistIds, setWatchListIds, movies, setMovies }}>
      {children}
    </watchProvider.Provider>
  )

}
export function useWatch() {
  const context = useContext(watchProvider);
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context
}
