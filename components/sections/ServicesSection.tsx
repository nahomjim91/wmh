// components/sections/ServicesSection.tsx
"use client";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SKY, NAVY, BG_BEIGE, FONT_DISPLAY, FONT_BODY, FONT_LABEL, SERVICES, scrollTo } from "@/lib/constants";
import { staggerSlow, staggerFast, fadeUp, fadeUpDramatic, scaleIn, slideInLeft, hoverPop, tapPress, vpOnce } from "@/lib/animations";

export function ServicesSection() {
  return (
    <section id="services" className="py-24 md:py-32" style={{ background: BG_BEIGE }}>
      <div className="container">

        {/* Header */}
        <motion.div variants={staggerSlow} initial="hidden" whileInView="visible" viewport={vpOnce} className="mb-14">
          <SectionLabel>III — Services</SectionLabel>
          <motion.h2
            variants={fadeUpDramatic}
            className="font-bold leading-tight mt-3 mb-6 text-4xl md:text-5xl"
            style={{ fontFamily: "'Cinzel', serif", color: NAVY }}
          >
            Services That Keep You<br />
            <span style={{ color: SKY }}>Looking Sharp</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="font-light text-base leading-relaxed mb-6 max-w-sm"
            style={{ fontFamily: FONT_BODY, color: "rgba(16,37,63,0.55)" }}
          >
            Walk-ins always welcome. No appointment needed — just show up and leave looking your best.
          </motion.p>
          <motion.div
            variants={scaleIn}
            className="inline-flex items-center gap-2 px-4 py-2"
            style={{ border: `1.5px solid ${SKY}`, background: "rgba(73,197,246,0.1)" }}
          >
            <span className="block w-2 h-2 rounded-full" style={{ background: SKY }} />
            <span
              className="font-semibold tracking-widest uppercase text-xs"
              style={{ fontFamily: FONT_LABEL, color: NAVY }}
            >
              Walk-ins Welcome
            </span>
          </motion.div>
        </motion.div>

        {/* Service rows — 1 col mobile, 2 col lg */}
        <motion.div variants={staggerFast} initial="hidden" whileInView="visible" viewport={vpOnce}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16">
            {SERVICES.map((s, i) => (
              <motion.div
                key={i}
                className="service-item"
                variants={slideInLeft}
                whileHover={{ x: 8, transition: { duration: 0.25 } }}
              >
                <div>
                  <div className="font-semibold text-lg mb-1" style={{ fontFamily: FONT_DISPLAY, color: NAVY }}>{s.name}</div>
                  <div className="text-sm" style={{ fontFamily: FONT_BODY, color: "rgba(16,37,63,0.45)" }}>{s.desc}</div>
                </div>
                <motion.span
                  className="font-bold text-sm whitespace-nowrap ml-4"
                  style={{ fontFamily: FONT_LABEL, color: SKY }}
                  whileHover={{ scale: 1.1 }}
                >
                  {s.price}
                </motion.span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div className="text-center pt-14" variants={fadeUp} initial="hidden" whileInView="visible" viewport={vpOnce}>
          <motion.button
            onClick={() => scrollTo("booking")}
            className="btn-gold-solid text-sm px-10 py-4"
            whileHover={hoverPop} whileTap={tapPress}
          >
            Book Your Cut Now
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}