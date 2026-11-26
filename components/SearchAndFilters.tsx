"use client";


import { usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { movieSortOptions } from "@/lib/movie-options";

export default function SearchAndFilters({ genres = [] }: { genres?: { id: number; name: string }[] }) {
  const router = useRouter();
  const pathname = usePathname()
  const searchParams = useSearchParams();
  const url = new URLSearchParams(searchParams);
  const [text, setText] = useState(url.get('q') ?? '');

  function push(mutate: (p: URLSearchParams) => void) {
    let params = new URLSearchParams(searchParams.toString());
    mutate(params);
    params.delete('page');
    let qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname)

  }

  useEffect(() => {
    if (text.trim() === url.get('q')?.trim()) return
    const timer = setTimeout(() => {
      push(p => {
        if (text.trim()) p.set('q', text.trim());
        else {
          p.delete('q')
        }

      })
    }, 400)
    return () => clearTimeout(timer)
  }, [text]);
  function update(type: 'sort' | 'genre', value: string) {

    push((p) => {

      if (value) p.set(type, value)
      else {
        p.delete(type)
      }
    })

  }


  return (
    <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-3.5">
      {/* Search Input */}
      <div className="relative h-[44px] w-full max-w-full sm:w-[360px]">
        <svg className="absolute left-[16px] top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-zinc-400 pointer-events-none" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="Search for movies..."

          className="w-full h-[44px] rounded-[10px] bg-[rgba(30,30,60,0.85)] text-white text-[15px] pl-[44px] pr-[16px] border-none outline-none placeholder-zinc-400"
          value={text}
          onChange={(e) => { setText(e.target.value) }}
        />
      </div>

      {/* Genre Select */}
      <div className="relative h-[44px] w-[calc(50%-6px)] min-w-[138px] sm:w-[150px]">
        <select
          className="w-full h-[44px] rounded-[10px] bg-[rgba(30,30,60,0.85)] text-white text-[15px] px-[16px] border-none outline-none appearance-none cursor-pointer"
          aria-label="Filter by genre"
          value={searchParams.get('genre') ?? ''}
          onChange={(e) => update('genre', e.target.value)}
        >
          <option value="">All Genres</option>
          {genres.map((g) => (
            <option key={g.id} value={g.id}>{g.name}</option>
          ))}
        </select>
        <div className="absolute right-[16px] top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* Sort Select */}
      <div className="relative h-[44px] w-full sm:w-[210px]">
        <select
          className="w-full h-[44px] rounded-[10px] bg-[rgba(30,30,60,0.85)] text-white text-[15px] px-[16px] border border-white/[0.1] outline-none appearance-none cursor-pointer"
          aria-label="Sort options"
          value={searchParams.get('sort') ?? 'popularity.desc'}
          onChange={(e) => update('sort', e.target.value)}
        >
          {movieSortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              Sort by: {option.label}
            </option>
          ))}
        </select>
        <div className="absolute right-[16px] top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  );
}
