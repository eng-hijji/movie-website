import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 h-16 w-full border-b border-white/[0.08] bg-[#080d1b]/95 backdrop-blur-md">
      <div className="mx-auto flex h-full w-full max-w-[1280px] items-center justify-between px-4 sm:px-6 md:px-10">
        <Link href="/movies" aria-label="Movie Discovery home" className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-300 to-violet-500 text-[#111326] shadow-[0_4px_18px_rgba(139,92,246,0.25)]">
            <svg aria-hidden="true" className="h-[21px] w-[21px]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 3.5A1.5 1.5 0 0 0 2.5 5v14A1.5 1.5 0 0 0 4 20.5h16a1.5 1.5 0 0 0 1.5-1.5V8A1.5 1.5 0 0 0 20 6.5h-2.2l2.05-1.18-1-1.73-3.2 1.85-1.1-1.9-3.2 1.85-1.1-1.9-3.2 1.85L5.8 3.5H4Zm1.1 5h2.3v2.2H5.1V8.5Zm0 4.8h2.3v2.2H5.1v-2.2Zm0 4.8h2.3v1.4H5.1v-1.4Zm5.2-9.6h2.3v2.2h-2.3V8.5Zm0 4.8h2.3v2.2h-2.3v-2.2Zm0 4.8h2.3v1.4h-2.3v-1.4Zm5.2-9.6h2.3v2.2h-2.3V8.5Zm0 4.8h2.3v2.2h-2.3v-2.2Zm0 4.8h2.3v1.4h-2.3v-1.4Z" />
            </svg>
          </span>
          <span className="truncate text-[15px] font-semibold tracking-tight text-white sm:text-[18px]">Movie Discovery</span>
        </Link>

        <div className="flex h-full shrink-0 items-center gap-2 sm:gap-5 md:gap-8">
          <nav aria-label="Main navigation" className="flex h-full items-center gap-1 sm:gap-5 md:gap-8">
            <Link
              href="/movies"
              aria-label="Movies"
              aria-current="page"
              className="relative flex h-full items-center gap-2 px-2 text-[14px] font-medium text-[#c4b5fd] after:absolute after:bottom-0 after:left-2 after:right-2 after:h-0.5 after:rounded-full after:bg-[#8b5cf6] sm:px-0 sm:text-[15px] sm:after:left-0 sm:after:right-0"
            >
              <svg aria-hidden="true" className="h-[18px] w-[18px] sm:hidden" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4.5h16A1.5 1.5 0 0 1 21.5 6v12a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 18V6A1.5 1.5 0 0 1 4 4.5Zm3 0 3 5m3-5 3 5m3-5 2.5 4M2.5 10h19" />
              </svg>
              <span className="hidden sm:inline">Movies</span>
            </Link>
            <Link href="/watchlist" aria-label="Watchlist" className="flex h-full items-center gap-2 px-2 text-[14px] font-medium text-[#e5e7eb] transition-colors hover:text-white sm:px-0 sm:text-[15px]">
              <svg aria-hidden="true" className="h-[19px] w-[19px] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.9} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.8 8.7c0 4.1-8.8 10-8.8 10S3.2 12.8 3.2 8.7A4.2 4.2 0 0 1 11 6.4l1 1 1-1a4.2 4.2 0 0 1 7.8 2.3Z" />
              </svg>
              <span className="hidden sm:inline">Watchlist</span>
            </Link>
          </nav>

          <button aria-label="Toggle theme" className="flex h-9 w-9 items-center justify-center rounded-lg text-[#e5e7eb] transition-colors hover:bg-white/[0.07] hover:text-white">
            <svg aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M20.4 15.4A8.8 8.8 0 0 1 8.6 3.6 8.9 8.9 0 1 0 20.4 15.4Z" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
