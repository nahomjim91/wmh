// components/sections/BookingSection.tsx
"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import {
  SKY, NAVY, BG_CREAM,
  FONT_DISPLAY, FONT_BODY, labelStyle,
  INTERIOR_IMG, HOURS_GRID,
  SQUARE_BOOKING_URL,
} from "@/lib/constants";
import {
  staggerSlow, staggerFast,
  fadeUp, fadeUpDramatic,
  slideInLeft, slideInRight,
  scaleIn, clipReveal,
  hoverPop, tapPress, vpOnce,
} from "@/lib/animations";

const BREAKPOINT = 768;

export function BookingSection() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= BREAKPOINT);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <section id="booking" style={{ background: BG_CREAM, padding: "6rem 0" }}>
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "1fr 1fr" : "1fr",
            gap: isDesktop ? "3.5rem" : "2.5rem",
            alignItems: "start",
          }}
        >

          {/* ── Left ── */}
          <motion.div variants={staggerSlow} initial="hidden" whileInView="visible" viewport={vpOnce}>
            <SectionLabel>VI — Priority Booking</SectionLabel>

            <motion.h2
              variants={fadeUpDramatic}
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 700,
                fontSize: "clamp(2rem, 4vw, 3.2rem)",
                lineHeight: 1.1,
                color: NAVY,
                marginTop: "0.875rem",
                marginBottom: "1.25rem",
              }}
            >
              Book Your Spot<br />
              <span style={{ color: SKY }}>in Seconds</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              style={{
                fontFamily: FONT_BODY,
                fontWeight: 300,
                fontSize: "0.9rem",
                color: "rgba(16,37,63,0.55)",
                lineHeight: 1.75,
                marginBottom: "1.75rem",
                maxWidth: 400,
              }}
            >
              We use Square Appointments for fast, easy online booking.
              Pick your service, choose a time, and you&apos;re confirmed — no back-and-forth needed.
            </motion.p>

            {/* Bullet points */}
            <motion.div variants={staggerFast} style={{ display: "flex", flexDirection: "column", gap: "0.6rem", marginBottom: "2.5rem" }}>
              {[
                "Pick your service & preferred barber",
                "Choose a date and time that works for you",
                "Get an instant confirmation + reminder",
              ].map((item, i) => (
                <motion.div key={i} variants={slideInLeft} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <motion.span
                    style={{ width: 5, height: 5, background: SKY, borderRadius: "50%", flexShrink: 0 }}
                    whileInView={{ scale: [0, 1.4, 1] }}
                    viewport={vpOnce}
                    transition={{ delay: i * 0.1, duration: 0.4, ease: "easeOut" }}
                  />
                  <span style={{ fontFamily: FONT_BODY, fontSize: "0.875rem", color: "rgba(16,37,63,0.65)" }}>{item}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Interior photo — clip reveal */}
            <motion.div
              variants={clipReveal}
              className="gallery-img"
              style={{
                height: isDesktop ? 240 : 200,
                border: `1px solid rgba(73,197,246,0.2)`,
                overflow: "hidden",
              }}
            >
              <img
                src={INTERIOR_IMG}
                alt="WMH Barber Shop interior"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(16,37,63,0.5), transparent)" }} />
            </motion.div>
          </motion.div>

          {/* ── Right: Square CTA panel ── */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={vpOnce}
            style={{
              background: "rgba(255,255,255,0.5)",
              border: `1px solid rgba(73,197,246,0.2)`,
              padding: isDesktop ? "2.5rem" : "1.75rem 1.25rem",
              backdropFilter: "blur(8px)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: "1.75rem",
            }}
          >
            {/* Square icon mark */}
            <motion.div
              style={{
                width: 56,
                height: 56,
                background: NAVY,
                borderRadius: 4,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
              initial={{ rotate: -8, scale: 0.8, opacity: 0 }}
              whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
              viewport={vpOnce}
              transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.2 }}
              whileHover={{ rotate: 5, scale: 1.08 }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="2" stroke={SKY} strokeWidth="1.8" />
                <rect x="7" y="7" width="10" height="10" rx="1" fill={SKY} />
              </svg>
            </motion.div>

            {/* Heading + description */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={vpOnce}>
              <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "1.5rem", color: NAVY, marginBottom: "0.6rem" }}>
                Online Booking
              </h3>
              <p style={{ fontFamily: FONT_BODY, fontSize: "0.88rem", color: "rgba(16,37,63,0.55)", lineHeight: 1.7, maxWidth: 300 }}>
                Powered by Square Appointments. Secure, instant, and available 24/7 — book any time, from anywhere.
              </p>
            </motion.div>

            {/* Hours grid */}
            <motion.div
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={vpOnce}
              style={{
                width: "100%",
                background: "rgba(73,197,246,0.08)",
                border: `1px solid rgba(73,197,246,0.18)`,
                padding: "1rem 1.25rem",
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0.5rem 1rem",
              }}
            >
              {HOURS_GRID.map(([day, hours], i) => (
                <motion.div
                  key={i}
                  style={{ textAlign: "left" }}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={vpOnce}
                  transition={{ delay: i * 0.08 }}
                >
                  <div style={{ ...labelStyle, fontSize: "0.52rem", color: "rgba(73,197,246,0.8)" }}>{day}</div>
                  <div style={{ fontFamily: FONT_BODY, fontSize: "0.8rem", color: NAVY }}>{hours}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Primary CTA */}
            <motion.a
              href={SQUARE_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-solid"
              style={{
                width: "100%",
                textAlign: "center",
                fontSize: "0.72rem",
                padding: "1.1rem",
                display: "block",
                textDecoration: "none",
              }}
              whileHover={hoverPop}
              whileTap={tapPress}
            >
              Book Your Cut on Square
            </motion.a>

            {/* Divider */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", width: "100%" }}>
              <span style={{ flex: 1, height: "1px", background: "rgba(16,37,63,0.1)" }} />
              <span style={{ fontFamily: FONT_BODY, fontSize: "0.75rem", color: "rgba(16,37,63,0.35)" }}>or</span>
              <span style={{ flex: 1, height: "1px", background: "rgba(16,37,63,0.1)" }} />
            </div>

            {/* Phone CTA */}
            <motion.a
              href="tel:+12048001234"
              className="btn-gold"
              style={{
                width: "100%",
                textAlign: "center",
                fontSize: "0.7rem",
                padding: "0.9rem",
                display: "block",
                textDecoration: "none",
              }}
              whileHover={hoverPop}
              whileTap={tapPress}
            >
              Call +1 (204) 800-1234
            </motion.a>

            <p style={{ fontFamily: FONT_BODY, fontSize: "0.7rem", color: "rgba(16,37,63,0.3)", marginTop: "-0.75rem" }}>
              Prefer to walk in? You&apos;re always welcome — no appointment needed.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}