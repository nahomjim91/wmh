/*
 * WMH Barber Shop — Home Page
 * Design: Dark Luxury Minimalism
 * Colors: #0D0D0D (bg) | #B8962E (gold) | #F0EDE8 (warm white)
 * Fonts: Cormorant Garamond (headings) | Outfit (body) | Montserrat (labels/CTA)
 * Sections: Nav → Hero → Social Proof → Services → Why Us → Gallery → Lead Capture → Map → Final CTA → Footer
 */
'use client';
import { useEffect, useRef, useState } from "react";
import { MapView } from "@/components/Map";
import { toast } from "sonner";

// ── Asset URLs ──────────────────────────────────────────────────────────────
const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/HUBiSyzs3LYqqn6DsvG3wm/wmh-hero-ADnzxRZip6AVMUxN44ZEwL.webp";
const INTERIOR_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/HUBiSyzs3LYqqn6DsvG3wm/wmh-interior-Cn4Bm6CVns6rKjbRVbbmDa.webp";
const FADE_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/HUBiSyzs3LYqqn6DsvG3wm/wmh-fade-PadcoRUk3tQsfieEcRsoPf.webp";
const BEARD_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663476927397/HUBiSyzs3LYqqn6DsvG3wm/wmh-beard-RMs7ncqdCJFs2X3iUQ4Lsq.webp";

