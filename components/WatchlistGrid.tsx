"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import SaveMovieButton from "@/components/SaveMovieButton";
import { useWatch, type WatchlistMovie } from "@/providers/watchlist-provider";
import { movieGenres } from "@/lib/movie-options";

export default function WatchlistGrid() {
  const { isLoaded, movies } = useWatch();
  const [genre, setGenre] = useState("");
  const [sortBy, setSortBy] = useState("added-desc");
  const [search, setSearch] = useState("");
  const [displayedMovies, setDisplayedMovies] = useState(movies);

  useEffect(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase();
    const filtered = movies.filter((movie) => {
      const matchesGenre = !genre || movie.genre_ids.includes(Number(genre));
      const matchesTitle = movie.title.toLocaleLowerCase().startsWith(normalizedSearch);
      return matchesGenre && matchesTitle;
    });
    const sorted = [...filtered].sort((a, b) => compareMovies(a, b, sortBy));
    setDisplayedMovies(sorted);
  }, [movies, genre, sortBy, search]);

  function filterMoviesByGenre(genreId: string) {
    setGenre(genreId);
  }

  function changeSort(sortValue: string) {
    setSortBy(sortValue);
  }

  if (!isLoaded) return null;

  return (
    <section className="mt-6">
      <div className="mb-6 flex flex-wrap items-center gap-3 sm:gap-3.5">
        <div className="w-full sm:w-[360px]">
          <label className="sr-only" htmlFor="watchlist-search">Search your watchlist</label>
          <div className="relative">
            <svg aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-zinc-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z" />
            </svg>
            <input id="watchlist-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search your watchlist..." className="h-11 w-full rounded-[10px] bg-[rgba(30,30,60,0.85)] pl-11 pr-4 text-[15px] text-white placeholder-zinc-400 outline-none focus-visible:ring-2 focus-visible:ring-violet-400" />
          </div>
        </div>

        <div className="relative w-[calc(50%-6px)] min-w-[138px] sm:w-[180px]">
          <label className="sr-only" htmlFor="watchlist-genre">Filter by genre</label>
          <select id="watchlist-genre" value={genre} onChange={(event) => filterMoviesByGenre(event.target.value)} className="h-11 w-full appearance-none rounded-[10px] bg-[rgba(30,30,60,0.85)] px-4 pr-10 text-[15px] text-white outline-none focus-visible:ring-2 focus-visible:ring-violet-400">
            <option value="">All Genres</option>
            {movieGenres.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
          <svg aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
          </svg>
        </div>

        <div className="relative w-full sm:w-[220px]">
          <label className="sr-only" htmlFor="watchlist-sort">Sort watchlist</label>
          <select id="watchlist-sort" value={sortBy} onChange={(event) => changeSort(event.target.value)} className="h-11 w-full appearance-none rounded-[10px] border border-white/[0.1] bg-[rgba(30,30,60,0.85)] px-4 pr-10 text-[15px] text-white outline-none focus-visible:ring-2 focus-visible:ring-violet-400">
            <option value="added-desc">Sort by: Recently added</option>
            <option value="added-asc">Sort by: Oldest added</option>
            <option value="release-desc">Sort by: Newest release</option>
            <option value="release-asc">Sort by: Oldest release</option>
            <option value="title-asc">Sort by: Title (A to Z)</option>
            <option value="rating-desc">Sort by: Rating (highest first)</option>
          </select>
          <svg aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
          </svg>
        </div>
      </div>

      {displayedMovies.length === 0 ? (
        <div className="rounded-xl border border-white/[0.07] bg-[#15192a] px-5 py-12 text-center">
          {movies.length === 0 ? (
            <>
              <h2 className="m-0 text-lg font-semibold text-white">Your watchlist is empty</h2>
              <Link href="/movies" className="mt-4 inline-flex min-h-11 items-center justify-center rounded-lg bg-violet-500 px-5 text-sm font-semibold text-white transition hover:bg-violet-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300">
                Discover movies
              </Link>
            </>
          ) : (
            <h2 className="m-0 text-lg font-semibold text-white">
              {search.trim() ? "No movies match your search" : "No movies match this genre"}
            </h2>
          )}
        </div>
      ) : (


        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {displayedMovies.map((movie) => {
            const year = movie.release_date?.slice(0, 4) || "Year unknown";
            const rating = Number.isFinite(movie.vote_average)
              ? movie.vote_average.toFixed(1)
              : "N/A";
            const posterUrl = movie.poster_path
              ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
              : null;

            return (
              <article
                key={movie.id}
                className="group relative min-w-0 overflow-hidden rounded-xl border border-white/[0.06] bg-[#15192a] transition duration-200 hover:-translate-y-1 hover:border-violet-400/40 hover:shadow-[0_12px_28px_rgba(0,0,0,0.25)]"
              >
                <SaveMovieButton movie={movie} />
                <Link href={`/movies/${movie.id}`} className="block">
                  <div className="relative aspect-[2/3] overflow-hidden bg-[#202438]">
                    {posterUrl ? (
                      <Image
                        src={posterUrl}
                        alt={`${movie.title} poster`}
                        fill
                        sizes="(max-width: 640px) 45vw, (max-width: 768px) 30vw, (max-width: 1024px) 22vw, (max-width: 1280px) 18vw, 15vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center px-3 text-center text-sm text-[#aeb4ca]">
                        Poster unavailable
                      </div>
                    )}
                  </div>

                  <div className="p-3 sm:p-3.5">
                    <h3
                      className="m-0 truncate text-sm font-semibold text-white sm:text-[15px]"
                      title={movie.title}
                    >
                      {movie.title}
                    </h3>
                    <div className="mt-2 flex items-center justify-between gap-2 text-xs text-[#b7bdd0] sm:text-sm">
                      <span>{year}</span>
                      <span
                        aria-label={`Rating ${rating} out of 10`}
                        className="inline-flex shrink-0 items-center gap-1 font-medium text-[#f5c451]"
                      >
                        <svg
                          aria-hidden="true"
                          className="h-3.5 w-3.5"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path d="m10 1.7 2.55 5.17 5.7.83-4.12 4.02.97 5.68L10 14.72l-5.1 2.68.97-5.68L1.75 7.7l5.7-.83L10 1.7Z" />
                        </svg>
                        {rating}
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

function compareMovies(a: WatchlistMovie, b: WatchlistMovie, sortBy: string) {
  switch (sortBy) {
    case "added-asc":
    case "added-desc": {
      // Older localStorage entries have no addedAt; keep those after dated entries.
      if (a.addedAt == null) return b.addedAt == null ? 0 : 1;
      if (b.addedAt == null) return -1;
      return sortBy === "added-asc" ? a.addedAt - b.addedAt : b.addedAt - a.addedAt;
    }
    case "release-asc":
    case "release-desc": {
      const aDate = a.release_date || "";
      const bDate = b.release_date || "";
      if (!aDate) return bDate ? 1 : 0;
      if (!bDate) return -1;
      return sortBy === "release-asc"
        ? aDate.localeCompare(bDate)
        : bDate.localeCompare(aDate);
    }
    case "title-asc":
      return a.title.localeCompare(b.title);
    case "rating-desc":
      return b.vote_average - a.vote_average;
    default:
      return 0;
  }
}
