// components/sections/BookingSection.tsx
"use client";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import {
  SKY, NAVY, BG_CREAM,
  FONT_BODY, FONT_LABEL,
  INTERIOR_IMG, HOURS_GRID,
  SQUARE_BOOKING_URL,
} from "@/lib/constants";
import {
  staggerSlow, staggerFast,
  fadeUp, fadeUpDramatic,
  slideInLeft, slideInRight,
  scaleIn, clipReveal,
  hoverPop, tapPress, vpOnce,
} from "@/lib/animations";

export function BookingSection() {
  return (
    <section
      id="booking"
      aria-label="Book an appointment at WMH Barber Shop"
      className="py-24 md:py-32"
      style={{ background: BG_CREAM }}
    >
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 md:gap-16 items-start">

          {/* ── Left ── */}
          <motion.div variants={staggerSlow} initial="hidden" whileInView="visible" viewport={vpOnce}>
            <SectionLabel>VI — Priority Booking</SectionLabel>

            <motion.h2
              variants={fadeUpDramatic}
              className="font-bold leading-tight mt-3 mb-6 text-4xl md:text-5xl"
              style={{ fontFamily: "'Cinzel', serif", color: NAVY }}
            >
              Book Your Spot<br />
              <span style={{ color: SKY }}>in Seconds</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="font-light text-base leading-relaxed mb-8 max-w-sm"
              style={{ fontFamily: FONT_BODY, color: "rgba(16,37,63,0.55)" }}
            >
              We use Square Appointments for fast, easy online booking.
              Pick your service, choose a time, and you&apos;re confirmed — no back-and-forth needed.
            </motion.p>

            {/* Bullets */}
            <motion.ul
              variants={staggerFast}
              className="flex flex-col gap-4 mb-10 list-none m-0 p-0"
              aria-label="How online booking works"
            >
              {[
                "Pick your service & preferred barber",
                "Choose a date and time that works for you",
                "Get an instant confirmation + reminder",
              ].map((item, i) => (
                <motion.li
                  key={i}
                  variants={slideInLeft}
                  className="flex items-center gap-3"
                >
                  <motion.span
                    aria-hidden="true"
                    className="block w-2 h-2 rounded-full shrink-0"
                    style={{ background: SKY }}
                    whileInView={{ scale: [0, 1.4, 1] }}
                    viewport={vpOnce}
                    transition={{ delay: i * 0.1, duration: 0.4 }}
                  />
                  <span className="text-base" style={{ fontFamily: FONT_BODY, color: "rgba(16,37,63,0.65)" }}>
                    {item}
                  </span>
                </motion.li>
              ))}
            </motion.ul>

            {/* Interior photo */}
            <motion.div
              variants={clipReveal}
              className="gallery-img h-64 overflow-hidden"
              style={{ border: `1px solid rgba(73,197,246,0.2)` }}
            >
              {/* ✅ Descriptive alt text for Google Image Search */}
              <img
                src={INTERIOR_IMG}
                alt="WMH Barber Shop interior — barber chairs and waiting area at 612 Ellice Ave Winnipeg"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(16,37,63,0.5), transparent)" }} />
            </motion.div>
          </motion.div>

          {/* ── Right: Square CTA panel ── */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={vpOnce}
            className="flex flex-col items-center text-center gap-7 p-8 md:p-10"
            style={{
              background: "rgba(255,255,255,0.5)",
              border: `1px solid rgba(73,197,246,0.2)`,
              backdropFilter: "blur(8px)",
            }}
          >
            {/* Square icon */}
            <motion.div
              aria-hidden="true"
              className="w-14 h-14 rounded flex items-center justify-center shrink-0"
              style={{ background: NAVY }}
              initial={{ rotate: -8, scale: 0.8, opacity: 0 }}
              whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
              viewport={vpOnce}
              transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.2 }}
              whileHover={{ rotate: 5, scale: 1.08 }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="2" stroke={SKY} strokeWidth="1.8" />
                <rect x="7" y="7" width="10" height="10" rx="1" fill={SKY} />
              </svg>
            </motion.div>

            {/* Heading */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={vpOnce}>
              <h3
                className="font-bold text-2xl mb-3"
                style={{ fontFamily: "'Cinzel', serif", color: NAVY }}
              >
                Online Booking
              </h3>
              <p
                className="text-base leading-relaxed max-w-xs"
                style={{ fontFamily: FONT_BODY, color: "rgba(16,37,63,0.55)" }}
              >
                Powered by Square Appointments. Secure, instant, and available 24/7 — book any time, from anywhere.
              </p>
            </motion.div>

            {/* Hours grid
                ✅ openingHours microdata reinforces schema + footer data */}
            <motion.div
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={vpOnce}
              className="w-full grid grid-cols-2 gap-x-4 gap-y-3 p-5"
              style={{ background: "rgba(73,197,246,0.08)", border: `1px solid rgba(73,197,246,0.18)` }}
              aria-label="Opening hours"
            >
              {HOURS_GRID.map(([day, hours], i) => (
                <motion.div
                  key={i}
                  className="text-left"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={vpOnce}
                  transition={{ delay: i * 0.08 }}
                >
                  <div
                    className="font-semibold tracking-widest uppercase text-xs mb-0.5"
                    style={{ fontFamily: FONT_LABEL, color: "rgba(73,197,246,0.8)" }}
                  >
                    {day}
                  </div>
                  <div
                    className="text-sm font-medium"
                    style={{ fontFamily: FONT_BODY, color: NAVY }}
                  >
                    {hours}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Primary CTA */}
            <motion.a
              href={SQUARE_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Book your haircut on Square Appointments"
              className="btn-gold-solid text-sm py-4 w-full text-center block no-underline"
              whileHover={hoverPop}
              whileTap={tapPress}
            >
              Book Your Cut on Square
            </motion.a>

            {/* Divider */}
            <div className="flex items-center gap-3 w-full" aria-hidden="true">
              <span className="flex-1 h-px bg-[#10253F]/10" />
              <span className="text-sm" style={{ fontFamily: FONT_BODY, color: "rgba(16,37,63,0.35)" }}>or</span>
              <span className="flex-1 h-px bg-[#10253F]/10" />
            </div>

            {/* ✅ Correct phone number */}
            <motion.a
              href="tel:+12045053672"
              aria-label="Call WMH Barber Shop at (204) 505-3672"
              className="btn-gold text-sm py-4 w-full text-center block no-underline"
              whileHover={hoverPop}
              whileTap={tapPress}
            >
              Call +1 (204) 505-3672
            </motion.a>

            <p className="text-sm -mt-3" style={{ fontFamily: FONT_BODY, color: "rgba(16,37,63,0.35)" }}>
              Prefer to walk in? You&apos;re always welcome — no appointment needed.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}