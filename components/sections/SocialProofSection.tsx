// components/sections/SocialProofSection.tsx
"use client";
import { motion } from "framer-motion";
import { Stars } from "@/components/ui/Stars";
import { SectionLabel } from "@/components/ui/SectionLabel";
import {
  SKY, NAVY, BG_CREAM,
  FONT_DISPLAY, FONT_BODY, FONT_LABEL, labelStyle,
  REVIEWS,
  scrollTo,
} from "@/lib/constants";
import {
  staggerSlow, fadeUp, fadeUpDramatic,
  hoverLift, hoverPop, tapPress, vpOnce,
} from "@/lib/animations";

export function SocialProofSection() {
  return (
    <section id="reviews" style={{ background: BG_CREAM, padding: "6rem 0" }}>
      <div className="container">

        {/* Header */}
        <motion.div
          variants={staggerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
          style={{ display: "flex", flexDirection: "column", gap: "0.875rem", marginBottom: "3.5rem" }}
        >
          <SectionLabel>II — Social Proof</SectionLabel>
          <motion.h2
            variants={fadeUpDramatic}
            style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3.2rem)", lineHeight: 1.1, color: NAVY }}
          >
            Trusted by 100+ Clients<br />
            <span style={{ color: SKY }}>in Winnipeg</span>
          </motion.h2>
          <motion.div variants={fadeUp} style={{ display: "flex", alignItems: "center", gap: "0.875rem", marginTop: "0.25rem" }}>
            <Stars />
            <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "1.4rem", color: SKY }}>4.9</span>
            <span style={{ fontFamily: FONT_BODY, fontSize: "0.82rem", color: "rgba(16,37,63,0.5)" }}>/ 5.0 on Google Reviews</span>
          </motion.div>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={staggerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem", marginBottom: "3rem" }}
        >
          {REVIEWS.map((r, i) => (
            <motion.div key={i} className="review-card" variants={fadeUp} whileHover={hoverLift}>
              <Stars count={r.rating} />
              <p style={{ fontFamily: FONT_BODY, fontSize: "0.9rem", lineHeight: 1.75, color: "rgba(16,37,63,0.75)", margin: "1rem 0 1.25rem", position: "relative", zIndex: 1 }}>
                {r.text}
              </p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: FONT_LABEL, fontWeight: 600, fontSize: "0.72rem", color: NAVY }}>{r.name}</span>
                <span style={{ ...labelStyle, fontSize: "0.55rem", color: SKY }}>{r.service}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div style={{ textAlign: "center" }} variants={fadeUp} initial="hidden" whileInView="visible" viewport={vpOnce}>
          <motion.button
            onClick={() => scrollTo("booking")}
            className="btn-gold"
            style={{ fontSize: "0.7rem", padding: "0.9rem 2.25rem" }}
            whileHover={hoverPop}
            whileTap={tapPress}
          >
            Book Your Cut Now
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
