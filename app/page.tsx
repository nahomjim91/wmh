// app/page.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Homepage — layout.tsx handles metadata + schema.
// This file is purely compositional.
// ─────────────────────────────────────────────────────────────────────────────
import { Nav }                from "@/components/layout/Nav";
import { Footer }             from "@/components/layout/Footer";
import { StickyCTABar }       from "@/components/layout/StickyCTABar";
import { HeroSection }        from "@/components/sections/HeroSection";
import { SocialProofSection } from "@/components/sections/SocialProofSection";
import { ServicesSection }    from "@/components/sections/ServicesSection";
import { WhyUsSection }       from "@/components/sections/WhyUsSection";
import { GallerySection }     from "@/components/sections/GallerySection";
import { BookingSection }     from "@/components/sections/BookingSection";
import { LocationSection }    from "@/components/sections/LocationSection";
import { FinalCTASection }    from "@/components/sections/FinalCTASection";
import { CREAM }              from "@/lib/constants";

// overflow-x fix — layout.tsx handles fonts + schema
const globalCSS = `
  html, body {
    overflow-x: hidden;
    max-width: 100vw;
  }
`;

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: CREAM }}>
      <style>{globalCSS}</style>

      {/* Skip to main content — accessibility + SEO */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[999] focus:px-4 focus:py-2 focus:bg-[#49C5F6] focus:text-[#10253F] focus:font-semibold focus:text-sm"
      >
        Skip to main content
      </a>

      <Nav />

      <main id="main-content" className="overflow-x-hidden">
        {/*
          Each section has an aria-label so screen readers + Google
          can understand the page structure without seeing the visual headings.
        */}
        <HeroSection />

        <section aria-label="Customer Reviews">
          <SocialProofSection />
        </section>

        <section aria-label="Services">
          <ServicesSection />
        </section>

        <section aria-label="Why Choose WMH">
          <WhyUsSection />
        </section>

        <section aria-label="Photo Gallery">
          <GallerySection />
        </section>

        <section aria-label="Book an Appointment">
          <BookingSection />
        </section>

        <section aria-label="Location and Hours">
          <LocationSection />
        </section>

        <FinalCTASection />
      </main>

      <Footer />
      <StickyCTABar />
    </div>
  );
}