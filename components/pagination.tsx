"use client";

import { getPagination } from "@/lib/pagination";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

type Props = {
  currentPage: number;
  totalPages: number;
};

export function Pagination({ currentPage, totalPages }: Props) {
  const path = usePathname();
  const searchParams = useSearchParams();
  const pages = getPagination(totalPages, currentPage, 1, 1);

  function getUrl(page: number) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(page));
    return `${path}?${params.toString()}`;
  }

  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Movie pages"
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      {pages.map((page, index) => {
        if (page === "...") {
          return (
            <span
              key={`ellipsis-${index}`}
              className="px-2 text-white/50"
              aria-hidden="true"
            >
              …
            </span>
          );
        }

        const isCurrentPage = page === currentPage;
        return (
          <Link
            key={page}
            href={getUrl(page)}
            aria-current={isCurrentPage ? "page" : undefined}
            aria-label={
              isCurrentPage ? `Page ${page}, current page` : `Go to page ${page}`
            }
            className={`flex h-10 min-w-10 items-center justify-center rounded-lg border px-3 text-sm font-medium transition ${
              isCurrentPage
                ? "border-violet-400 bg-violet-500 text-white"
                : "border-white/10 bg-white/[0.04] text-white/75 hover:border-violet-400/50 hover:bg-white/[0.08] hover:text-white"
            }`}
          >
            {page}
          </Link>
        );
      })}
    </nav>
  );
}
