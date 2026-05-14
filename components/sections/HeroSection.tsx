// components/sections/HeroSection.tsx
"use client";
import { motion } from "framer-motion";
import { Stars } from "@/components/ui/Stars";
import {
  SKY, NAVY, CREAM, BEIGE2,
  FONT_DISPLAY, FONT_BODY, labelStyle,
  HERO_IMG,
  scrollTo,
} from "@/lib/constants";
import {
  staggerHero, staggerFast,
  fadeUp, fadeUpSm, fadeUpDramatic,
  hoverPop, tapPress,
} from "@/lib/animations";

export function HeroSection() {
  return (
    <section
      id="hero"
      style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "flex-end", overflow: "hidden" }}
    >
      {/* Background — cinematic zoom on mount */}
      <motion.div
        style={{ position: "absolute", inset: 0, zIndex: 0 }}
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <img
          src={HERO_IMG}
          alt="WMH Barber Shop"
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 20%" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(105deg, rgba(16,37,63,0.93) 0%, rgba(16,37,63,0.72) 45%, rgba(16,37,63,0.28) 100%)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(16,37,63,0.97) 0%, rgba(16,37,63,0.3) 40%, transparent 70%)" }} />
      </motion.div>

      {/* Sky-blue top stripe */}
      <motion.div
        style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: SKY, zIndex: 2, transformOrigin: "left" }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1, paddingBottom: "5rem", paddingTop: "9rem" }}>
        <motion.div style={{ maxWidth: 620 }} variants={staggerHero} initial="hidden" animate="visible">

          {/* Location label */}
          <motion.div variants={fadeUpSm} style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.75rem" }}>
            <motion.span
              style={{ width: "2.5rem", height: 2, background: SKY, display: "block", transformOrigin: "left" }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
            <span style={{ ...labelStyle, color: BEIGE2 }}>Winnipeg, Manitoba · Est. WMH</span>
          </motion.div>

          {/* H1 — line-by-line stagger */}
          <motion.h1 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(2.4rem, 5.5vw, 4.5rem)", lineHeight: 1.1, color: CREAM, marginBottom: "1.5rem", letterSpacing: "0.04em" }}>
            {[
              { text: "Winnipeg's Go-To Spot", color: CREAM },
              { text: "for Clean Fades",       color: SKY,  italic: true },
              { text: "& Sharp Cuts",           color: CREAM },
            ].map((line, i) => (
              <motion.span
                key={i}
                variants={fadeUpDramatic}
                style={{ display: "block", color: line.color, fontStyle: line.italic ? "italic" : "normal" }}
              >
                {line.text}
              </motion.span>
            ))}
          </motion.h1>

          {/* Sub-copy */}
          <motion.p
            variants={fadeUp}
            style={{ fontFamily: FONT_BODY, fontWeight: 300, fontSize: "1rem", color: "rgba(245,240,181,0.75)", lineHeight: 1.75, marginBottom: "2.5rem", maxWidth: 460 }}
          >
            Professional barbering with consistent results — every visit.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={staggerFast} style={{ display: "flex", flexWrap: "wrap", gap: "0.875rem", alignItems: "center" }}>
            <motion.button
              onClick={() => scrollTo("booking")}
              className="btn-gold-solid"
              style={{ fontSize: "0.7rem", padding: "1rem 2.25rem" }}
              variants={fadeUp}
              whileHover={hoverPop}
              whileTap={tapPress}
            >
              Book Your Cut Now
            </motion.button>
            <motion.a
              href="tel:+12048001234"
              className="btn-gold"
              style={{ fontSize: "0.7rem", padding: "1rem 2.25rem" }}
              variants={fadeUp}
              whileHover={hoverPop}
              whileTap={tapPress}
            >
              Call Us
            </motion.a>
          </motion.div>

          {/* Rating */}
          <motion.div variants={fadeUpSm} style={{ display: "flex", alignItems: "center", gap: "0.875rem", marginTop: "2.5rem" }}>
            <Stars />
            <span style={{ fontFamily: FONT_BODY, fontSize: "0.82rem", color: "rgba(245,240,181,0.5)" }}>
              4.9 rating · 100+ happy clients in Winnipeg
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{ position: "absolute", bottom: "2rem", right: "2.5rem", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span style={{ ...labelStyle, fontSize: "0.5rem", color: "rgba(245,240,181,0.35)", writingMode: "vertical-rl" }}>Scroll</span>
        <motion.div
          style={{ width: 1, height: 44, background: `linear-gradient(to bottom, ${SKY}80, transparent)` }}
          animate={{ scaleY: [1, 0.4, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
