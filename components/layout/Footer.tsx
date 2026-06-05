// components/layout/Footer.tsx
"use client";
import { motion } from "framer-motion";
import { Stars } from "@/components/ui/Stars";
import {
  SKY,
  NAVY,
  CREAM,
  FONT_BODY,
  FONT_LABEL,
  FOOTER_NAV_LINKS,
  scrollTo,
} from "@/lib/constants";
import { fadeIn, fadeUp, staggerSlow, vpOnce } from "@/lib/animations";

export function Footer() {
  return (
    <motion.footer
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
          {/* Brand */}
          <motion.div variants={fadeUp}>
            <div
              className="font-bold tracking-widest text-2xl mb-1"
              style={{ fontFamily: "'Cinzel', serif", color: CREAM }}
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
              className="text-sm leading-relaxed"
              style={{ fontFamily: FONT_BODY, color: "rgba(245,240,181,0.4)" }}
            >
              Precision cuts. Consistent results.
              <br />
              Walk out confident every time.
            </p>
          </motion.div>

          {/* Navigate */}
          <motion.div variants={fadeUp}>
            <div
              className="font-semibold tracking-widest uppercase text-xs mb-5"
              style={{ fontFamily: FONT_LABEL, color: SKY }}
            >
              Navigate
            </div>
            <div className="flex flex-col gap-3">
              {FOOTER_NAV_LINKS.map(([label, id]) => (
                <motion.button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className="text-left bg-transparent border-none cursor-pointer text-sm"
                  style={{
                    fontFamily: FONT_BODY,
                    color: "rgba(245,240,181,0.45)",
                  }}
                  whileHover={{ x: 4, color: SKY }}
                  transition={{ duration: 0.2 }}
                >
                  {label}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div variants={fadeUp}>
            <div
              className="font-semibold tracking-widest uppercase text-xs mb-5"
              style={{ fontFamily: FONT_LABEL, color: SKY }}
            >
              Contact
            </div>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+12048001234"
                className="text-sm no-underline"
                style={{
                  fontFamily: FONT_BODY,
                  color: "rgba(245,240,181,0.45)",
                }}
              >
                +1 (204) 800-1234
              </a>
              <span
                className="text-sm"
                style={{
                  fontFamily: FONT_BODY,
                  color: "rgba(245,240,181,0.45)",
                }}
              >
                612 Ellice Ave, Winnipeg
              </span>
              <span
                className="text-sm"
                style={{
                  fontFamily: FONT_BODY,
                  color: "rgba(245,240,181,0.45)",
                }}
              >
                Mon–Sat: 9am–7pm
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <div className="border-t border-[#49C5F6]/15 pt-6 mb-15 md:mb-0 flex flex-col sm:flex-row justify-between items-center text-[rgba(245,240,181,0.25)] gap-4 text-xs">
          <div className="flex flex-col sm:flex-row justify-between items-center">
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
                style={{
                  fontFamily: FONT_BODY,
                  color: "rgba(245,240,181,0.25)",
                }}
              >
                4.9 on Google
              </span>
            </div>
          </div>
          <motion.p
            className=" p-0 md:pl-20 flex justify-center items-center "
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            Developed by&nbsp;
            <motion.a
              href="https://selihom.vercel.app/"
              className="text-accent hover:text-accent hover:underline transition-colors cursor-pointer md:mr-20"
              whileHover={{ scale: 1.05 }}
              title="Visit Selihom Gile's portfolio"
              aria-label="Visit Selihom Gile's portfolio"
            >
              Selihom G.
            </motion.a>
          </motion.p>
        </div>
      </div>
    </motion.footer>
  );
}
