// components/sections/WhyUsSection.tsx
"use client";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import {
  SKY, NAVY, BG_CREAM,
  FONT_DISPLAY, FONT_BODY, labelStyle,
  REASONS,
} from "@/lib/constants";
import {
  staggerSlow,
  fadeUp, fadeUpDramatic,
  lineExpandY,
  hoverLift, vpOnce,
} from "@/lib/animations";

export function WhyUsSection() {
  return (
    <section id="why-us" style={{ background: BG_CREAM, padding: "6rem 0", position: "relative", overflow: "hidden" }}>

      {/* WMH watermark */}
      <motion.div
        style={{ position: "absolute", top: "50%", left: "50%", fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(5rem, 16vw, 16rem)", color: "rgba(73,197,246,0.06)", whiteSpace: "nowrap", pointerEvents: "none", userSelect: "none", zIndex: 0 }}
        initial={{ opacity: 0, x: "-50%", y: "-50%" }}
        whileInView={{ opacity: 1, x: "-50%", y: "-50%" }}
        viewport={vpOnce}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        WMH
      </motion.div>

      <div className="container" style={{ position: "relative", zIndex: 1 }}>

        {/* Header */}
        <motion.div variants={staggerSlow} initial="hidden" whileInView="visible" viewport={vpOnce} style={{ marginBottom: "3.5rem" }}>
          <SectionLabel>IV — Why Choose Us</SectionLabel>
          <motion.h2
            variants={fadeUpDramatic}
            style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3.2rem)", lineHeight: 1.1, color: NAVY, marginTop: "0.875rem", marginBottom: "1rem" }}
          >
            Why Clients<br />
            <span style={{ color: SKY }}>Keep Coming Back</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            style={{ fontFamily: FONT_BODY, fontWeight: 300, fontSize: "0.9rem", color: "rgba(16,37,63,0.55)", lineHeight: 1.75, maxWidth: 460, borderLeft: `3px solid ${SKY}`, paddingLeft: "1.25rem" }}
          >
            &quot;Precision cuts. Consistent results. Walk out confident every time.&quot;
          </motion.p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={staggerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "2.5rem" }}
        >
          {REASONS.map((r, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={hoverLift} style={{ position: "relative", paddingLeft: "1.5rem" }}>
              {/* Animated left border */}
              <motion.span
                variants={lineExpandY}
                style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 2, background: SKY, transformOrigin: "top", display: "block" }}
              />
              <div style={{ ...labelStyle, fontSize: "0.58rem", color: "rgba(73,197,246,0.6)", marginBottom: "0.6rem" }}>{r.num}</div>
              <h3 style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "1.15rem", color: NAVY, marginBottom: "0.5rem" }}>{r.title}</h3>
              <p style={{ fontFamily: FONT_BODY, fontWeight: 300, fontSize: "0.85rem", color: "rgba(16,37,63,0.5)", lineHeight: 1.7 }}>{r.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
