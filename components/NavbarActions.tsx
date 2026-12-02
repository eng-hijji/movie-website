"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavbarActions() {
  const pathname = usePathname();
  const moviesActive = pathname.startsWith("/movies");
  const watchlistActive = pathname.startsWith("/watchlist");

  return (
    <div className="flex h-full shrink-0 items-center gap-2 sm:gap-5 md:gap-8">
      <nav aria-label="Main navigation" className="flex h-full items-center gap-1 sm:gap-5 md:gap-8">
        <Link
          href="/movies"
          aria-label="Movies"
          aria-current={moviesActive ? "page" : undefined}
          className={`relative flex h-full items-center gap-2 px-2 text-[14px] font-medium transition-colors sm:px-0 sm:text-[15px] ${moviesActive ? "text-[#c4b5fd] after:absolute after:bottom-0 after:left-2 after:right-2 after:h-0.5 after:rounded-full after:bg-[#8b5cf6] sm:after:left-0 sm:after:right-0" : "text-[#e5e7eb] hover:text-white"}`}
        >
          <svg aria-hidden="true" className="h-[18px] w-[18px] sm:hidden" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4.5h16A1.5 1.5 0 0 1 21.5 6v12a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 18V6A1.5 1.5 0 0 1 4 4.5Zm3 0 3 5m3-5 3 5m3-5 2.5 4M2.5 10h19" />
          </svg>
          <span className="hidden sm:inline">Movies</span>
        </Link>
        <Link
          href="/watchlist"
          aria-label="Watchlist"
          aria-current={watchlistActive ? "page" : undefined}
          className={`relative flex h-full items-center gap-2 px-2 text-[14px] font-medium transition-colors sm:px-0 sm:text-[15px] ${watchlistActive ? "text-[#c4b5fd] after:absolute after:bottom-0 after:left-2 after:right-2 after:h-0.5 after:rounded-full after:bg-[#8b5cf6] sm:after:left-0 sm:after:right-0" : "text-[#e5e7eb] hover:text-white"}`}
        >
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
  );
}
