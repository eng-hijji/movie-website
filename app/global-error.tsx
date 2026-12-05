"use client";

import Link from "next/link";
import type { CSSProperties } from "react";

const buttonStyle: CSSProperties = {
  display: "inline-flex",
  minHeight: 44,
  alignItems: "center",
  justifyContent: "center",
  border: "1px solid rgba(255,255,255,0.14)",
  borderRadius: 10,
  padding: "0 18px",
  color: "#ffffff",
  font: "inherit",
  fontWeight: 600,
  textDecoration: "none",
  cursor: "pointer",
};

export default function GlobalError({
  error,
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
          padding: 24,
          background: "radial-gradient(ellipse at top, #242044 0%, #101321 58%)",
          color: "#ffffff",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <main style={{ width: "100%", maxWidth: 520, textAlign: "center" }}>
          <div aria-hidden="true" style={{ margin: "0 auto 20px", display: "grid", height: 56, width: 56, placeItems: "center", border: "1px solid rgba(196,181,253,0.25)", borderRadius: 16, background: "rgba(139,92,246,0.14)", color: "#c4b5fd", fontSize: 26 }}>
            !
          </div>
          <p style={{ margin: "0 0 8px", color: "#c4b5fd", fontSize: 12, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase" }}>
            Movie Discovery
          </p>
          <h1 style={{ margin: "0 0 12px", fontSize: "clamp(28px, 6vw, 36px)", letterSpacing: "-0.03em" }}>
            This page hit a snag
          </h1>
          <p style={{ margin: "0 auto 26px", maxWidth: 420, color: "#aeb4ca", lineHeight: 1.7 }}>
            Something unexpected stopped this page from loading. You can try again or return to the movie collection.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 12 }}>
            <button
              onClick={() => retry()}
              style={{ ...buttonStyle, background: "rgba(255,255,255,0.06)" }}
            >
              Try again
            </button>
            <Link
              href="/movies"
              style={{ ...buttonStyle, borderColor: "#8b5cf6", background: "#8b5cf6" }}
            >
              Browse movies
            </Link>
          </div>
          {error.digest && (
            <p style={{ margin: "22px 0 0", color: "#777f9c", fontSize: 12 }}>
              Error reference: <code style={{ color: "#aeb4ca" }}>{error.digest}</code>
            </p>
          )}
        </main>
      </body>
    </html>
  );
}
