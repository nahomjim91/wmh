// components/sections/SocialProofSection.tsx
"use client";
import { motion } from "framer-motion";
import { Stars } from "@/components/ui/Stars";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SKY, NAVY, BG_CREAM, FONT_BODY, FONT_LABEL, REVIEWS, scrollTo } from "@/lib/constants";
import { staggerSlow, fadeUp, fadeUpDramatic, hoverLift, hoverPop, tapPress, vpOnce } from "@/lib/animations";

export function SocialProofSection() {
  return (
    <section id="reviews" className="py-24 md:py-32" style={{ background: BG_CREAM }}>
      <div className="container">

        {/* Header */}
        <motion.div
          variants={staggerSlow} initial="hidden" whileInView="visible" viewport={vpOnce}
          className="flex flex-col gap-4 mb-16"
        >
          <SectionLabel>II — Social Proof</SectionLabel>
          <motion.h2
            variants={fadeUpDramatic}
            className="font-bold leading-tight text-4xl md:text-5xl"
            style={{ fontFamily: "'Cinzel', serif", color: NAVY }}
          >
            Trusted by 100+ Clients<br />
            <span style={{ color: SKY }}>in Winnipeg</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="flex items-center gap-3 mt-1">
            <Stars />
            <span className="font-bold text-2xl" style={{ fontFamily: "'Cinzel', serif", color: SKY }}>4.9</span>
            <span className="text-base" style={{ fontFamily: FONT_BODY, color: "rgba(16,37,63,0.5)" }}>/ 5.0 on Google Reviews</span>
          </motion.div>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={staggerSlow} initial="hidden" whileInView="visible" viewport={vpOnce}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14"
        >
          {REVIEWS.map((r, i) => (
            <motion.div key={i} className="review-card" variants={fadeUp} whileHover={hoverLift}>
              <Stars count={r.rating} />
              <p className="text-base leading-relaxed my-5 relative z-10" style={{ fontFamily: FONT_BODY, color: "rgba(16,37,63,0.75)" }}>
                {r.text}
              </p>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-sm" style={{ fontFamily: FONT_LABEL, color: NAVY }}>{r.name}</span>
                <span
                  className="font-semibold tracking-widest uppercase text-xs"
                  style={{ fontFamily: FONT_LABEL, color: SKY }}
                >
                  {r.service}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div className="text-center" variants={fadeUp} initial="hidden" whileInView="visible" viewport={vpOnce}>
          <motion.button
            onClick={() => scrollTo("booking")}
            className="btn-gold text-sm px-10 py-4"
            whileHover={hoverPop} whileTap={tapPress}
          >
            Book Your Cut Now
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}