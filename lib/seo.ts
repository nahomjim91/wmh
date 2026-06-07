// lib/seo.ts
// ─────────────────────────────────────────────────────────────────────────────
// Single source of truth for all SEO — metadata + JSON-LD schema.
// Import metadata into layout.tsx, schema into the <head> script tag.
// ─────────────────────────────────────────────────────────────────────────────
import type { Metadata } from "next";

// ── Site config ───────────────────────────────────────────────────────────────
export const SITE_URL  = "https://wmhbarbershop.ca";
export const SITE_NAME = "WMH Barber Shop";
export const OG_IMAGE  = `${SITE_URL}/og-image.jpg`;

// ── Page metadata ─────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default:  "WMH Barber Shop | Winnipeg Barber Shop & Men's Hair Salon",
    template: "%s | WMH Barber Shop",
  },

  description:
    "Looking for a trusted barber shop in Winnipeg? WMH Barber Shop offers professional haircuts, fades, beard trims, and grooming services at 612 Ellice Ave.",

  keywords: [
    "WMH Barber Shop",
    "Winnipeg barber shop",
    "barber Winnipeg",
    "haircut Winnipeg",
    "men's hair salon Winnipeg",
    "fade haircut Winnipeg",
    "skin fade Winnipeg",
    "beard trim Winnipeg",
    "line up haircut Winnipeg",
    "barber near me",
    "best barber Winnipeg",
    "mens haircut Winnipeg",
    "Ellice Avenue barber",
    "downtown Winnipeg barber",
    "Winnipeg grooming",
  ],

  authors:   [{ name: SITE_NAME }],
  creator:   SITE_NAME,
  publisher: SITE_NAME,

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title:       "WMH Barber Shop | Winnipeg Barber Shop",
    description: "Professional haircuts, fades, beard trims, and grooming services in Winnipeg. Walk-ins welcome at 612 Ellice Ave.",
    url:         SITE_URL,
    siteName:    SITE_NAME,
    locale:      "en_CA",
    type:        "website",
    images: [
      {
        url:    OG_IMAGE,
        width:  1200,
        height: 630,
        alt:    "WMH Barber Shop Winnipeg — Professional Haircuts & Fades",
      },
    ],
  },

  twitter: {
    card:        "summary_large_image",
    title:       "WMH Barber Shop | Winnipeg Barber Shop",
    description: "Professional men's haircuts, fades, beard trims, and grooming services in Winnipeg.",
    images:      [OG_IMAGE],
  },

  category: "Barber Shop",

  robots: {
    index:  true,
    follow: true,
    googleBot: {
      index:               true,
      follow:              true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet":       -1,
    },
  },

  // ── Verification placeholders ──
  // Uncomment and fill in once you have these:
  // verification: {
  //   google: "YOUR_GOOGLE_SITE_VERIFICATION_TOKEN",
  // },
};

// ── Local Business JSON-LD schema ─────────────────────────────────────────────
// Tells Google this is a real physical business with location, hours, rating.
export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type":    "BarberShop",

  name:      SITE_NAME,
  image:     `${SITE_URL}/logo.png`,
  url:       SITE_URL,
  telephone: "+1-204-505-3672",
  priceRange: "$$",

  address: {
    "@type":         "PostalAddress",
    streetAddress:   "612 Ellice Ave",
    addressLocality: "Winnipeg",
    addressRegion:   "MB",
    postalCode:      "R3G 0A3",
    addressCountry:  "CA",
  },

  geo: {
    "@type":    "GeoCoordinates",
    latitude:   "49.8928",
    longitude:  "-97.1599",
  },

  areaServed: {
    "@type": "City",
    name:    "Winnipeg",
  },

  // Opening hours — Schema.org format: DayOfWeek + opens/closes
  openingHoursSpecification: [
    {
      "@type":    "OpeningHoursSpecification",
      dayOfWeek:  ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens:      "10:00",
      closes:     "21:00",
    },
    {
      "@type":    "OpeningHoursSpecification",
      dayOfWeek:  ["Sunday"],
      opens:      "12:00",
      closes:     "20:30",
    },
  ],

  aggregateRating: {
    "@type":       "AggregateRating",
    ratingValue:   "4.8",
    bestRating:    "5",
    worstRating:   "1",
    reviewCount:   "154",
  },

  // Individual reviews — helps Google display stars in search results
  review: [
    {
      "@type": "Review",
      author:  { "@type": "Person", name: "John T." },
      reviewRating: {
        "@type":       "Rating",
        ratingValue:   "5",
        bestRating:    "5",
      },
      reviewBody:
        "They did a perfect hair cut. Ben gave me a hair cut and I am very happy. So if you want a hair cut I would recommend WMH Barber Shop.",
    },
    {
      "@type": "Review",
      author:  { "@type": "Person", name: "Shawn K." },
      reviewRating: {
        "@type":       "Rating",
        ratingValue:   "5",
        bestRating:    "5",
      },
      reviewBody:
        "Best prices on the best skin fades and mid fades. Straight razor shaves and hot towels also available. Walk-ins welcome but book to secure a seat — you won't be disappointed.",
    },
    {
      "@type": "Review",
      author:  { "@type": "Person", name: "Dario W." },
      reviewRating: {
        "@type":       "Rating",
        ratingValue:   "5",
        bestRating:    "5",
      },
      reviewBody:
        "Really enjoyed the service here. Easy parking and my trim was top notch. My barber was Philipos — check him out if you're looking for a proper trim.",
    },
  ],

  // Services offered — helps with service-specific searches
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name:    "Barber Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Classic Haircut",      price: "25", priceCurrency: "CAD" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Skin Fade / Mid Fade", price: "30", priceCurrency: "CAD" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Beard Trim & Lineup",  price: "15", priceCurrency: "CAD" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Hot Towel Shave",      price: "35", priceCurrency: "CAD" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Head Shave",           price: "25", priceCurrency: "CAD" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Scalp Treatment",      price: "20", priceCurrency: "CAD" } },
    ],
  },

  sameAs: [
    "https://maps.google.com/?cid=YOUR_GOOGLE_CID", // ✏️ replace with real Google Maps CID
  ],
};

// ── Breadcrumb schema — for inner pages (optional, unused on homepage) ─────────
export const breadcrumbSchema = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type":    "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type":    "ListItem",
    position:   i + 1,
    name:       item.name,
    item:       item.url,
  })),
});