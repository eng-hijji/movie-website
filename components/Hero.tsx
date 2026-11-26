import Image from "next/image";
import { Suspense } from "react";
import SearchAndFilters from "./SearchAndFilters";
import SearchAndFiltersSkeleton from "./SearchAndFiltersSkeleton";
import { movieGenres } from "@/lib/movie-options";

export default function Hero() {
  return (
    <section className="relative isolate w-full overflow-hidden border-b border-white/[0.04] bg-[#080d1b]">
      <div className="pointer-events-none absolute inset-y-0 right-0 z-0 w-full opacity-70 sm:w-[72%] sm:opacity-85 lg:w-[62%]">
        <Image
          src="/images/Cinematic Popcorn and Film Reel.png"
          alt=""
          fill
          priority
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 72vw, 62vw"
          className="object-cover object-[68%_center] sm:object-right"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "linear-gradient(90deg, #080d1b 0%, rgba(8,13,27,0.96) 26%, rgba(8,13,27,0.72) 52%, rgba(8,13,27,0.2) 100%), linear-gradient(0deg, #101321 0%, rgba(16,19,33,0) 40%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-5 pb-7 pt-9 text-left sm:px-6 sm:pb-8 sm:pt-11 md:px-10 md:pt-12">
        <h1 className="m-0 max-w-[600px] text-[clamp(2.15rem,5vw,3.5rem)] font-extrabold leading-[1.08] tracking-[-0.035em] text-white">
          Discover Your
          <span className="block bg-gradient-to-r from-[#c4b5fd] to-[#8b5cf6] bg-clip-text text-transparent">
            Next Favorite Movie
          </span>
        </h1>

        <p className="mb-0 mt-3 max-w-[460px] text-[15px] leading-relaxed text-[#c7cce0] sm:mt-4 sm:text-[17px]">
          Search, filter and explore thousands of movies
        </p>

        <Suspense fallback={<SearchAndFiltersSkeleton />}>
          <SearchAndFilters genres={movieGenres} />
        </Suspense>
      </div>
    </section>
  );
}
