const skeletonMovies = Array.from({ length: 20 }, (_, index) => index);

export default function MovieGridSkeleton() {
  return (
    <section
      aria-label="Loading movies"
      aria-busy="true"
      className="w-full max-w-[1280px] mx-auto px-6 md:px-[40px] py-10"
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="h-7 w-40 rounded-md bg-white/[0.08] animate-pulse" />
        <div className="h-4 w-24 rounded bg-white/[0.06] animate-pulse" />
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {skeletonMovies.map((movie) => (
          <div key={movie} className="min-w-0">
            <div className="aspect-[2/3] overflow-hidden rounded-xl border border-white/[0.06] bg-[#191b2d] animate-pulse">
              <div className="h-full w-full bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent" />
            </div>
            <div className="mt-3 space-y-2">
              <div className="h-4 w-4/5 rounded bg-white/[0.08] animate-pulse" />
              <div className="flex items-center justify-between">
                <div className="h-3 w-16 rounded bg-white/[0.05] animate-pulse" />
                <div className="h-3 w-10 rounded bg-white/[0.05] animate-pulse" />
              </div>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
