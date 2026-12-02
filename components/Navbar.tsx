import { Suspense } from "react";
import Link from "next/link";
import NavbarActions from "@/components/NavbarActions";

function NavbarActionsFallback() {
  return (
    <div
      aria-hidden="true"
      className="flex h-full w-[120px] shrink-0 items-center justify-end gap-2 sm:w-[230px] sm:gap-5 md:gap-8"
    >
      <span className="h-4 w-5 rounded bg-white/[0.08] sm:w-12" />
      <span className="h-4 w-5 rounded bg-white/[0.08] sm:w-[68px]" />
      <span className="h-9 w-9 rounded-lg bg-white/[0.06]" />
    </div>
  );
}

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

        <Suspense fallback={<NavbarActionsFallback />}>
          <NavbarActions />
        </Suspense>
      </div>
    </header>
  );
}
