// components/sections/SocialProofSection.tsx
"use client";
import { motion } from "framer-motion";
import { Stars } from "@/components/ui/Stars";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SKY, NAVY, BG_CREAM, FONT_BODY, FONT_LABEL, REVIEWS, scrollTo } from "@/lib/constants";
import { staggerSlow, fadeUp, fadeUpDramatic, hoverLift, hoverPop, tapPress, vpOnce } from "@/lib/animations";

export function SocialProofSection() {
  return (
    // ✅ aria-label identifies section for Google + screen readers
    <section
      id="reviews"
      aria-label="Customer reviews and testimonials"
      className="py-24 md:py-32"
      style={{ background: BG_CREAM }}
    >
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
            Trusted by 150+ Clients<br />
            <span style={{ color: SKY }}>in Winnipeg</span>
          </motion.h2>
          {/* ✅ Rating corrected to 4.8 to match Google Business Profile + JSON-LD schema */}
          <motion.div variants={fadeUp} className="flex items-center gap-3 mt-1">
            <Stars />
            <span className="font-bold text-2xl" style={{ fontFamily: "'Cinzel', serif", color: SKY }}>4.8</span>
            <span className="text-base" style={{ fontFamily: FONT_BODY, color: "rgba(16,37,63,0.5)" }}>/ 5.0 on Google Reviews</span>
          </motion.div>
        </motion.div>

        {/* ✅ Review cards with Schema.org Review microdata
            Reinforces the JSON-LD reviews in lib/seo.ts — double signal to Google */}
        <motion.div
          variants={staggerSlow} initial="hidden" whileInView="visible" viewport={vpOnce}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14"
        >
          {REVIEWS.map((r, i) => (
            <motion.div
              key={i}
              className="review-card"
              variants={fadeUp}
              whileHover={hoverLift}
              // ✅ Schema.org Review microdata — inline alongside JSON-LD
              itemScope
              itemType="https://schema.org/Review"
            >
              {/* ✅ itemProp="reviewRating" tells Google the star rating */}
              <div
                itemProp="reviewRating"
                itemScope
                itemType="https://schema.org/Rating"
              >
                <meta itemProp="ratingValue" content={String(r.rating)} />
                <meta itemProp="bestRating" content="5" />
                <Stars count={r.rating} />
              </div>

              {/* ✅ itemProp="reviewBody" — Google indexes this as review text */}
              <p
                className="text-base leading-relaxed my-5 relative z-10"
                style={{ fontFamily: FONT_BODY, color: "rgba(16,37,63,0.75)" }}
                itemProp="reviewBody"
              >
                {r.text}
              </p>

              <div className="flex justify-between items-center">
                {/* ✅ itemProp="author" — Google shows reviewer name in rich results */}
                <span
                  className="font-semibold text-sm"
                  style={{ fontFamily: FONT_LABEL, color: NAVY }}
                  itemProp="author"
                  itemScope
                  itemType="https://schema.org/Person"
                >
                  <span itemProp="name">{r.name}</span>
                </span>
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
            aria-label="Book an appointment at WMH Barber Shop"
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