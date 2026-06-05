// app/page.tsx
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

const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Montserrat:wght@400;500;600;700&family=Outfit:wght@300;400;500;600&display=swap');

  /*
    Root overflow fix — prevents ANY fixed/absolute child from
    causing horizontal scroll on mobile. Add to layout.tsx if
    you have one, otherwise keep it here.
  */
  html, body {
    overflow-x: hidden;
    max-width: 100vw;
  }
`;

export default function Home() {
  return (
    // ✅ overflow-x-hidden on the root div as a second layer of protection
    <div className="min-h-screen overflow-x-hidden" style={{ background: CREAM }}>
      <style>{globalCSS}</style>

      <Nav />

      <main className="overflow-x-hidden">
        <HeroSection />
        <SocialProofSection />
        <ServicesSection />
        <WhyUsSection />
        <GallerySection />
        <BookingSection />
        <LocationSection />
        <FinalCTASection />
      </main>

      <Footer />
      <StickyCTABar />
    </div>
  );
}