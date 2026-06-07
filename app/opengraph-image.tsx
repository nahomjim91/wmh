// app/opengraph-image.tsx
// Next.js auto-generates /og-image at build time from this file.
// This is the fallback OG image — replace with a real photo once you have one.
import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt     = "WMH Barber Shop Winnipeg — Professional Haircuts & Fades";
export const size    = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#10253F",
          width:  "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "serif",
          position: "relative",
        }}
      >
        {/* Sky-blue top bar */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 8, background: "#49C5F6" }} />
        {/* Sky-blue bottom bar */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 8, background: "#49C5F6" }} />

        {/* Logo */}
        <div style={{ fontSize: 96, fontWeight: 700, color: "#F5F0B5", letterSpacing: "0.08em", marginBottom: 8 }}>
          WMH
        </div>
        <div style={{ fontSize: 18, color: "#49C5F6", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 40 }}>
          Barber Shop
        </div>

        {/* Divider */}
        <div style={{ width: 80, height: 2, background: "#49C5F6", marginBottom: 40 }} />

        {/* Tagline */}
        <div style={{ fontSize: 32, color: "#F5F0B5", letterSpacing: "0.02em", marginBottom: 16 }}>
          Professional Haircuts &amp; Fades
        </div>
        <div style={{ fontSize: 22, color: "rgba(245,240,181,0.6)", letterSpacing: "0.05em" }}>
          612 Ellice Ave, Winnipeg · (204) 505-3672
        </div>

        {/* Rating */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 32 }}>
          <div style={{ fontSize: 20, color: "#49C5F6" }}>★★★★★</div>
          <div style={{ fontSize: 18, color: "rgba(245,240,181,0.5)" }}>4.8 · 150+ Reviews on Google</div>
        </div>
      </div>
    ),
    { ...size }
  );
}