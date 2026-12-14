import Image from "next/image";
import Link from "next/link";
import { parseURL, singleValue, type MovieSearchParams } from "@/lib/tmdb";
import { Pagination } from "@/components/pagination";
import SaveMovieButton from "@/components/SaveMovieButton";

export type MovieGridProps = {
  params: MovieSearchParams;
};



export async function MovieGrid({ params }: MovieGridProps) {
  const movieResponse = await parseURL(params);
  const movies = movieResponse.results.slice(0, 20);
  const totalPages = Math.min(movieResponse.total_pages, 500);
  const query = singleValue(params.q)?.trim();

  return (
    <section className="mx-auto w-full max-w-[1280px] px-5 py-8 sm:px-6 md:px-10 md:py-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="m-0 text-xl font-bold tracking-tight text-white sm:text-2xl">
            {query ? `Results for "${query}"` : "Popular Movies"}
          </h2>
          <p className="mb-0 mt-1 text-sm text-[#aeb4ca]">
            {movieResponse.total_results.toLocaleString()} movies

          </p>
        </div>
      </div>

      {movies.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {movies.map((movie) => {
            const year = movie.release_date?.slice(0, 4) || "Year unknown";
            const rating = Number.isFinite(movie.vote_average)
              ? movie.vote_average.toFixed(1)
              : "N/A";
            const posterUrl = movie.poster_path
              ? `https://image.tmdb.org/t/p/w342${movie.poster_path}`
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
                    <h3 className="m-0 truncate text-sm font-semibold text-white sm:text-[15px]" title={movie.title}>
                      {movie.title}
                    </h3>
                    <div className="mt-2 flex items-center justify-between gap-2 text-xs text-[#b7bdd0] sm:text-sm">
                      <span>{year}</span>
                      <span className="inline-flex shrink-0 items-center gap-1 font-medium text-[#f5c451]" aria-label={`Rating ${rating} out of 10`}>
                        <svg aria-hidden="true" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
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
      ) : (
        <div className="rounded-xl border border-white/[0.07] bg-[#15192a] px-5 py-12 text-center">
          <p className="m-0 text-lg font-semibold text-white">No movies found</p>
          <p className="mb-0 mt-2 text-sm text-[#aeb4ca]">Try another search or adjust your filters.</p>
        </div>
      )}
      {movies.length > 0 && (
        <Pagination
          currentPage={movieResponse.page}
          totalPages={totalPages}
          searchParams={params}
        />
      )}
    </section>
  );
}
