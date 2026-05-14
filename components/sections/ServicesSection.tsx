// components/sections/ServicesSection.tsx
"use client";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import {
  SKY, NAVY, BG_BEIGE,
  FONT_DISPLAY, FONT_BODY, FONT_LABEL, labelStyle,
  SERVICES,
  scrollTo,
} from "@/lib/constants";
import {
  staggerSlow, staggerFast,
  fadeUp, fadeUpDramatic, scaleIn, slideInLeft,
  hoverPop, tapPress, vpOnce,
} from "@/lib/animations";

export function ServicesSection() {
  return (
    <section id="services" style={{ background: BG_BEIGE, padding: "6rem 0" }}>
      <div className="container">

        {/* Header */}
        <motion.div variants={staggerSlow} initial="hidden" whileInView="visible" viewport={vpOnce} style={{ marginBottom: "3rem" }}>
          <SectionLabel>III — Services</SectionLabel>
          <motion.h2
            variants={fadeUpDramatic}
            style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3.2rem)", lineHeight: 1.1, color: NAVY, marginTop: "0.875rem", marginBottom: "1.25rem" }}
          >
            Services That Keep You<br />
            <span style={{ color: SKY }}>Looking Sharp</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            style={{ fontFamily: FONT_BODY, fontWeight: 300, fontSize: "0.9rem", color: "rgba(16,37,63,0.55)", lineHeight: 1.75, marginBottom: "1.5rem", maxWidth: 400 }}
          >
            Walk-ins always welcome. No appointment needed — just show up and leave looking your best.
          </motion.p>
          <motion.div
            variants={scaleIn}
            style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.45rem 1rem", border: `1.5px solid ${SKY}`, background: "rgba(73,197,246,0.1)" }}
          >
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: SKY, display: "block" }} />
            <span style={{ ...labelStyle, fontSize: "0.58rem", color: NAVY }}>Walk-ins Welcome</span>
          </motion.div>
        </motion.div>

        {/* Service rows */}
        <motion.div variants={staggerFast} initial="hidden" whileInView="visible" viewport={vpOnce}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "0 3rem" }}>
            {SERVICES.map((s, i) => (
              <motion.div
                key={i}
                className="service-item"
                variants={slideInLeft}
                whileHover={{ x: 8, transition: { duration: 0.25 } }}
              >
                <div>
                  <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 600, fontSize: "1rem", color: NAVY, marginBottom: "0.2rem" }}>{s.name}</div>
                  <div style={{ fontFamily: FONT_BODY, fontSize: "0.78rem", color: "rgba(16,37,63,0.45)" }}>{s.desc}</div>
                </div>
                <motion.span
                  style={{ fontFamily: FONT_LABEL, fontWeight: 700, fontSize: "0.72rem", color: SKY, whiteSpace: "nowrap", marginLeft: "1rem" }}
                  whileHover={{ scale: 1.1 }}
                >
                  {s.price}
                </motion.span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div style={{ textAlign: "center", paddingTop: "3rem" }} variants={fadeUp} initial="hidden" whileInView="visible" viewport={vpOnce}>
          <motion.button
            onClick={() => scrollTo("booking")}
            className="btn-gold-solid"
            style={{ fontSize: "0.7rem", padding: "1rem 2.5rem" }}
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
