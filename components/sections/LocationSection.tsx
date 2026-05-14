// components/sections/LocationSection.tsx
"use client";
import { motion } from "framer-motion";
import { MapView } from "@/components/Map";
import { SectionLabel } from "@/components/ui/SectionLabel";
import {
  SKY, NAVY, BG_BEIGE,
  FONT_DISPLAY, FONT_BODY, labelStyle,
  LOCATION_INFO,
} from "@/lib/constants";
import {
  staggerSlow, staggerFast,
  fadeUp, fadeUpDramatic,
  scaleInDramatic, lineExpandY,
  hoverLift, vpOnce,
} from "@/lib/animations";

export function LocationSection() {
  return (
    <section id="location" style={{ background: BG_BEIGE, padding: "6rem 0" }}>
      <div className="container">

        {/* Header */}
        <motion.div variants={staggerSlow} initial="hidden" whileInView="visible" viewport={vpOnce} style={{ marginBottom: "3rem" }}>
          <SectionLabel>VII — Location</SectionLabel>
          <motion.h2
            variants={fadeUpDramatic}
            style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3.2rem)", lineHeight: 1.1, color: NAVY, marginTop: "0.875rem", marginBottom: "2rem" }}
          >
            Visit Us<br />
            <span style={{ color: SKY }}>in Winnipeg</span>
          </motion.h2>

          {/* Info cards */}
          <motion.div
            variants={staggerFast}
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "2rem" }}
          >
            {LOCATION_INFO.map((item, i) => (
              <motion.div key={i} variants={fadeUp} whileHover={hoverLift} style={{ position: "relative", paddingLeft: "1.5rem" }}>
                <motion.span
                  variants={lineExpandY}
                  style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 2, background: SKY, transformOrigin: "top", display: "block" }}
                />
                <div style={{ ...labelStyle, fontSize: "0.55rem", color: "rgba(73,197,246,0.7)", marginBottom: "0.4rem" }}>{item.label}</div>
                {item.lines.map((line, j) => (
                  <div key={j} style={{ fontFamily: FONT_BODY, fontSize: j === 0 ? "0.9rem" : "0.82rem", color: j === 0 ? NAVY : "rgba(16,37,63,0.5)" }}>
                    {item.label === "Phone" && j === 0
                      ? <a href="tel:+12048001234" style={{ color: NAVY, textDecoration: "none" }}>{line}</a>
                      : line}
                  </div>
                ))}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Map */}
        <motion.div
          variants={scaleInDramatic}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
          style={{ height: 420, border: `1px solid rgba(73,197,246,0.25)`, overflow: "hidden" }}
        >
          <MapView />
        </motion.div>
      </div>
    </section>
  );
}
