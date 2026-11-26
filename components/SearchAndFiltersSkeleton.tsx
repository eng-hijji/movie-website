export default function SearchAndFiltersSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-3.5"
    >
      <div className="flex h-[44px] w-full max-w-full items-center gap-3 rounded-[10px] border border-white/[0.06] bg-[rgba(30,30,60,0.85)] px-4 sm:w-[360px]">
        <div className="h-[18px] w-[18px] shrink-0 rounded-full bg-white/[0.09] animate-pulse" />
        <div className="h-3 w-36 max-w-[70%] rounded bg-white/[0.08] animate-pulse" />
      </div>

      <div className="flex h-[44px] w-[calc(50%-6px)] min-w-[138px] items-center justify-between rounded-[10px] border border-white/[0.06] bg-[rgba(30,30,60,0.85)] px-4 sm:w-[150px]">
        <div className="h-3 w-20 rounded bg-white/[0.08] animate-pulse" />
        <div className="h-2 w-2 rounded-sm bg-white/[0.08] animate-pulse" />
      </div>

      <div className="flex h-[44px] w-full items-center justify-between rounded-[10px] border border-white/[0.06] bg-[rgba(30,30,60,0.85)] px-4 sm:w-[210px]">
        <div className="h-3 w-32 max-w-[80%] rounded bg-white/[0.08] animate-pulse" />
        <div className="h-2 w-2 rounded-sm bg-white/[0.08] animate-pulse" />
      </div>
    </div>
  );
}
