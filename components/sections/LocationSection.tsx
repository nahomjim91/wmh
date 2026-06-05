// components/sections/LocationSection.tsx
"use client";
import { motion } from "framer-motion";
import { MapView } from "@/components/Map";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SKY, NAVY, BG_BEIGE, FONT_BODY, FONT_LABEL, LOCATION_INFO } from "@/lib/constants";
import {
  staggerSlow, staggerFast,
  fadeUp, fadeUpDramatic,
  scaleInDramatic, lineExpandY,
  hoverLift, vpOnce,
} from "@/lib/animations";

export function LocationSection() {
  return (
    <section id="location" className="py-24 md:py-32" style={{ background: BG_BEIGE }}>
      <div className="container">

        {/* Header */}
        <motion.div
          variants={staggerSlow} initial="hidden" whileInView="visible" viewport={vpOnce}
          className="mb-14"
        >
          <SectionLabel>VII — Location</SectionLabel>
          <motion.h2
            variants={fadeUpDramatic}
            className="font-bold leading-tight mt-3 mb-10 text-4xl md:text-5xl"
            style={{ fontFamily: "'Cinzel', serif", color: NAVY }}
          >
            Visit Us<br />
            <span style={{ color: SKY }}>in Winnipeg</span>
          </motion.h2>

          {/* Info cards — 1 col mobile → 2 col sm → 4 col lg */}
          <motion.div
            variants={staggerFast}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {LOCATION_INFO.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={hoverLift}
                className="relative pl-6"
              >
                {/* Animated left border */}
                <motion.span
                  variants={lineExpandY}
                  className="absolute left-0 top-0 bottom-0 w-0.5 block"
                  style={{ background: SKY, transformOrigin: "top" }}
                />
                <div
                  className="font-semibold tracking-widest uppercase text-xs mb-2"
                  style={{ fontFamily: FONT_LABEL, color: "rgba(73,197,246,0.7)" }}
                >
                  {item.label}
                </div>
                {item.lines.map((line, j) => (
                  <div
                    key={j}
                    className={j === 0 ? "text-base font-medium" : "text-sm mt-0.5"}
                    style={{
                      fontFamily: FONT_BODY,
                      color: j === 0 ? NAVY : "rgba(16,37,63,0.5)",
                    }}
                  >
                    {item.label === "Phone" && j === 0 ? (
                      <a href="tel:+12048001234" className="no-underline" style={{ color: NAVY }}>
                        {line}
                      </a>
                    ) : (
                      line
                    )}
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
          className="h-96 md:h-[420px] overflow-hidden"
          style={{ border: `1px solid rgba(73,197,246,0.25)` }}
        >
          <MapView />
        </motion.div>
      </div>
    </section>
  );
}