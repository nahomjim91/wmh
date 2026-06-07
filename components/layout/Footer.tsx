// components/layout/Footer.tsx
"use client";
import { motion } from "framer-motion";
import { Stars } from "@/components/ui/Stars";
import {
  SKY, NAVY, CREAM,
  FONT_BODY, FONT_LABEL,
  FOOTER_NAV_LINKS,
  scrollTo,
} from "@/lib/constants";
import { fadeIn, fadeUp, staggerSlow, vpOnce } from "@/lib/animations";

export function Footer() {
  return (
    // ── SEO: <footer> with role="contentinfo" is a landmark Google uses
    // to understand page structure and find NAP (Name, Address, Phone) data.
    <motion.footer
      role="contentinfo"
      aria-label="WMH Barber Shop footer"
      className="pt-12 pb-8"
      style={{ background: NAVY, borderTop: `3px solid ${SKY}` }}
      variants={fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={vpOnce}
    >
      <div className="container">

        {/* 3-col grid — stacked mobile, 3 col md+ */}
        <motion.div
          variants={staggerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
          className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10"
        >
          {/* ── Brand + NAP block ──
              itemScope + itemType tells Google this is a local business.
              The NAP (Name, Address, Phone) here must exactly match
              your Google Business Profile listing.
          ── */}
          <motion.div
            variants={fadeUp}
            itemScope
            itemType="https://schema.org/BarberShop"
          >
            <div
              className="font-bold tracking-widest text-2xl mb-1"
              style={{ fontFamily: "'Cinzel', serif", color: CREAM }}
              itemProp="name"
            >
              WMH
            </div>
            <div
              className="font-semibold tracking-[0.3em] uppercase text-xs mb-4"
              style={{ fontFamily: FONT_LABEL, color: SKY }}
            >
              Barber Shop
            </div>
            <p
              className="text-sm leading-relaxed mb-4"
              style={{ fontFamily: FONT_BODY, color: "rgba(245,240,181,0.4)" }}
            >
              Precision cuts. Consistent results.<br />
              Walk out confident every time.
            </p>

            {/* ── NAP — Name/Address/Phone microdata ──
                These are hidden from visual display but machine-readable.
                Helps Google verify your business info.
            ── */}
            <address
              className="not-italic flex flex-col gap-1"
              itemProp="address"
              itemScope
              itemType="https://schema.org/PostalAddress"
            >
              <span
                className="text-xs"
                style={{ fontFamily: FONT_BODY, color: "rgba(245,240,181,0.3)" }}
                itemProp="streetAddress"
              >
                612 Ellice Ave
              </span>
              <span
                className="text-xs"
                style={{ fontFamily: FONT_BODY, color: "rgba(245,240,181,0.3)" }}
              >
                <span itemProp="addressLocality">Winnipeg</span>,{" "}
                <span itemProp="addressRegion">MB</span>{" "}
                <span itemProp="postalCode">R3G 0A3</span>
              </span>
            </address>
          </motion.div>

          {/* ── Navigate ── */}
          <motion.div variants={fadeUp}>
            <div
              className="font-semibold tracking-widest uppercase text-xs mb-5"
              style={{ fontFamily: FONT_LABEL, color: SKY }}
            >
              Navigate
            </div>
            {/* ✅ nav + ul is semantically correct for a list of links */}
            <nav aria-label="Footer navigation">
              <ul className="flex flex-col gap-3 list-none m-0 p-0">
                {FOOTER_NAV_LINKS.map(([label, id]) => (
                  <li key={id}>
                    <motion.button
                      onClick={() => scrollTo(id)}
                      aria-label={`Go to ${label}`}
                      className="text-left bg-transparent border-none cursor-pointer text-sm"
                      style={{ fontFamily: FONT_BODY, color: "rgba(245,240,181,0.45)" }}
                      whileHover={{ x: 4, color: SKY }}
                      transition={{ duration: 0.2 }}
                    >
                      {label}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* ── Contact ──
              ✅ Real phone number matching Google Business Profile.
              ✅ Real hours matching constants.ts.
              ✅ tel: link is crawlable and clickable on mobile.
          ── */}
          <motion.div variants={fadeUp}>
            <div
              className="font-semibold tracking-widest uppercase text-xs mb-5"
              style={{ fontFamily: FONT_LABEL, color: SKY }}
            >
              Contact
            </div>
            <div className="flex flex-col gap-3">
              {/* ✅ itemProp="telephone" — machine-readable for Google */}
              <a
                href="tel:+12045053672"
                aria-label="Call WMH Barber Shop at (204) 505-3672"
                className="text-sm no-underline hover:underline transition-all"
                style={{ fontFamily: FONT_BODY, color: "rgba(245,240,181,0.45)" }}
                itemProp="telephone"
              >
                +1 (204) 505-3672
              </a>
              {/* ✅ itemProp="address" — matches Google Business Profile */}
              <span
                className="text-sm"
                style={{ fontFamily: FONT_BODY, color: "rgba(245,240,181,0.45)" }}
                itemProp="address"
              >
                612 Ellice Ave, Winnipeg MB
              </span>
              {/* ✅ Real hours from constants.ts */}
              <span
                className="text-sm"
                style={{ fontFamily: FONT_BODY, color: "rgba(245,240,181,0.45)" }}
                itemProp="openingHours"
                content="Mo-Sa 10:00-21:00"
              >
                Mon–Sat: 10am–9pm
              </span>
              <span
                className="text-sm"
                style={{ fontFamily: FONT_BODY, color: "rgba(245,240,181,0.45)" }}
                itemProp="openingHours"
                content="Su 12:00-20:30"
              >
                Sunday: 12pm–8:30pm
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* ── Bottom bar ── */}
        <div className="border-t border-[#49C5F6]/15 pt-6 mb-16 md:mb-0 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <span
              className="text-xs"
              style={{ fontFamily: FONT_BODY, color: "rgba(245,240,181,0.25)" }}
            >
              © {new Date().getFullYear()} WMH Barber Shop. All rights reserved.
            </span>
            <div className="flex items-center gap-2">
              <Stars count={5} />
              <span
                className="text-xs"
                style={{ fontFamily: FONT_BODY, color: "rgba(245,240,181,0.25)" }}
              >
                4.8 on Google
              </span>
            </div>
          </div>

          {/* Developer credit */}
          <motion.p
            className="flex items-center text-xs"
            style={{ fontFamily: FONT_BODY, color: "rgba(245,240,181,0.25)" }}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            Developed by&nbsp;
            <motion.a
              href="https://selihom.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Selihom Gile's portfolio"
              className="text-[#49C5F6]/60 hover:text-[#49C5F6] hover:underline transition-colors cursor-pointer"
              whileHover={{ scale: 1.05 }}
            >
              Selihom G.
            </motion.a>
          </motion.p>
        </div>
      </div>
    </motion.footer>
  );
}