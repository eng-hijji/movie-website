"use client";

import Link from "next/link";

export default function GlobalError({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          display: "grid",
          minHeight: "100vh",
          placeItems: "center",
          margin: 0,
          background: "#101321",
          color: "#ffffff",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <main style={{ maxWidth: 480, padding: 24, textAlign: "center" }}>
          <h1 style={{ marginBottom: 12, fontSize: 32 }}>Something went wrong</h1>
          <p style={{ margin: "0 0 24px", color: "#aeb4ca", lineHeight: 1.6 }}>
            We could not load this page because an unexpected error occurred. Please return to the main page and try again.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 12 }}>
            <button
              onClick={() => retry()}
              style={{
                border: "1px solid rgba(255,255,255,0.16)",
                borderRadius: 10,
                padding: "10px 16px",
                background: "rgba(255,255,255,0.06)",
                color: "#ffffff",
                cursor: "pointer",
                font: "inherit",
              }}
            >
              Try again
            </button>
            <Link
              href="/"
              style={{
                display: "inline-flex",
                alignItems: "center",
                borderRadius: 10,
                padding: "10px 16px",
                background: "#8b5cf6",
                color: "#ffffff",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Return to main page
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
