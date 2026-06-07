// app/layout.tsx
import type { ReactNode } from "react";
import { metadata as siteMetadata, localBusinessSchema } from "@/lib/seo";
import "./globals.css";

// ── Re-export metadata for Next.js to pick up automatically ──────────────────
export const metadata = siteMetadata;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-CA" className="scroll-smooth">
      <head>
        {/* ── JSON-LD Local Business Schema ──────────────────────────────────
            Injected as a raw <script> tag so Google can parse it.
            Next.js does not handle JSON-LD via the metadata API —
            it must go here directly.
        ─────────────────────────────────────────────────────────────────── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />

        {/* ── Preconnect to font + image origins for faster load ────────── */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://d2xsxph8kpxj0f.cloudfront.net" />

        {/* ── Favicon set ───────────────────────────────────────────────────
            Place these files in /public:
            favicon.ico, favicon-16x16.png, favicon-32x32.png,
            apple-touch-icon.png, site.webmanifest
        ─────────────────────────────────────────────────────────────────── */}
        <link rel="icon"             href="/favicon.ico" sizes="any" />
        <link rel="icon"             href="/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="icon"             href="/favicon-16x16.png" type="image/png" sizes="16x16" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest"         href="/site.webmanifest" />

        {/* ── Theme color — browser UI chrome matches brand navy ──────────── */}
        <meta name="theme-color" content="#10253F" />

        {/* ── Geo tags — reinforce local SEO for Winnipeg ─────────────────── */}
        <meta name="geo.region"      content="CA-MB" />
        <meta name="geo.placename"   content="Winnipeg" />
        <meta name="geo.position"    content="49.8928;-97.1599" />
        <meta name="ICBM"            content="49.8928, -97.1599" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}