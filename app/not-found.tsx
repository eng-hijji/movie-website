import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden bg-[#101321] px-5 py-16 text-white sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_35%,rgba(139,92,246,0.2),transparent_55%)]"
      />

      <section className="w-full max-w-xl text-center">
        <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-2xl border border-violet-300/20 bg-violet-400/10 text-violet-200 shadow-[0_0_50px_rgba(139,92,246,0.12)]">
          <svg aria-hidden="true" className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18.5v-13Z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="m9 9 6 6m0-6-6 6" />
          </svg>
        </div>

        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-violet-300">
          404 · Scene not found
        </p>
        <h1 className="m-0 text-3xl font-extrabold tracking-tight sm:text-5xl">
          This page missed the premiere.
        </h1>
        <p className="mx-auto mb-0 mt-4 max-w-md text-sm leading-7 text-[#aeb4ca] sm:text-base">
          The address may be wrong, or the page may have left the collection. Let’s get you back to the movies.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/movies"
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-violet-500 px-5 text-sm font-semibold text-white transition hover:bg-violet-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
          >
            Browse movies
          </Link>
          <Link
            href="/watchlist"
            className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] px-5 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300"
          >
            Go to watchlist
          </Link>
        </div>
      </section>
    </main>
  );
}
