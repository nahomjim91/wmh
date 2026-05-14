// components/sections/FinalCTASection.tsx
"use client";
import { motion } from "framer-motion";
import {
  SKY, CREAM, BEIGE2, BG_CREAM,
  FONT_DISPLAY, FONT_BODY, labelStyle,
  BEARD_IMG,
  scrollTo,
} from "@/lib/constants";
import {
  staggerHero, staggerFast,
  fadeUp, fadeUpSm, fadeUpDramatic,
  hoverPop, tapPress, vpOnce,
} from "@/lib/animations";

export function FinalCTASection() {
  return (
    <section id="final-cta" style={{ background: BG_CREAM, padding: "8rem 0", position: "relative", overflow: "hidden" }}>

      {/* Background */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <motion.img
          src={BEARD_IMG}
          alt=""
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
          initial={{ scale: 1.06 }}
          whileInView={{ scale: 1 }}
          viewport={vpOnce}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        />
        <div style={{ position: "absolute", inset: 0, background: "rgba(16,37,63,0.88)" }} />
        <motion.div
          style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 4, background: SKY, zIndex: 2, transformOrigin: "left" }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={vpOnce}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <div className="container" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        <motion.div variants={staggerHero} initial="hidden" whileInView="visible" viewport={vpOnce}>
          <motion.span
            variants={fadeUpSm}
            style={{ ...labelStyle, display: "block", marginBottom: "1.5rem", color: BEIGE2 }}
          >
            VIII — Ready?
          </motion.span>

          <motion.h2 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(2.5rem, 6vw, 5rem)", lineHeight: 1.05, color: CREAM, marginBottom: "1.5rem", letterSpacing: "0.04em" }}>
            {[
              { text: "Ready for Your", color: CREAM },
              { text: "Best Cut?",      color: SKY },
            ].map((line, i) => (
              <motion.span key={i} variants={fadeUpDramatic} style={{ display: "block", color: line.color }}>
                {line.text}
              </motion.span>
            ))}
          </motion.h2>

          <motion.p
            variants={fadeUp}
            style={{ fontFamily: FONT_BODY, fontWeight: 300, fontSize: "1rem", color: "rgba(245,240,181,0.65)", lineHeight: 1.75, maxWidth: 440, margin: "0 auto 3rem" }}
          >
            Walk in or book now — leave looking sharp.
          </motion.p>

          <motion.div variants={staggerFast} style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}>
            <motion.button
              onClick={() => scrollTo("booking")}
              className="btn-gold-solid"
              style={{ fontSize: "0.72rem", padding: "1.1rem 3rem" }}
              variants={fadeUp}
              whileHover={hoverPop}
              whileTap={tapPress}
            >
              Book Your Cut Now
            </motion.button>
            <motion.a
              href="tel:+12048001234"
              className="btn-gold"
              style={{ fontSize: "0.72rem", padding: "1.1rem 3rem", color: CREAM, borderColor: "rgba(245,240,181,0.5)" }}
              variants={fadeUp}
              whileHover={hoverPop}
              whileTap={tapPress}
            >
              Call +1 (204) 800-1234
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
