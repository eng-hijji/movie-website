import Image from "next/image";
import BackToDiscover from "@/components/BackToDiscover";
import MovieFacts from "@/components/MovieFacts";
import type { TmdbMovieDetails } from "@/lib/tmdb";

function formatRuntime(runtime: number | null) {
  if (!runtime) return null;

  const hours = Math.floor(runtime / 60);
  const minutes = runtime % 60;
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
}

export default function MovieHero({ movie }: { movie: TmdbMovieDetails }) {
  const year = movie.release_date?.slice(0, 4);
  const runtime = formatRuntime(movie.runtime);
  const rating = Number.isFinite(movie.vote_average)
    ? movie.vote_average.toFixed(1)
    : null;
  const trailer =
    movie.videos.results.find(
      (video) => video.site === "YouTube" && video.type === "Trailer" && video.official,
    ) ??
    movie.videos.results.find(
      (video) => video.site === "YouTube" && video.type === "Trailer",
    );
  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : null;
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  return (
    <section className="relative isolate overflow-hidden border-b border-white/[0.08] bg-[#101321]">
      {backdropUrl ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <Image
            src={backdropUrl}
            alt=""
            fill
            preload
            sizes="100vw"
            className="object-cover object-[center_38%]"
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(ellipse at 76% 30%, rgba(139,92,246,0.2), transparent 52%), linear-gradient(135deg, #191b2d, #101321 60%, #080d1b)",
          }}
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(90deg, #101321 0%, rgba(16,19,33,0.97) 24%, rgba(16,19,33,0.82) 52%, rgba(16,19,33,0.38) 100%), linear-gradient(0deg, #101321 0%, rgba(16,19,33,0.72) 18%, rgba(16,19,33,0.08) 58%, rgba(16,19,33,0.3) 100%), radial-gradient(ellipse at 78% 35%, rgba(139,92,246,0.12), transparent 52%)",
        }}
      />

      <div className="relative z-20 mx-auto w-full max-w-[1280px] px-4 pb-9 pt-7 sm:px-6 sm:pb-12 sm:pt-9 md:px-10">
        <BackToDiscover />

        <div className="grid items-center gap-7 sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-8 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-10">
          <div className="relative mx-auto aspect-[2/3] w-full max-w-[230px] overflow-hidden rounded-xl border border-white/15 bg-[#191b2d] shadow-[0_24px_80px_rgba(0,0,0,0.72),0_4px_18px_rgba(0,0,0,0.55)] ring-1 ring-white/10 sm:mx-0 sm:max-w-none">
            {posterUrl ? (
              <Image
                src={posterUrl}
                alt={`${movie.title} poster`}
                fill
                sizes="(max-width: 640px) 70vw, (max-width: 1024px) 190px, 250px"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center px-4 text-center text-sm text-[#aeb4ca]">
                Poster unavailable
              </div>
            )}
          </div>

          <div className="max-w-3xl py-1">
            <h1 className="m-0 text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.05] tracking-tight text-white drop-shadow-[0_3px_24px_rgba(0,0,0,0.6)]">
              {movie.title}
            </h1>

            {movie.tagline && (
              <p className="mb-0 mt-3 text-base italic leading-relaxed text-[#e5e7eb] drop-shadow sm:text-lg">
                {movie.tagline}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-[#d1d5db]">
              {year && <span>{year}</span>}
              {runtime && (
                <>
                  {year && <span aria-hidden="true">•</span>}
                  <span>{runtime}</span>
                </>
              )}
              {movie.genres.map((genre) => (
                <span
                  key={genre.id}
                  className="rounded-full border border-white/20 bg-[#101321]/55 px-3 py-1 text-xs text-white shadow-sm backdrop-blur-sm sm:text-sm"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            {rating && (
              <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#101321]/45 px-3 py-2 shadow-lg backdrop-blur-sm">
                <svg aria-hidden="true" className="h-5 w-5 text-[#f5c451]" viewBox="0 0 20 20" fill="currentColor">
                  <path d="m10 1.7 2.55 5.17 5.7.83-4.12 4.02.97 5.68L10 14.72l-5.1 2.68.97-5.68L1.75 7.7l5.7-.83L10 1.7Z" />
                </svg>
                <span className="font-semibold text-white">{rating}/10</span>
                <span className="text-sm text-[#c7cce0]">
                  ({movie.vote_count.toLocaleString()} votes)
                </span>
              </div>
            )}

            {trailer && (
              <div className="mt-5">
                <a
                  href={`https://www.youtube.com/watch?v=${trailer.key}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#101321] shadow-[0_8px_28px_rgba(0,0,0,0.35)] transition hover:-translate-y-0.5 hover:bg-[#e9e5ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300"
                >
                  <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M6 3.9c0-.77.84-1.25 1.5-.85l9.3 5.6a1 1 0 0 1 0 1.7l-9.3 5.6A1 1 0 0 1 6 15.1V3.9Z" />
                  </svg>
                  Watch Trailer
                </a>
              </div>
            )}

            {movie.overview && (
              <p className="mb-0 mt-5 max-w-2xl text-[15px] leading-relaxed text-[#f3f4f6] drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] sm:text-base">
                {movie.overview}
              </p>
            )}
          </div>
        </div>
      </div>

      <MovieFacts movie={movie} />
    </section>
  );
}
