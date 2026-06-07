// components/sections/WhyUsSection.tsx
"use client";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SKY, NAVY, BG_CREAM, FONT_DISPLAY, FONT_BODY, FONT_LABEL, REASONS } from "@/lib/constants";
import { staggerSlow, fadeUp, fadeUpDramatic, lineExpandY, hoverLift, vpOnce } from "@/lib/animations";

export function WhyUsSection() {
  return (
    <section
      id="why-us"
      aria-label="Why choose WMH Barber Shop"
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ background: BG_CREAM }}
    >
      {/* WMH watermark — decorative, hidden from screen readers */}
      <motion.div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 pointer-events-none select-none z-0 font-bold whitespace-nowrap text-[8rem] md:text-[14rem] lg:text-[18rem]"
        style={{ fontFamily: FONT_DISPLAY, color: "rgba(73,197,246,0.06)" }}
        initial={{ opacity: 0, x: "-50%", y: "-50%" }}
        whileInView={{ opacity: 1, x: "-50%", y: "-50%" }}
        viewport={vpOnce}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        WMH
      </motion.div>

      <div className="container relative z-10">

        {/* Header */}
        <motion.div
          variants={staggerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
          className="mb-16"
        >
          <SectionLabel>IV — Why Choose Us</SectionLabel>
          <motion.h2
            variants={fadeUpDramatic}
            className="font-bold leading-tight mt-3 mb-5 text-4xl md:text-5xl"
            style={{ fontFamily: "'Cinzel', serif", color: NAVY }}
          >
            Why Clients<br />
            <span style={{ color: SKY }}>Keep Coming Back</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="font-light text-base leading-relaxed max-w-md pl-5"
            style={{ fontFamily: FONT_BODY, color: "rgba(16,37,63,0.55)", borderLeft: `3px solid ${SKY}` }}
          >
            &quot;Precision cuts. Consistent results. Walk out confident every time.&quot;
          </motion.p>
        </motion.div>

        {/* Cards — 1 col → 2 col sm → 3 col lg
            ✅ <ul>/<li> — semantically a list of reasons, Google understands structure */}
        <motion.ul
          variants={staggerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 list-none m-0 p-0"
          aria-label="Reasons to choose WMH Barber Shop"
        >
          {REASONS.map((r, i) => (
            <motion.li
              key={i}
              variants={fadeUp}
              whileHover={hoverLift}
              className="relative pl-6"
            >
              {/* Animated left border — decorative */}
              <motion.span
                variants={lineExpandY}
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-0.5 block"
                style={{ background: SKY, transformOrigin: "top" }}
              />
              <div
                className="font-semibold tracking-widest uppercase text-xs mb-3"
                aria-hidden="true"
                style={{ fontFamily: FONT_LABEL, color: "rgba(73,197,246,0.6)" }}
              >
                {r.num}
              </div>
              {/* ✅ h3 — proper heading hierarchy: page h1 → section h2 → card h3 */}
              <h3
                className="font-bold text-xl mb-3"
                style={{ fontFamily: "'Cinzel', serif", color: NAVY }}
              >
                {r.title}
              </h3>
              <p
                className="font-light text-base leading-relaxed"
                style={{ fontFamily: FONT_BODY, color: "rgba(16,37,63,0.5)" }}
              >
                {r.desc}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}