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
  title: "Movie Website",
  description: "Discover and explore movies",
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