const GALLERY_IMGS = [
  { src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=80", alt: "Classic fade haircut" },
  { src: FADE_IMG, alt: "Skin fade side profile" },
  { src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&q=80", alt: "Barber at work" },
  { src: BEARD_IMG, alt: "Beard grooming result" },
  { src: INTERIOR_IMG, alt: "WMH Barber Shop interior" },
  { src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&q=80", alt: "Premium haircut result" },
];

// ── useFadeIn hook ───────────────────────────────────────────────────────────
function useFadeIn(delay = 0) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => el.classList.add("visible"), delay);
          obs.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

// ── Stars component ──────────────────────────────────────────────────────────
function Stars({ count = 5 }: { count?: number }) {
  return (
    <div style={{ display: "flex", gap: 2 }}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 24 24" fill="#B8962E">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

// ── Shared styles ─────────────────────────────────────────────────────────────
const FONT_DISPLAY = "'Cormorant Garamond', serif";
const FONT_BODY = "'Outfit', sans-serif";
const FONT_LABEL = "'Montserrat', sans-serif";
const GOLD = "#B8962E";
const WHITE = "#F0EDE8";
const BG = "#0D0D0D";
const BG2 = "#111111";
const BG3 = "#141414";

const labelStyle: React.CSSProperties = {
  fontFamily: FONT_LABEL, fontSize: "0.6rem", fontWeight: 600,
  letterSpacing: "0.2em", textTransform: "uppercase" as const, color: GOLD,
};

// ── Navigation ───────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className={`sticky-nav ${scrolled ? "scrolled" : ""}`}>
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "1rem", paddingBottom: "1rem" }}>
        {/* Logo */}
        <button onClick={() => scrollTo("hero")} style={{ display: "flex", flexDirection: "column", lineHeight: 1, textAlign: "left", background: "none", border: "none" }}>
          <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "1.4rem", color: WHITE, letterSpacing: "0.05em" }}>WMH</span>
          <span style={{ ...labelStyle, fontSize: "0.5rem", letterSpacing: "0.3em", color: GOLD }}>Barber Shop</span>
        </button>

        {/* Desktop nav links */}
        <div style={{ display: "flex", alignItems: "center", gap: "2rem" }} className="hidden-mobile">
          {[["Services", "services"], ["Reviews", "reviews"], ["Gallery", "gallery"], ["Contact", "booking"]].map(([label, id]) => (
            <button key={id} onClick={() => scrollTo(id)} style={{ ...labelStyle, fontSize: "0.62rem", color: "rgba(240,237,232,0.6)", background: "none", border: "none", transition: "color 0.3s" }}
              onMouseEnter={e => (e.currentTarget.style.color = GOLD)}
              onMouseLeave={e => (e.currentTarget.style.color = "rgba(240,237,232,0.6)")}
            >{label}</button>
          ))}
        </div>

        {/* Desktop CTAs */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }} className="hidden-mobile">
          <a href="tel:+12048001234" className="btn-gold" style={{ padding: "0.55rem 1.4rem", fontSize: "0.62rem" }}>Call Now</a>
          <button onClick={() => scrollTo("booking")} className="btn-gold-solid" style={{ padding: "0.55rem 1.4rem", fontSize: "0.62rem" }}>Book Your Cut</button>
        </div>

        {/* Mobile hamburger */}
        <button style={{ display: "none", flexDirection: "column", gap: 5, padding: "0.5rem", background: "none", border: "none" }} className="show-mobile" onClick={() => setMenuOpen(!menuOpen)}>
          {[0, 1, 2].map(i => (
            <span key={i} style={{
              width: 22, height: 1.5, background: i === 1 && menuOpen ? "transparent" : menuOpen ? GOLD : WHITE, display: "block",
              transition: "all 0.3s",
              transform: i === 0 && menuOpen ? "rotate(45deg) translate(4px, 4px)" : i === 2 && menuOpen ? "rotate(-45deg) translate(4px, -4px)" : "none",
            }} />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: "rgba(13,13,13,0.98)", borderTop: `1px solid rgba(184,150,46,0.15)`, padding: "1.5rem 1.25rem 2rem" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            {[["Services", "services"], ["Reviews", "reviews"], ["Gallery", "gallery"], ["Contact", "booking"], ["Location", "location"]].map(([label, id]) => (
              <button key={id} onClick={() => scrollTo(id)} style={{ ...labelStyle, fontSize: "0.7rem", color: WHITE, textAlign: "left", background: "none", border: "none" }}>{label}</button>
            ))}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginTop: "0.5rem" }}>
              <a href="tel:+12048001234" className="btn-gold" style={{ textAlign: "center", padding: "0.8rem", fontSize: "0.65rem" }}>Call Now</a>
              <button onClick={() => scrollTo("booking")} className="btn-gold-solid" style={{ padding: "0.8rem", fontSize: "0.65rem", width: "100%" }}>Book Your Cut Now</button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

// ── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="hero" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <img src={HERO_IMG} alt="WMH Barber Shop" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 20%" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(105deg, rgba(13,13,13,0.95) 0%, rgba(13,13,13,0.7) 45%, rgba(13,13,13,0.25) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,13,13,0.98) 0%, rgba(13,13,13,0.3) 40%, transparent 70%)" }} />
      </div>

      <div className="container" style={{ position: "relative", zIndex: 1, paddingBottom: "5rem", paddingTop: "9rem" }}>
        <div style={{ maxWidth: 620 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.75rem" }}>
            <span style={{ width: "2.5rem", height: 1, background: GOLD, display: "block" }} />
            <span style={labelStyle}>Winnipeg, Manitoba · Est. WMH</span>
          </div>

          <h1 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(2.6rem, 5.5vw, 4.8rem)", lineHeight: 1.05, color: WHITE, marginBottom: "1.5rem" }}>
            Winnipeg's Go-To Spot<br />
            <em style={{ fontStyle: "italic", color: GOLD }}>for Clean Fades</em><br />
            &amp; Sharp Cuts
          </h1>

          <p style={{ fontFamily: FONT_BODY, fontWeight: 300, fontSize: "1rem", color: "rgba(240,237,232,0.7)", lineHeight: 1.75, marginBottom: "2.5rem", maxWidth: 460 }}>
            Professional barbering with consistent results — every visit.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.875rem", alignItems: "center" }}>
            <button onClick={() => scrollTo("booking")} className="btn-gold-solid" style={{ fontSize: "0.7rem", padding: "1rem 2.25rem" }}>
              Book Your Cut Now
            </button>
            <a href="tel:+12048001234" className="btn-gold" style={{ fontSize: "0.7rem", padding: "1rem 2.25rem" }}>
              Call Us
            </a>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "0.875rem", marginTop: "2.5rem" }}>
            <Stars />
            <span style={{ fontFamily: FONT_BODY, fontSize: "0.82rem", color: "rgba(240,237,232,0.55)" }}>
              4.9 rating · 100+ happy clients in Winnipeg
            </span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: "absolute", bottom: "2rem", right: "2.5rem", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
        <span style={{ ...labelStyle, fontSize: "0.5rem", color: "rgba(240,237,232,0.3)", writingMode: "vertical-rl" }}>Scroll</span>
        <div style={{ width: 1, height: 44, background: `linear-gradient(to bottom, ${GOLD}80, transparent)` }} />
      </div>
    </section>
  );
}

