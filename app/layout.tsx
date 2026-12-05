import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import { WatchProvider } from "@/providers/watchlist-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : process.env.VERCEL_URL
          ? `https://${process.env.VERCEL_URL}`
          : "http://localhost:3000"),
  ),
  title: "Movie Discovery | Find Your Next Favorite Film",
  description:
    "Discover your next favorite movie. Explore popular films, search by genre, and save movies to your personal watchlist.",
  openGraph: {
    title: "Movie Discovery | Find Your Next Favorite Film",
    description:
      "Discover your next favorite movie. Explore popular films, search by genre, and save movies to your personal watchlist.",
    siteName: "Movie Discovery",
    type: "website",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1916,
        height: 821,
        alt: "Cinematic film reel and popcorn for Movie Discovery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Movie Discovery | Find Your Next Favorite Film",
    description:
      "Discover your next favorite movie. Explore popular films, search by genre, and save movies to your personal watchlist.",
    images: ["/images/hero.jpg"],
  },
};

function PageLoadingFallback() {
  return (
    <main
      className="flex min-h-screen items-center justify-center bg-[#101321] text-white"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-3 text-sm text-white/70">
        <span
          aria-hidden="true"
          className="h-5 w-5 animate-spin rounded-full border-2 border-white/25 border-t-white"
        />
        Loading page…
      </div>
      <span className="sr-only">Please wait while the page loads.</span>
    </main>
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <WatchProvider>
          <Suspense fallback={<PageLoadingFallback />}>{children}</Suspense>
        </WatchProvider>
      </body>
    </html>
  );
}
