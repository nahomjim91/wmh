// app/not-found.tsx
"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { SKY, NAVY, CREAM, BEIGE2, HERO_IMG, FONT_DISPLAY, FONT_BODY, FONT_LABEL } from "@/lib/constants";
import {
  staggerHero, staggerFast,
  fadeUp, fadeUpSm, fadeUpDramatic,
  hoverPop, tapPress, lineExpand,
} from "@/lib/animations";

export default function NotFound() {
  return (
    <div
      className="relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center"
      style={{ background: NAVY }}
    >

      {/* ── Background hero image with heavy overlay ── */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMG}
          alt=""
          className="w-full h-full object-cover object-[center_20%] opacity-20"
        />
        {/* Vignette — darkest at edges */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(16,37,63,0.4) 0%, rgba(16,37,63,0.97) 80%)",
          }}
        />
      </div>

      {/* ── Sky-blue top stripe ── */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-1 z-10"
        style={{ background: SKY, transformOrigin: "left" }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* ── Sky-blue bottom stripe ── */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1 z-10"
        style={{ background: SKY, transformOrigin: "right" }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      />

      {/* ── Main content ── */}
      <div className="relative z-10 w-full max-w-2xl mx-auto px-6 flex flex-col items-center text-center">
        <motion.div
          variants={staggerHero}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-0"
        >

          {/* Section label */}
          <motion.div variants={fadeUpSm} className="flex items-center gap-3 mb-8">
            <motion.span
              className="block h-0.5 w-8 shrink-0"
              style={{ background: SKY, transformOrigin: "left" }}
              variants={lineExpand}
            />
            <span
              className="font-semibold tracking-widest uppercase text-xs"
              style={{ fontFamily: FONT_LABEL, color: BEIGE2 }}
            >
              404 — Page Not Found
            </span>
            <motion.span
              className="block h-0.5 w-8 shrink-0"
              style={{ background: SKY, transformOrigin: "right", scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>

          {/* Giant 404 watermark */}
          <motion.div
            className="relative mb-2 leading-none select-none"
            variants={fadeUpDramatic}
          >
            {/* Ghost / outline 404 */}
            <span
              className="font-bold text-[7rem] sm:text-[10rem] md:text-[14rem] leading-none"
              style={{
                fontFamily: FONT_DISPLAY,
                WebkitTextStroke: `2px rgba(73,197,246,0.25)`,
                color: "transparent",
                letterSpacing: "-0.02em",
              }}
            >
              404
            </span>
            {/* Solid sky-blue fill — offset, layered on top */}
            <span
              className="absolute inset-0 flex items-center justify-center font-bold text-[7rem] sm:text-[10rem] md:text-[14rem] leading-none"
              style={{
                fontFamily: FONT_DISPLAY,
                color: SKY,
                opacity: 0.08,
                letterSpacing: "-0.02em",
              }}
            >
              404
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUpDramatic}
            className="font-bold leading-tight text-3xl sm:text-4xl md:text-5xl mb-6"
            style={{ fontFamily: FONT_DISPLAY, color: CREAM, letterSpacing: "0.04em" }}
          >
            Wrong Chair,<br />
            <span style={{ color: SKY }}>Wrong Page.</span>
          </motion.h1>

          {/* Divider line */}
          <motion.div
            variants={fadeUp}
            className="flex items-center gap-4 w-full max-w-xs mb-8"
          >
            <span className="flex-1 h-px" style={{ background: `rgba(73,197,246,0.25)` }} />
            {/* Scissor icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={SKY} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.7 }}>
              <circle cx="6" cy="6" r="3" />
              <circle cx="6" cy="18" r="3" />
              <line x1="20" y1="4" x2="8.12" y2="15.88" />
              <line x1="14.47" y1="14.48" x2="20" y2="20" />
              <line x1="8.12" y1="8.12" x2="12" y2="12" />
            </svg>
            <span className="flex-1 h-px" style={{ background: `rgba(73,197,246,0.25)` }} />
          </motion.div>

          {/* Sub-copy */}
          <motion.p
            variants={fadeUp}
            className="font-light text-base sm:text-lg leading-relaxed mb-12 max-w-sm"
            style={{ fontFamily: FONT_BODY, color: "rgba(245,240,181,0.6)" }}
          >
            Looks like this page got a trim a little too short.
            Let us get you back to where the real cuts happen.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={staggerFast}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <motion.div variants={fadeUp} whileHover={hoverPop} whileTap={tapPress}>
              <Link
                href="/"
                className="btn-gold-solid text-sm px-10 py-4 block text-center w-full sm:w-auto"
              >
                Back to Home
              </Link>
            </motion.div>
            <motion.div variants={fadeUp} whileHover={hoverPop} whileTap={tapPress}>
              <a
                href="tel:+12048001234"
                className="btn-gold text-sm px-10 py-4 block text-center w-full sm:w-auto"
                style={{ color: CREAM, borderColor: "rgba(245,240,181,0.35)" }}
              >
                Call Us Instead
              </a>
            </motion.div>
          </motion.div>

          {/* Quick info strip */}
          <motion.div
            variants={fadeUp}
            className="mt-16 flex flex-col sm:flex-row items-center gap-6 sm:gap-10"
          >
            {[
              { label: "Address",  value: "612 Ellice Ave, Winnipeg" },
              { label: "Hours",    value: "Mon–Sat 9am–7pm" },
              { label: "Phone",    value: "+1 (204) 800-1234" },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <span
                  className="font-semibold tracking-widest uppercase text-xs"
                  style={{ fontFamily: FONT_LABEL, color: SKY }}
                >
                  {item.label}
                </span>
                <span
                  className="text-sm"
                  style={{ fontFamily: FONT_BODY, color: "rgba(245,240,181,0.45)" }}
                >
                  {item.value}
                </span>
              </div>
            ))}
          </motion.div>

        </motion.div>
      </div>

      {/* ── WMH watermark ── */}
      <div
        className="absolute bottom-8 right-0 font-bold leading-none select-none pointer-events-none z-0 hidden md:block"
        style={{
          fontFamily: FONT_DISPLAY,
          fontSize: "clamp(4rem, 12vw, 10rem)",
          color: "rgba(73,197,246,0.04)",
          letterSpacing: "0.05em",
        }}
      >
        WMH
      </div>

    </div>
  );
}