// ── Social Proof Section ──────────────────────────────────────────────────────
function SocialProofSection() {
  const ref = useFadeIn();
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const reviews = [
    { name: "Marcus T.", text: "Best barbershop in Winnipeg. Walked in without an appointment and got the cleanest fade I've ever had. Will not go anywhere else.", rating: 5, service: "Skin Fade" },
    { name: "Jordan K.", text: "Makes you look like a king every single time. The attention to detail is unmatched. My go-to spot for the past two years.", rating: 5, service: "Fade + Beard Trim" },
    { name: "David R.", text: "Consistent quality, friendly staff, and a great atmosphere. Exactly what a premium barbershop should be. Highly recommend.", rating: 5, service: "Classic Haircut" },
  ];

  return (
    <section id="reviews" style={{ background: BG, padding: "6rem 0" }}>
      <div className="container">
        <div ref={ref} className="fade-in">
          <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem", marginBottom: "3.5rem" }}>
            <span style={labelStyle}>II — Social Proof</span>
            <h2 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: 1.1, color: WHITE }}>
              Trusted by 100+ Clients<br />
              <em style={{ fontStyle: "italic", color: GOLD }}>in Winnipeg</em>
            </h2>
            <div style={{ display: "flex", alignItems: "center", gap: "0.875rem", marginTop: "0.25rem" }}>
              <Stars />
              <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "1.4rem", color: GOLD }}>4.9</span>
              <span style={{ fontFamily: FONT_BODY, fontSize: "0.82rem", color: "rgba(240,237,232,0.45)" }}>/ 5.0 on Google Reviews</span>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem", marginBottom: "3rem" }}>
            {reviews.map((r, i) => (
              <div key={i} className="review-card">
                <Stars count={r.rating} />
                <p style={{ fontFamily: FONT_BODY, fontSize: "0.9rem", lineHeight: 1.75, color: "rgba(240,237,232,0.78)", margin: "1rem 0 1.25rem", position: "relative", zIndex: 1 }}>
                  {r.text}
                </p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: FONT_LABEL, fontWeight: 600, fontSize: "0.72rem", color: WHITE }}>{r.name}</span>
                  <span style={{ ...labelStyle, fontSize: "0.55rem", color: GOLD }}>{r.service}</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center" }}>
            <button onClick={() => scrollTo("booking")} className="btn-gold" style={{ fontSize: "0.7rem", padding: "0.9rem 2.25rem" }}>
              Book Your Cut Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Services Section ──────────────────────────────────────────────────────────
function ServicesSection() {
  const ref = useFadeIn();
  const listRef = useFadeIn(100);
  const ctaRef = useFadeIn(200);
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const services = [
    { name: "Classic Haircut", desc: "Timeless cuts tailored to your style", price: "From $25" },
    { name: "Skin Fade / Mid Fade", desc: "Precision gradient fades, seamlessly blended", price: "From $30" },
    { name: "Beard Trim & Lineup", desc: "Sharp edges, defined shape, clean finish", price: "From $15" },
    { name: "Hot Towel Shave", desc: "Traditional straight-razor experience", price: "From $35" },
    { name: "Head Shave", desc: "Smooth, clean, perfectly finished", price: "From $25" },
    { name: "Scalp Treatment", desc: "Nourishing treatment for scalp health", price: "From $20" },
  ];

  return (
    <section id="services" style={{ background: BG2, padding: "6rem 0" }}>
      <div className="container">
        {/* Header row */}
        <div ref={ref} className="fade-in" style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2rem", marginBottom: "3rem", alignItems: "start" }}>
          <div style={{ display: "grid", gap: "2rem", gridTemplateColumns: "1fr" }} className="services-header-grid">
            <div>
              <span style={labelStyle}>III — Services</span>
              <h2 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3.2rem)", lineHeight: 1.1, color: WHITE, marginTop: "0.875rem", marginBottom: "1.25rem" }}>
                Services That Keep You<br />
                <em style={{ fontStyle: "italic", color: GOLD }}>Looking Sharp</em>
              </h2>
              <p style={{ fontFamily: FONT_BODY, fontWeight: 300, fontSize: "0.9rem", color: "rgba(240,237,232,0.55)", lineHeight: 1.75, marginBottom: "1.5rem", maxWidth: 400 }}>
                Walk-ins always welcome. No appointment needed — just show up and leave looking your best.
              </p>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.45rem 1rem", border: `1px solid rgba(184,150,46,0.3)` }}>
                <span style={{ width: 5, height: 5, borderRadius: "50%", background: GOLD, display: "block" }} />
                <span style={{ ...labelStyle, fontSize: "0.58rem" }}>Walk-ins Welcome</span>
              </div>
            </div>
          </div>
        </div>

        {/* Services list */}
        <div ref={listRef} className="fade-in">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "0 3rem" }}>
            {services.map((s, i) => (
              <div key={i} className="service-item">
                <div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 600, fontSize: "1.1rem", color: WHITE, marginBottom: "0.2rem" }}>{s.name}</div>
                  <div style={{ fontFamily: FONT_BODY, fontSize: "0.78rem", color: "rgba(240,237,232,0.4)" }}>{s.desc}</div>
                </div>
                <span style={{ fontFamily: FONT_LABEL, fontWeight: 600, fontSize: "0.72rem", color: GOLD, whiteSpace: "nowrap", marginLeft: "1rem" }}>{s.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div ref={ctaRef} className="fade-in" style={{ textAlign: "center", paddingTop: "3rem" }}>
          <button onClick={() => scrollTo("booking")} className="btn-gold-solid" style={{ fontSize: "0.7rem", padding: "1rem 2.5rem" }}>
            Book Your Cut Now
          </button>
        </div>
      </div>
    </section>
  );
}

