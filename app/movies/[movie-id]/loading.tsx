import BackToDiscover from "@/components/BackToDiscover";

const castMembers = Array.from({ length: 6 }, (_, index) => index);
const movieCards = Array.from({ length: 3 }, (_, index) => index);

function Placeholder({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-md bg-white/[0.08] ${className}`} />;
}

export default function MovieLoading() {
  return (
    <main
      aria-label="Loading movie details"
      aria-busy="true"
      className="pb-10 text-white"
    >
      <section className="relative isolate overflow-hidden border-b border-white/[0.08] bg-[#101321]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#101321] via-[#101321]/95 to-violet-950/20" />
        <div className="relative mx-auto w-full max-w-[1280px] px-4 pb-9 pt-7 sm:px-6 sm:pb-12 sm:pt-9 md:px-10">
          <BackToDiscover />
          <div className="grid gap-7 sm:grid-cols-[190px_1fr] sm:gap-8 lg:grid-cols-[250px_1fr] lg:gap-10">
            <Placeholder className="aspect-[2/3] w-full rounded-xl border border-white/[0.08] sm:max-h-[360px]" />

            <div className="flex flex-col justify-center gap-5 py-1">
              <Placeholder className="h-4 w-32" />
              <div className="space-y-3">
                <Placeholder className="h-9 w-3/4 max-w-md sm:h-12" />
                <Placeholder className="h-5 w-full max-w-xl" />
              </div>
              <div className="flex flex-wrap gap-2">
                <Placeholder className="h-7 w-16 rounded-full" />
                <Placeholder className="h-7 w-20 rounded-full" />
                <Placeholder className="h-7 w-24 rounded-full" />
                <Placeholder className="h-7 w-20 rounded-full" />
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <Placeholder className="h-10 w-28" />
                <Placeholder className="h-10 w-28" />
              </div>
              <div className="flex flex-wrap gap-3">
                <Placeholder className="h-11 w-40 rounded-full" />
                <Placeholder className="h-11 w-48 rounded-full" />
                <Placeholder className="h-11 w-11 rounded-full" />
              </div>
              <div className="space-y-2">
                <Placeholder className="h-4 w-full max-w-2xl" />
                <Placeholder className="h-4 w-4/5 max-w-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-10">
        <section aria-hidden="true" className="grid grid-cols-2 gap-5 border-b border-white/[0.08] py-6 sm:grid-cols-3 lg:grid-cols-5">
          {castMembers.slice(0, 5).map((item) => (
            <div key={item} className="flex items-center gap-3 border-white/[0.08] sm:border-r sm:px-3 first:sm:pl-0">
              <Placeholder className="h-9 w-9 shrink-0 rounded-full" />
              <div className="min-w-0 flex-1 space-y-2">
                <Placeholder className="h-3 w-16" />
                <Placeholder className="h-3 w-24 max-w-full" />
              </div>
            </div>
          ))}
        </section>

        <section className="grid gap-8 py-7 lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]">
          <div>
            <div className="mb-5 flex items-center justify-between">
              <Placeholder className="h-6 w-32" />
              <Placeholder className="h-4 w-16" />
            </div>
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {castMembers.map((item) => (
                <div key={item} className="flex flex-col items-center gap-2 text-center">
                  <Placeholder className="h-16 w-16 rounded-full sm:h-20 sm:w-20" />
                  <Placeholder className="h-3 w-20 max-w-full" />
                  <Placeholder className="h-3 w-14 max-w-full" />
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5">
            <Placeholder className="mb-5 h-6 w-36" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
              {movieCards.map((item) => (
                <Placeholder key={item} className="h-16 rounded-xl" />
              ))}
              <Placeholder className="h-16 rounded-xl" />
            </div>
          </aside>
        </section>

        <section className="grid gap-8 border-t border-white/[0.08] py-7 lg:grid-cols-3">
          {["Trailers & Videos", "Similar Movies", "You Might Also Like"].map((title) => (
            <div key={title}>
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-lg font-semibold">{title}</h2>
                <Placeholder className="h-4 w-14" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {movieCards.map((item) => (
                  <Placeholder key={item} className="aspect-[2/3] rounded-xl border border-white/[0.08]" />
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
