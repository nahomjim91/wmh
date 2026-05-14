"use client";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { StickyCTABar } from "@/components/layout/StickyCTABar";
import { HeroSection } from "@/components/sections/HeroSection";
import { SocialProofSection } from "@/components/sections/SocialProofSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyUsSection } from "@/components/sections/WhyUsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { BookingSection } from "@/components/sections/BookingSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { CREAM } from "@/lib/constants";
 
// ── Global CSS ────────────────────────────────────────────────────────────────
// Fonts + responsive layout helpers that can't live in Tailwind/CSS modules
const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Montserrat:wght@400;500;600;700&family=Outfit:wght@300;400;500;600&display=swap');
 
  @media (min-width: 768px) {
    .hidden-mobile        { display: flex !important; }
    .show-mobile          { display: none !important; }
    .gallery-grid-desktop { display: grid !important; }
    .gallery-grid-mobile  { display: none !important; }
    .sticky-cta-bar       { display: none !important; }
  }
  @media (max-width: 767px) {
    .hidden-mobile        { display: none !important; }
    .show-mobile          { display: flex !important; }
    .gallery-grid-desktop { display: none !important; }
    .gallery-grid-mobile  { display: grid !important; }
    .sticky-cta-bar       { display: flex !important; }
  }
`;

function App() {
  return (
    <ThemeProvider defaultTheme="dark">
      <div style={{ background: CREAM, minHeight: "100vh" }}>
              <style>{globalCSS}</style>

        <Nav />

        <main>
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
    </ThemeProvider>
  );
}

export default App;
