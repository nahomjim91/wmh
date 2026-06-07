// components/sections/HeroSection.tsx
"use client";
import { motion } from "framer-motion";
import { Stars } from "@/components/ui/Stars";
import { SKY, CREAM, BEIGE2, HERO_IMG, scrollTo } from "@/lib/constants";
import {
  staggerHero, staggerFast,
  fadeUp, fadeUpSm, fadeUpDramatic,
  hoverPop, tapPress,
} from "@/lib/animations";

export function HeroSection() {
  return (
    // ✅ aria-label identifies this landmark to Google + screen readers
    <section
      id="hero"
      aria-label="WMH Barber Shop — Winnipeg's premier barber"
      className="relative min-h-screen flex items-end overflow-hidden"
    >
      {/* Background — cinematic zoom */}
      <motion.div
        className="absolute inset-0 z-0"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* ✅ Descriptive alt text — Google Image Search indexes this */}
        <img
          src={HERO_IMG}
          alt="WMH Barber Shop interior — professional barbershop at 612 Ellice Ave, Winnipeg"
          className="w-full h-full object-cover object-[center_20%]"
          // ✅ fetchpriority="high" on hero image — LCP improvement
          fetchPriority="high"
        />
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(105deg, rgba(16,37,63,0.93) 0%, rgba(16,37,63,0.72) 45%, rgba(16,37,63,0.28) 100%)" }}
        />
        <div className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(16,37,63,0.97) 0%, rgba(16,37,63,0.3) 40%, transparent 70%)" }}
        />
      </motion.div>

      {/* Sky-blue top stripe */}
      <motion.div
        className="absolute top-0 left-0 right-0 z-10 h-1"
        style={{ background: SKY, transformOrigin: "left" }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      />

      <div className="container relative z-10 pb-20 pt-36 md:pb-28 md:pt-44">
        <motion.div className="max-w-xl" variants={staggerHero} initial="hidden" animate="visible">

          {/* Location label */}
          <motion.div variants={fadeUpSm} className="flex items-center gap-3 mb-8">
            <motion.span
              className="block h-0.5 w-10 shrink-0"
              style={{ background: SKY, transformOrigin: "left" }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
            <span
              className="font-semibold tracking-widest uppercase text-xs"
              style={{ fontFamily: "'Montserrat', sans-serif", color: BEIGE2 }}
            >
              Winnipeg, Manitoba · Est. WMH
            </span>
          </motion.div>

          {/* ✅ Semantic h1 — visible, keyword-rich, used by Google for ranking */}
          <motion.h1
            className="font-bold leading-tight mb-8 tracking-wide text-4xl md:text-5xl lg:text-6xl"
            style={{ fontFamily: "'Cinzel', serif", color: CREAM }}
          >
            {[
              { text: "Winnipeg's Go-To Spot", color: CREAM },
              { text: "for Clean Fades",       color: SKY,   italic: true },
              { text: "& Sharp Cuts",           color: CREAM },
            ].map((line, i) => (
              <motion.span
                key={i}
                variants={fadeUpDramatic}
                className="block"
                style={{ color: line.color, fontStyle: line.italic ? "italic" : "normal" }}
              >
                {line.text}
              </motion.span>
            ))}
          </motion.h1>

          {/* Sub-copy */}
          <motion.p
            variants={fadeUp}
            className="font-light text-lg leading-relaxed mb-10 max-w-md"
            style={{ color: "rgba(245,240,181,0.75)", fontFamily: "'Outfit', sans-serif" }}
          >
            Professional barbering with consistent results — every visit.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={staggerFast} className="flex flex-col sm:flex-row gap-3">
            <motion.button
              onClick={() => scrollTo("booking")}
              aria-label="Book an appointment at WMH Barber Shop"
              className="btn-gold-solid text-sm px-8 py-4 text-center"
              variants={fadeUp} whileHover={hoverPop} whileTap={tapPress}
            >
              Book Your Cut Now
            </motion.button>
            {/* ✅ Correct phone number */}
            <motion.a
              href="tel:+12045053672"
              aria-label="Call WMH Barber Shop at (204) 505-3672"
              className="btn-gold text-sm px-8 py-4 text-center"
              variants={fadeUp} whileHover={hoverPop} whileTap={tapPress}
            >
              Call Us
            </motion.a>
          </motion.div>

          {/* ✅ Rating updated to match real 4.8 from Google Business Profile */}
          <motion.div variants={fadeUpSm} className="flex items-center gap-3 mt-10">
            <Stars />
            <span
              className="text-sm"
              style={{ color: "rgba(245,240,181,0.5)", fontFamily: "'Outfit', sans-serif" }}
            >
              4.8 rating · 150+ happy clients in Winnipeg
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator — desktop only */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-8 right-10 z-10 hidden md:flex flex-col items-center gap-2"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1 }}
      >
        <span
          className="font-semibold tracking-widest uppercase text-xs"
          style={{ color: "rgba(245,240,181,0.35)", writingMode: "vertical-rl", fontFamily: "'Montserrat', sans-serif" }}
        >
          Scroll
        </span>
        <motion.div
          style={{ width: 1, height: 44, background: `linear-gradient(to bottom, ${SKY}80, transparent)` }}
          animate={{ scaleY: [1, 0.4, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}