// ── Why Choose Us Section ─────────────────────────────────────────────────────
function WhyUsSection() {
  const ref = useFadeIn();

  const reasons = [
    { num: "01", title: "Precision & Detail", desc: "Every cut is executed with meticulous attention. No rushed service — just perfect results." },
    { num: "02", title: "Consistent Quality", desc: "Same great cut, every single visit. You'll always walk out looking exactly how you want." },
    { num: "03", title: "Professional Environment", desc: "Friendly, welcoming atmosphere where you feel respected and comfortable." },
    { num: "04", title: "Efficient Service", desc: "We respect your time. Fast without being rushed — in and out looking sharp." },
    { num: "05", title: "Convenient Location", desc: "Located at 612 Ellice Ave, Winnipeg. Easy access with nearby transit routes." },
  ];

  return (
    <section id="why-us" style={{ background: BG, padding: "6rem 0", position: "relative", overflow: "hidden" }}>
      {/* Watermark */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(5rem, 16vw, 16rem)", color: "rgba(184,150,46,0.025)", whiteSpace: "nowrap", pointerEvents: "none", userSelect: "none", zIndex: 0 }}>
        WMH
      </div>

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div ref={ref} className="fade-in" style={{ marginBottom: "3.5rem" }}>
          <span style={labelStyle}>IV — Why Choose Us</span>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: 1.1, color: WHITE, marginTop: "0.875rem", marginBottom: "1rem" }}>
            Why Clients<br />
            <em style={{ fontStyle: "italic", color: GOLD }}>Keep Coming Back</em>
          </h2>
          <p style={{ fontFamily: FONT_BODY, fontWeight: 300, fontSize: "0.9rem", color: "rgba(240,237,232,0.55)", lineHeight: 1.75, maxWidth: 460, borderLeft: `2px solid ${GOLD}`, paddingLeft: "1.25rem" }}>
            "Precision cuts. Consistent results. Walk out confident every time."
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "2.5rem" }}>
          {reasons.map((r, i) => {
            const itemRef = useFadeIn(i * 80);
            return (
              <div key={i} ref={itemRef} className="fade-in gold-border-left">
                <div style={{ ...labelStyle, fontSize: "0.58rem", color: "rgba(184,150,46,0.45)", marginBottom: "0.6rem" }}>{r.num}</div>
                <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "1.25rem", color: WHITE, marginBottom: "0.5rem" }}>{r.title}</h3>
                <p style={{ fontFamily: FONT_BODY, fontWeight: 300, fontSize: "0.85rem", color: "rgba(240,237,232,0.5)", lineHeight: 1.7 }}>{r.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── Gallery Section ───────────────────────────────────────────────────────────
function GallerySection() {
  const ref = useFadeIn();

  return (
    <section id="gallery" style={{ background: BG2, padding: "6rem 0" }}>
      <div className="container">
        <div ref={ref} className="fade-in" style={{ marginBottom: "3rem" }}>
          <span style={labelStyle}>V — Gallery</span>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: 1.1, color: WHITE, marginTop: "0.875rem" }}>
            Real Cuts.<br />
            <em style={{ fontStyle: "italic", color: GOLD }}>Real Results.</em>
          </h2>
        </div>

        {/* Desktop gallery grid */}
        <div className="gallery-grid-desktop" style={{ display: "grid", gap: "0.625rem", gridTemplateColumns: "repeat(12, 1fr)", gridTemplateRows: "240px 240px" }}>
          <div className="gallery-img" style={{ gridColumn: "1 / 6", gridRow: "1 / 3" }}>
            <img src={GALLERY_IMGS[0].src} alt={GALLERY_IMGS[0].alt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div className="gallery-img" style={{ gridColumn: "6 / 10", gridRow: "1 / 2" }}>
            <img src={GALLERY_IMGS[1].src} alt={GALLERY_IMGS[1].alt} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
          </div>
          <div className="gallery-img" style={{ gridColumn: "10 / 13", gridRow: "1 / 2" }}>
            <img src={GALLERY_IMGS[2].src} alt={GALLERY_IMGS[2].alt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div className="gallery-img" style={{ gridColumn: "6 / 9", gridRow: "2 / 3" }}>
            <img src={GALLERY_IMGS[3].src} alt={GALLERY_IMGS[3].alt} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
          </div>
          <div className="gallery-img" style={{ gridColumn: "9 / 13", gridRow: "2 / 3" }}>
            <img src={GALLERY_IMGS[4].src} alt={GALLERY_IMGS[4].alt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        </div>

        {/* Mobile gallery grid */}
        <div className="gallery-grid-mobile" style={{ display: "none", gap: "0.625rem", gridTemplateColumns: "1fr 1fr" }}>
          {GALLERY_IMGS.map((img, i) => (
            <div key={i} className="gallery-img" style={{ height: 160 }}>
              <img src={img.src} alt={img.alt} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Lead Capture / Booking Section ────────────────────────────────────────────
function BookingSection() {
  const leftRef = useFadeIn();
  const rightRef = useFadeIn(150);
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.service) {
      toast.error("Please fill in your name, phone, and preferred service.");
      return;
    }
    setSubmitted(true);
    toast.success("Booking request received! We'll confirm shortly.");
  };

  return (
    <section id="booking" style={{ background: BG, padding: "6rem 0" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "3.5rem", alignItems: "start" }} className="booking-grid">
          {/* Left: copy */}
          <div ref={leftRef} className="fade-in">
            <span style={labelStyle}>VI — Priority Booking</span>
            <h2 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: 1.1, color: WHITE, marginTop: "0.875rem", marginBottom: "1.25rem" }}>
              Get Priority Booking<br />
              <em style={{ fontStyle: "italic", color: GOLD }}>&amp; Exclusive Offers</em>
            </h2>
            <p style={{ fontFamily: FONT_BODY, fontWeight: 300, fontSize: "0.9rem", color: "rgba(240,237,232,0.55)", lineHeight: 1.75, marginBottom: "1.75rem", maxWidth: 400 }}>
              Reserve your spot and get access to priority booking times and exclusive discounts for members.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", marginBottom: "2.5rem" }}>
              {["Priority booking times", "Exclusive member discounts", "No waiting — guaranteed slot"].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <span style={{ width: 4, height: 4, background: GOLD, borderRadius: "50%", flexShrink: 0 }} />
                  <span style={{ fontFamily: FONT_BODY, fontSize: "0.875rem", color: "rgba(240,237,232,0.6)" }}>{item}</span>
                </div>
              ))}
            </div>

            {/* Interior image */}
            <div className="gallery-img" style={{ height: 240 }}>
              <img src={INTERIOR_IMG} alt="WMH Barber Shop interior" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,13,13,0.7), transparent)" }} />
            </div>
          </div>

          {/* Right: form */}
          <div ref={rightRef} className="fade-in" style={{ background: BG3, border: `1px solid rgba(184,150,46,0.12)`, padding: "2.5rem" }}>
            {!submitted ? (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                <div>
                  <label style={{ ...labelStyle, fontSize: "0.58rem", color: "rgba(240,237,232,0.45)", display: "block", marginBottom: "0.5rem" }}>Full Name *</label>
                  <input className="form-input" type="text" placeholder="Your name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                </div>
                <div>
                  <label style={{ ...labelStyle, fontSize: "0.58rem", color: "rgba(240,237,232,0.45)", display: "block", marginBottom: "0.5rem" }}>Phone Number *</label>
                  <input className="form-input" type="tel" placeholder="+1 (204) 000-0000" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
                </div>
                <div>
                  <label style={{ ...labelStyle, fontSize: "0.58rem", color: "rgba(240,237,232,0.45)", display: "block", marginBottom: "0.5rem" }}>Email (Optional)</label>
                  <input className="form-input" type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                </div>
                <div>
                  <label style={{ ...labelStyle, fontSize: "0.58rem", color: "rgba(240,237,232,0.45)", display: "block", marginBottom: "0.5rem" }}>Preferred Service *</label>
                  <select className="form-select" value={form.service} onChange={e => setForm(f => ({ ...f, service: e.target.value }))}>
                    <option value="" disabled>Select a service</option>
                    <option value="classic">Classic Haircut — From $25</option>
                    <option value="fade">Skin Fade / Mid Fade — From $30</option>
                    <option value="beard">Beard Trim & Lineup — From $15</option>
                    <option value="shave">Hot Towel Shave — From $35</option>
                    <option value="headshave">Head Shave — From $25</option>
                    <option value="scalp">Scalp Treatment — From $20</option>
                  </select>
                </div>
                <button type="submit" className="btn-gold-solid" style={{ fontSize: "0.7rem", padding: "1rem", marginTop: "0.25rem", width: "100%", textAlign: "center" }}>
                  Book Your Cut Now
                </button>
                <p style={{ fontFamily: FONT_BODY, fontSize: "0.72rem", color: "rgba(240,237,232,0.3)", textAlign: "center" }}>
                  We'll confirm your booking within 1 hour.
                </p>
              </form>
            ) : (
              <div style={{ textAlign: "center", padding: "2.5rem 0" }}>
                <div style={{ width: 48, height: 48, border: `1px solid ${GOLD}`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="2">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "1.75rem", color: WHITE, marginBottom: "0.75rem" }}>Booking Request Sent</h3>
                <p style={{ fontFamily: FONT_BODY, fontSize: "0.875rem", color: "rgba(240,237,232,0.55)", lineHeight: 1.7 }}>
                  Thank you, {form.name}! We'll confirm your booking shortly. See you soon.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Map / Location Section ────────────────────────────────────────────────────
function LocationSection() {
  const ref = useFadeIn();
  const mapRef = useFadeIn(150);

  return (
    <section id="location" style={{ background: BG2, padding: "6rem 0" }}>
      <div className="container">
        <div ref={ref} className="fade-in" style={{ marginBottom: "3rem" }}>
          <span style={labelStyle}>VII — Location</span>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: 1.1, color: WHITE, marginTop: "0.875rem", marginBottom: "2rem" }}>
            Visit Us<br />
            <em style={{ fontStyle: "italic", color: GOLD }}>in Winnipeg</em>
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "2rem" }}>
            {[
              { label: "Address", lines: ["612 Ellice Ave", "Winnipeg, Manitoba"] },
              { label: "Hours", lines: ["Mon – Sat: 9am – 7pm", "Sunday: 10am – 5pm"] },
              { label: "Transit", lines: ["Bus routes nearby", "Easy access from downtown"] },
              { label: "Phone", lines: ["+1 (204) 800-1234", "Walk-ins welcome"] },
            ].map((item, i) => (
              <div key={i} className="gold-border-left">
                <div style={{ ...labelStyle, fontSize: "0.55rem", color: "rgba(184,150,46,0.55)", marginBottom: "0.4rem" }}>{item.label}</div>
                {item.lines.map((line, j) => (
                  <div key={j} style={{ fontFamily: FONT_BODY, fontSize: j === 0 ? "0.9rem" : "0.82rem", color: j === 0 ? WHITE : "rgba(240,237,232,0.5)" }}>
                    {item.label === "Phone" && j === 0 ? <a href="tel:+12048001234" style={{ color: WHITE, textDecoration: "none" }}>{line}</a> : line}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Map */}
        <div ref={mapRef} className="fade-in" style={{ height: 420, border: `1px solid rgba(184,150,46,0.12)`, overflow: "hidden" }}>
          <MapView
            initialCenter={{ lat: 49.8879, lng: -97.1384 }}
            initialZoom={15}
            className="w-full h-full"
            onMapReady={(map) => {
              new google.maps.marker.AdvancedMarkerElement({
                position: { lat: 49.8879, lng: -97.1384 },
                map,
                title: "WMH Barber Shop — 612 Ellice Ave",
              });
            }}
          />
        </div>
      </div>
    </section>
  );
}

// ── Final CTA Section ─────────────────────────────────────────────────────────
function FinalCTASection() {
  const ref = useFadeIn();
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="final-cta" style={{ background: BG, padding: "8rem 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <img src={BEARD_IMG} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(13,13,13,0.87)" }} />
      </div>

      <div className="container" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        <div ref={ref} className="fade-in">
          <span style={{ ...labelStyle, display: "block", marginBottom: "1.5rem" }}>VIII — Ready?</span>
          <h2 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(2.5rem, 6vw, 5rem)", lineHeight: 1.05, color: WHITE, marginBottom: "1.5rem" }}>
            Ready for Your<br />
            <em style={{ fontStyle: "italic", color: GOLD }}>Best Cut?</em>
          </h2>
          <p style={{ fontFamily: FONT_BODY, fontWeight: 300, fontSize: "1rem", color: "rgba(240,237,232,0.6)", lineHeight: 1.75, marginBottom: "3rem", maxWidth: 440, margin: "0 auto 3rem" }}>
            Walk in or book now — leave looking sharp.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}>
            <button onClick={() => scrollTo("booking")} className="btn-gold-solid" style={{ fontSize: "0.72rem", padding: "1.1rem 3rem" }}>
              Book Your Cut Now
            </button>
            <a href="tel:+12048001234" className="btn-gold" style={{ fontSize: "0.72rem", padding: "1.1rem 3rem" }}>
              Call +1 (204) 800-1234
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer style={{ background: "#080808", borderTop: `1px solid rgba(184,150,46,0.1)`, padding: "3rem 0 2rem" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "2.5rem", marginBottom: "2.5rem" }}>
          <div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "1.5rem", color: WHITE, letterSpacing: "0.05em", marginBottom: "0.2rem" }}>WMH</div>
            <div style={{ ...labelStyle, fontSize: "0.5rem", letterSpacing: "0.3em", color: GOLD, marginBottom: "1rem" }}>Barber Shop</div>
            <p style={{ fontFamily: FONT_BODY, fontSize: "0.78rem", color: "rgba(240,237,232,0.35)", lineHeight: 1.65 }}>
              Precision cuts. Consistent results.<br />Walk out confident every time.
            </p>
          </div>

          <div>
            <div style={{ ...labelStyle, fontSize: "0.58rem", color: GOLD, marginBottom: "1rem" }}>Navigate</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
              {[["Services", "services"], ["Reviews", "reviews"], ["Gallery", "gallery"], ["Book Now", "booking"], ["Location", "location"]].map(([label, id]) => (
                <button key={id} onClick={() => scrollTo(id)} style={{ fontFamily: FONT_BODY, fontSize: "0.82rem", color: "rgba(240,237,232,0.4)", textAlign: "left", background: "none", border: "none", transition: "color 0.3s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = WHITE)}
                  onMouseLeave={e => (e.currentTarget.style.color = "rgba(240,237,232,0.4)")}
                >{label}</button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ ...labelStyle, fontSize: "0.58rem", color: GOLD, marginBottom: "1rem" }}>Contact</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
              <a href="tel:+12048001234" style={{ fontFamily: FONT_BODY, fontSize: "0.82rem", color: "rgba(240,237,232,0.4)", textDecoration: "none" }}>+1 (204) 800-1234</a>
              <span style={{ fontFamily: FONT_BODY, fontSize: "0.82rem", color: "rgba(240,237,232,0.4)" }}>612 Ellice Ave, Winnipeg</span>
              <span style={{ fontFamily: FONT_BODY, fontSize: "0.82rem", color: "rgba(240,237,232,0.4)" }}>Mon–Sat: 9am–7pm</span>
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "1.5rem", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
          <span style={{ fontFamily: FONT_BODY, fontSize: "0.72rem", color: "rgba(240,237,232,0.22)" }}>
            © {new Date().getFullYear()} WMH Barber Shop. All rights reserved.
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Stars count={5} />
            <span style={{ fontFamily: FONT_BODY, fontSize: "0.72rem", color: "rgba(240,237,232,0.22)" }}>4.9 on Google</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ── Sticky CTA Bar (mobile) ───────────────────────────────────────────────────
function StickyCTABar() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="sticky-cta-bar" style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 99,
      background: "rgba(13,13,13,0.97)", borderTop: `1px solid rgba(184,150,46,0.2)`,
      padding: "0.75rem 1.25rem", display: "flex", gap: "0.75rem",
      transform: visible ? "translateY(0)" : "translateY(100%)",
      transition: "transform 0.4s ease",
    }}>
      <a href="tel:+12048001234" style={{ flex: 1, ...labelStyle, fontSize: "0.62rem", border: `1px solid ${GOLD}`, color: GOLD, padding: "0.75rem", textAlign: "center", textDecoration: "none" }}>
        Call Now
      </a>
      <button onClick={() => scrollTo("booking")} style={{ flex: 2, ...labelStyle, fontSize: "0.62rem", background: GOLD, color: BG, padding: "0.75rem", border: "none" }}>
        Book Your Cut Now
      </button>
    </div>
  );
}

// ── Main Home Component ───────────────────────────────────────────────────────
export default function Home() {
  return (
    <div style={{ background: BG, minHeight: "100vh" }}>
      <style>{`
        @media (min-width: 768px) {
          .hidden-mobile { display: flex !important; }
          .show-mobile { display: none !important; }
          .gallery-grid-desktop { display: grid !important; }
          .gallery-grid-mobile { display: none !important; }
          .booking-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 767px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
          .gallery-grid-desktop { display: none !important; }
          .gallery-grid-mobile { display: grid !important; }
          .sticky-cta-bar { display: flex !important; }
        }
        @media (min-width: 768px) {
          .sticky-cta-bar { display: none !important; }
        }
      `}</style>
      <Nav />
      <HeroSection />
      <SocialProofSection />
      <ServicesSection />
      <WhyUsSection />
      <GallerySection />
      <BookingSection />
      <LocationSection />
      <FinalCTASection />
      <Footer />
      <StickyCTABar />
    </div>
  );
}
