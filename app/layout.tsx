// app/layout.tsx
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { metadata as siteMetadata, localBusinessSchema } from "@/lib/seo";
import "./globals.css";

export const metadata = siteMetadata;

// ── Local font — Algerian (client's brand font) ───────────────────────────────
// File must be at: app/fonts/AlgerianRegular.ttf
// next/font/local handles subsetting, zero-CLS, and self-hosting automatically.
const algerian = localFont({
  src: [
    {
      path: "./fonts/AlgerianRegular.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-algerian",
  // swap — text shows in fallback font immediately, swaps when loaded.
  // Prevents invisible text (FOIT) which hurts both UX and Core Web Vitals.
  display: "swap",
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-CA" className={`scroll-smooth ${algerian.variable}`}>
      {/*
        ✅ algerian.variable goes on <html> not <body> —
        CSS custom properties cascade down to all children including
        anything rendered in portals outside <body>.
      */}
      <head>
        {/* JSON-LD Local Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />

        {/*
          ✅ Preconnect only to origins still needed.
          Cinzel is gone (now local), so we only need:
          - fonts.googleapis.com + fonts.gstatic.com for Montserrat + Outfit
          - CloudFront CDN for barbershop images
        */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://d2xsxph8kpxj0f.cloudfront.net" />

        {/* Favicons */}
        <link rel="icon"             href="/favicon.ico" sizes="any" />
        <link rel="icon"             href="/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="icon"             href="/favicon-16x16.png" type="image/png" sizes="16x16" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest"         href="/site.webmanifest" />

        {/* Theme color */}
        <meta name="theme-color" content="#10253F" />

        {/* Local SEO geo tags */}
        <meta name="geo.region"    content="CA-MB" />
        <meta name="geo.placename" content="Winnipeg" />
        <meta name="geo.position"  content="49.8928;-97.1599" />
        <meta name="ICBM"          content="49.8928, -97.1599" />
      </head>

      {/*
        ✅ algerian.variable is on <html> above.
        <body> just needs the utility classes.
      */}
      <body className="bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}