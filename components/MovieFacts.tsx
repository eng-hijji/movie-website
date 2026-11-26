import type { ReactNode } from "react";
import type { TmdbMovieDetails } from "@/lib/tmdb";

function formatReleaseDate(value: string) {
  if (!value) return "Unknown";

  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return "Unknown";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function formatRuntime(runtime: number | null) {
  if (!runtime) return "Unknown";

  const hours = Math.floor(runtime / 60);
  const minutes = runtime % 60;
  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
}

function formatMoney(amount: number) {
  if (amount <= 0) return "Unknown";

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(amount);
}

function Fact({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3 border-white/[0.08] py-2 sm:px-3 lg:border-r lg:last:border-r-0 lg:first:pl-0 relative z-99">
      <span className="shrink-0 text-[#c7cce0]">{icon}</span>
      <div className="min-w-0">
        <p className="m-0 text-xs text-[#aeb4ca]">{label}</p>
        <p className="mb-0 mt-1 truncate text-sm font-medium text-white">{value}</p>
      </div>
    </div>
  );
}

function FactIcon({ type }: { type: "calendar" | "clock" | "language" | "budget" | "revenue" }) {
  const paths = {
    calendar: <path d="M8 2v4m8-4v4M4 9h16M5 4h14a1 1 0 0 1 1 1v14H4V5a1 1 0 0 1 1-1Z" />,
    clock: <path d="M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />,
    language: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
    budget: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v5c0 1.7 3.6 3 8 3 1.2 0 2.4-.1 3.4-.3M4 10v5c0 1.7 3.6 3 8 3 1.2 0 2.4-.1 3.4-.3M4 15v4c0 1.7 3.6 3 8 3 1.2 0 2.4-.1 3.4-.3M20 11v8m-3-3 3 3 3-3" /></>,
    revenue: <path d="m3 17 6-6 4 4 8-9m-6 0h6v6" />,
  };

  return (
    <svg aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} viewBox="0 0 24 24">
      {paths[type]}
    </svg>
  );
}

export default function MovieFacts({ movie }: { movie: TmdbMovieDetails }) {
  const language = movie.spoken_languages.find((item) => item.english_name)?.english_name || "Unknown";
  const facts = [
    { label: "Release Date", value: formatReleaseDate(movie.release_date), icon: "calendar" as const },
    { label: "Runtime", value: formatRuntime(movie.runtime), icon: "clock" as const },
    { label: "Language", value: language, icon: "language" as const },
    { label: "Budget", value: formatMoney(movie.budget), icon: "budget" as const },
    { label: "Revenue", value: formatMoney(movie.revenue), icon: "revenue" as const },
  ];

  return (
    <section
      aria-label="Movie details"
      className="mx-auto grid w-full max-w-[1280px] grid-cols-2 gap-x-5 gap-y-3 border-b border-white/[0.08] px-4 py-5 sm:grid-cols-3 sm:px-6 sm:py-6 md:px-10 lg:grid-cols-5"
    >
      {facts.map((fact) => (
        <Fact
          key={fact.label}
          icon={<FactIcon type={fact.icon} />}
          label={fact.label}
          value={fact.value}
        />
      ))}
    </section>
  );
}
