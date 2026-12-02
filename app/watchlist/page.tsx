import WatchlistGrid from "@/components/WatchlistGrid";

export default function WatchlistPage() {
  return (
    <div className="min-h-screen bg-[#101321] text-white">
      <main className="mx-auto w-full max-w-[1280px] px-5 py-8 sm:px-6 md:px-10 md:py-10">
        <h1 className="m-0 text-2xl font-bold tracking-tight sm:text-3xl">
          My Watchlist
        </h1>

        <WatchlistGrid />
      </main>
    </div>
  );
}
