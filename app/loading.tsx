export default function Loading() {
  return (
    <main
      aria-label="Loading page content"
      aria-busy="true"
      className="mx-auto min-h-[calc(100vh-4rem)] w-full max-w-[1280px] px-5 py-8 sm:px-6 md:px-10 md:py-10"
    >
      <div className="animate-pulse" aria-hidden="true">
        <div className="h-8 w-56 rounded-lg bg-white/10 sm:h-9 sm:w-72" />
        <div className="mt-3 h-4 w-72 max-w-full rounded bg-white/[0.07]" />

        <div className="mt-7 flex flex-wrap gap-3">
          <div className="h-11 w-full rounded-[10px] bg-white/[0.08] sm:w-[360px]" />
          <div className="h-11 w-[calc(50%-6px)] min-w-[138px] rounded-[10px] bg-white/[0.08] sm:w-[150px]" />
          <div className="h-11 w-full rounded-[10px] bg-white/[0.08] sm:w-[210px]" />
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {Array.from({ length: 12 }, (_, index) => (
            <div key={index} className="overflow-hidden rounded-xl border border-white/[0.06] bg-[#15192a]">
              <div className="aspect-[2/3] bg-white/[0.08]" />
              <div className="space-y-2 p-3 sm:p-3.5">
                <div className="h-4 w-4/5 rounded bg-white/10" />
                <div className="h-3 w-2/5 rounded bg-white/[0.07]" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Loading movies. Please wait.</span>
    </main>
  );
}
