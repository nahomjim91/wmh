// components/sections/FinalCTASection.tsx
"use client";
import { motion } from "framer-motion";
import {
  SKY, CREAM, BEIGE2, BG_CREAM,
  FONT_BODY, FONT_LABEL,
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
    <section
      id="final-cta"
      aria-label="Book your appointment at WMH Barber Shop"
      className="relative py-32 md:py-44 overflow-hidden"
      style={{ background: BG_CREAM }}
    >
      {/* Background image — decorative, empty alt */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <motion.img
          src={BEARD_IMG}
          // ✅ empty alt="" — purely decorative background image
          alt=""
          role="presentation"
          className="w-full h-full object-cover object-top"
          loading="lazy"
          initial={{ scale: 1.06 }}
          whileInView={{ scale: 1 }}
          viewport={vpOnce}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        />
        <div className="absolute inset-0" style={{ background: "rgba(16,37,63,0.88)" }} />
        {/* Sky-blue bottom stripe */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-1 z-10"
          style={{ background: SKY, transformOrigin: "left" }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={vpOnce}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      {/* Content */}
      <div className="container relative z-10 text-center">
        <motion.div
          variants={staggerHero}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
        >
          {/* Section label */}
          <motion.span
            variants={fadeUpSm}
            className="block font-semibold tracking-widest uppercase text-xs mb-6"
            style={{ fontFamily: FONT_LABEL, color: BEIGE2 }}
            aria-hidden="true"
          >
            VIII — Ready?
          </motion.span>

          {/* Heading */}
          <motion.h2
            className="font-bold leading-tight mb-6 tracking-wide text-5xl md:text-6xl lg:text-7xl"
            style={{ fontFamily: "'Cinzel', serif", color: CREAM }}
          >
            {[
              { text: "Ready for Your", color: CREAM },
              { text: "Best Cut?",      color: SKY },
            ].map((line, i) => (
              <motion.span
                key={i}
                variants={fadeUpDramatic}
                className="block"
                style={{ color: line.color }}
              >
                {line.text}
              </motion.span>
            ))}
          </motion.h2>

          {/* Sub-copy */}
          <motion.p
            variants={fadeUp}
            className="font-light text-lg leading-relaxed max-w-sm mx-auto mb-12"
            style={{ color: "rgba(245,240,181,0.65)", fontFamily: FONT_BODY }}
          >
            Walk in or book now — leave looking sharp.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={staggerFast}
            className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center"
          >
            <motion.button
              onClick={() => scrollTo("booking")}
              aria-label="Scroll to booking section to book your cut"
              className="btn-gold-solid text-sm px-12 py-4"
              variants={fadeUp}
              whileHover={hoverPop}
              whileTap={tapPress}
            >
              Book Your Cut Now
            </motion.button>
            {/* ✅ Correct phone number */}
            <motion.a
              href="tel:+12045053672"
              aria-label="Call WMH Barber Shop at (204) 505-3672"
              className="btn-gold text-sm px-12 py-4 text-center"
              style={{ color: CREAM, borderColor: "rgba(245,240,181,0.5)" }}
              variants={fadeUp}
              whileHover={hoverPop}
              whileTap={tapPress}
            >
              Call +1 (204) 505-3672
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}