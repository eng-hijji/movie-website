import Image from "next/image";
import type { TmdbMovieDetails } from "@/lib/tmdb";

export default function MovieCast({ movie }: { movie: TmdbMovieDetails }) {
  const mainCast = movie.credits.cast.slice(0, 6);

  return (
    <section
      aria-labelledby="movie-cast-heading"
      className="mx-auto w-full max-w-[1280px] px-4 py-7 sm:px-6 md:px-10"
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 id="movie-cast-heading" className="m-0 text-xl font-bold tracking-tight text-white">
          Cast &amp; Crew
        </h2>
        <button
          type="button"
          className="inline-flex shrink-0 items-center gap-1 text-sm text-[#c7cce0] transition-colors hover:text-white"
        >
          See all
          <svg aria-hidden="true" className="h-4 w-4" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} viewBox="0 0 24 24">
            <path d="M5 12h14m-6-6 6 6-6 6" />
          </svg>
        </button>
      </div>

      {mainCast.length > 0 ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {mainCast.map((person) => {
            const profileUrl = person.profile_path
              ? `https://image.tmdb.org/t/p/w185${person.profile_path}`
              : null;

            return (
              <article key={`${person.id}-${person.order}`} className="flex min-w-0 flex-col items-center text-center">
                <div className="relative h-20 w-20 overflow-hidden rounded-full border border-white/10 bg-[#191b2d] shadow-[0_8px_24px_rgba(0,0,0,0.4)] sm:h-[88px] sm:w-[88px]">
                  {profileUrl ? (
                    <Image
                      src={profileUrl}
                      alt={`${person.name} portrait`}
                      fill
                      sizes="(max-width: 640px) 80px, 88px"
                      className="rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center px-2 text-xs text-[#aeb4ca]">
                      No photo
                    </div>
                  )}
                </div>
                <h3 className="mb-0 mt-3 w-full truncate text-sm font-semibold text-white" title={person.name}>
                  {person.name}
                </h3>
                <p className="mb-0 mt-1 w-full truncate text-xs text-[#aeb4ca]" title={person.character}>
                  {person.character || "Unknown role"}
                </p>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="m-0 text-sm text-[#aeb4ca]">Cast information is unavailable.</p>
      )}
    </section>
  );
}
