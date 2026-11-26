import BackToDiscover from "@/components/BackToDiscover";

const castMembers = Array.from({ length: 6 }, (_, index) => index);
const providers = Array.from({ length: 4 }, (_, index) => index);
const movieCards = Array.from({ length: 3 }, (_, index) => index);
const facts = Array.from({ length: 5 }, (_, index) => index);

function Placeholder({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-md bg-white/[0.08] ${className}`} />;
}

export default function MovieLoading() {
  return (
    <main aria-label="Loading movie details" aria-busy="true" className="pb-10 text-white">
      <section className="relative isolate overflow-hidden border-b border-white/[0.08] bg-[#101321]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#101321] via-[#101321]/95 to-violet-950/20"
        />
        <div className="relative mx-auto w-full max-w-[1280px] px-4 pb-9 pt-7 sm:px-6 sm:pb-12 sm:pt-9 md:px-10">
          <BackToDiscover />
          <div className="grid gap-7 sm:grid-cols-[190px_1fr] sm:gap-8 lg:grid-cols-[250px_1fr] lg:gap-10">
            <Placeholder className="aspect-[2/3] w-full rounded-xl border border-white/[0.08] sm:max-h-[360px]" />
            <div className="flex flex-col justify-center gap-5 py-1">
              <Placeholder className="h-9 w-3/4 max-w-md sm:h-12" />
              <Placeholder className="h-5 w-full max-w-xl" />
              <div className="flex flex-wrap gap-2">
                <Placeholder className="h-7 w-16 rounded-full" />
                <Placeholder className="h-7 w-20 rounded-full" />
                <Placeholder className="h-7 w-24 rounded-full" />
              </div>
              <Placeholder className="h-10 w-32 rounded-lg" />
              <Placeholder className="h-11 w-40 rounded-full" />
              <div className="space-y-2">
                <Placeholder className="h-4 w-full max-w-2xl" />
                <Placeholder className="h-4 w-4/5 max-w-xl" />
              </div>
            </div>
          </div>

          <section
            aria-hidden="true"
            className="mt-7 grid grid-cols-2 gap-x-5 gap-y-3 border-t border-white/[0.08] pt-5 sm:grid-cols-3 lg:grid-cols-5"
          >
            {facts.map((item) => (
              <div key={item} className="flex items-center gap-3 py-2 lg:border-r lg:border-white/[0.08]">
                <Placeholder className="h-6 w-6 shrink-0 rounded-full" />
                <div className="min-w-0 flex-1 space-y-2">
                  <Placeholder className="h-3 w-16" />
                  <Placeholder className="h-3 w-24 max-w-full" />
                </div>
              </div>
            ))}
          </section>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-10">
        <section className="grid gap-8 py-7 lg:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]">
          <div>
            <div className="mb-5 flex items-center justify-between gap-4">
              <h2 className="m-0 text-xl font-bold tracking-tight text-white">Cast &amp; Crew</h2>
              <Placeholder className="h-4 w-16" />
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
              {castMembers.map((item) => (
                <div key={item} className="flex flex-col items-center gap-2 text-center">
                  <Placeholder className="h-20 w-20 rounded-full sm:h-[88px] sm:w-[88px]" />
                  <Placeholder className="mt-1 h-3 w-20 max-w-full" />
                  <Placeholder className="h-3 w-14 max-w-full" />
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5">
            <Placeholder className="mb-5 h-6 w-36" />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
              {providers.map((item) => <Placeholder key={item} className="h-16 rounded-xl" />)}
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
