// ─────────────────────────────────────────────────────────────────────────────
// lib/constants.ts
// Single source of truth for brand tokens, assets, and static data.
// ─────────────────────────────────────────────────────────────────────────────
import type { CSSProperties } from "react";

// ── Square ────────────────────────────────────────────────────────────────────
// ✏️ Replace with your real Square Appointments URL
export const SQUARE_BOOKING_URL =
  "https://squareup.com/appointments/book/YOUR_LOCATION_ID_HERE";

// ── Brand colors ──────────────────────────────────────────────────────────────
export const SKY    = "#49C5F6";
export const NAVY   = "#10253F";
export const CREAM  = "#F5F0B5";
export const BEIGE  = "#EAD9A3";
export const BEIGE2 = "#EFE3A2";

// Accent — use sparingly: badges, price highlights, availability indicators
export const LIME   = "#CCFD7F";

// Section backgrounds — alternate cream / beige down the page
export const BG_CREAM = CREAM;
export const BG_BEIGE = BEIGE2;

// ── Typography ────────────────────────────────────────────────────────────────
export const FONT_DISPLAY = "var(--font-algerian)";
export const FONT_BODY    = "'Outfit', sans-serif";
export const FONT_LABEL   = "'Montserrat', sans-serif";

// Shared label style — used across every section header + nav
export const labelStyle: CSSProperties = {
  fontFamily:    FONT_LABEL,
  fontSize:      "0.6rem",
  fontWeight:    600,
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  color:         NAVY,
};

// ── Image assets ──────────────────────────────────────────────────────────────
const CDN = "https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/HUBiSyzs3LYqqn6DsvG3wm";

export const HERO_IMG     = `${CDN}/wmh-hero-ADnzxRZip6AVMUxN44ZEwL.webp`;
export const INTERIOR_IMG = `${CDN}/wmh-interior-Cn4Bm6CVns6rKjbRVbbmDa.webp`;
export const FADE_IMG     = `${CDN}/wmh-fade-PadcoRUk3tQsfieEcRsoPf.webp`;
export const BEARD_IMG    = `${CDN}/wmh-beard-RMs7ncqdCJFs2X3iUQ4Lsq.webp`;

export const GALLERY_IMGS = [
  { src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=80", alt: "Classic fade haircut" },
  { src: FADE_IMG,     alt: "Skin fade side profile" },
  { src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&q=80", alt: "Barber at work" },
  { src: BEARD_IMG,    alt: "Beard grooming result" },
  { src: INTERIOR_IMG, alt: "WMH Barber Shop interior" },
  { src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&q=80", alt: "Premium haircut result" },
] as const;

// ── Static data ───────────────────────────────────────────────────────────────
export const REVIEWS = [
  {
    name:    "Marcus T.",
    text:    "Best barbershop in Winnipeg. Walked in without an appointment and got the cleanest fade I've ever had. Will not go anywhere else.",
    rating:  5,
    service: "Skin Fade",
  },
  {
    name:    "Jordan K.",
    text:    "Makes you look like a king every single time. The attention to detail is unmatched. My go-to spot for the past two years.",
    rating:  5,
    service: "Fade + Beard Trim",
  },
  {
    name:    "David R.",
    text:    "Consistent quality, friendly staff, and a great atmosphere. Exactly what a premium barbershop should be. Highly recommend.",
    rating:  5,
    service: "Classic Haircut",
  },
] as const;

export const SERVICES = [
  { name: "Classic Haircut",      desc: "Timeless cuts tailored to your style",             price: "From $25" },
  { name: "Skin Fade / Mid Fade", desc: "Precision gradient fades, seamlessly blended",      price: "From $30" },
  { name: "Beard Trim & Lineup",  desc: "Sharp edges, defined shape, clean finish",           price: "From $15" },
  { name: "Hot Towel Shave",      desc: "Traditional straight-razor experience",              price: "From $35" },
  { name: "Head Shave",           desc: "Smooth, clean, perfectly finished",                  price: "From $25" },
  { name: "Scalp Treatment",      desc: "Nourishing treatment for scalp health",              price: "From $20" },
] as const;

export const REASONS = [
  { num: "01", title: "Precision & Detail",       desc: "Every cut executed with meticulous attention. No rushed service — just perfect results." },
  { num: "02", title: "Consistent Quality",       desc: "Same great cut, every single visit. You'll always walk out exactly how you want." },
  { num: "03", title: "Professional Environment", desc: "Friendly, welcoming atmosphere where you feel respected and comfortable." },
  { num: "04", title: "Efficient Service",        desc: "We respect your time. Fast without being rushed — in and out looking sharp." },
  { num: "05", title: "Convenient Location",      desc: "Located at 612 Ellice Ave, Winnipeg. Easy access with nearby transit routes." },
] as const;

export const LOCATION_INFO = [
  { label: "Address", lines: ["612 Ellice Ave", "Winnipeg, Manitoba"] },
  { label: "Hours",   lines: ["Mon – Sat: 9am – 7pm", "Sunday: 10am – 5pm"] },
  { label: "Transit", lines: ["Bus routes nearby", "Easy access from downtown"] },
  { label: "Phone",   lines: ["+1 (204) 800-1234", "Walk-ins welcome"] },
] as const;

export const HOURS_GRID = [
  ["Mon – Fri", "9 am – 7 pm"],
  ["Saturday",  "9 am – 7 pm"],
  ["Sunday",    "10 am – 5 pm"],
  ["Walk-ins",  "Always welcome"],
] as const;

export const NAV_LINKS = [
  ["Services", "services"],
  ["Reviews",  "reviews"],
  ["Gallery",  "gallery"],
  ["Contact",  "booking"],
] as const;

export const FOOTER_NAV_LINKS = [
  ["Services", "services"],
  ["Reviews",  "reviews"],
  ["Gallery",  "gallery"],
  ["Book Now", "booking"],
  ["Location", "location"],
] as const;

// ── Helpers ───────────────────────────────────────────────────────────────────
export function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}