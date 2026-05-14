// components/layout/Footer.tsx
"use client";
import { motion } from "framer-motion";
import { Stars } from "@/components/ui/Stars";
import {
  SKY, NAVY, CREAM,
  FONT_DISPLAY, FONT_BODY, labelStyle,
  FOOTER_NAV_LINKS,
  scrollTo,
} from "@/lib/constants";
import { fadeIn, fadeUp, staggerSlow, vpOnce } from "@/lib/animations";

export function Footer() {
  return (
    <motion.footer
      style={{ background: NAVY, borderTop: `3px solid ${SKY}`, padding: "3rem 0 2rem" }}
      variants={fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={vpOnce}
    >
      <div className="container">
        <motion.div
          variants={staggerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
          style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "2.5rem", marginBottom: "2.5rem" }}
        >
          {/* Brand */}
          <motion.div variants={fadeUp}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "1.6rem", color: CREAM, letterSpacing: "0.08em", marginBottom: "0.2rem" }}>
              WMH
            </div>
            <div style={{ ...labelStyle, fontSize: "0.5rem", letterSpacing: "0.3em", color: SKY, marginBottom: "1rem" }}>
              Barber Shop
            </div>
            <p style={{ fontFamily: FONT_BODY, fontSize: "0.78rem", color: "rgba(245,240,181,0.4)", lineHeight: 1.65 }}>
              Precision cuts. Consistent results.<br />Walk out confident every time.
            </p>
          </motion.div>

          {/* Navigate */}
          <motion.div variants={fadeUp}>
            <div style={{ ...labelStyle, fontSize: "0.58rem", color: SKY, marginBottom: "1rem" }}>Navigate</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
              {FOOTER_NAV_LINKS.map(([label, id]) => (
                <motion.button
                  key={id}
                  onClick={() => scrollTo(id)}
                  style={{ fontFamily: FONT_BODY, fontSize: "0.82rem", color: "rgba(245,240,181,0.45)", textAlign: "left", background: "none", border: "none" }}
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
            <div style={{ ...labelStyle, fontSize: "0.58rem", color: SKY, marginBottom: "1rem" }}>Contact</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
              <a href="tel:+12048001234" style={{ fontFamily: FONT_BODY, fontSize: "0.82rem", color: "rgba(245,240,181,0.45)", textDecoration: "none" }}>
                +1 (204) 800-1234
              </a>
              <span style={{ fontFamily: FONT_BODY, fontSize: "0.82rem", color: "rgba(245,240,181,0.45)" }}>612 Ellice Ave, Winnipeg</span>
              <span style={{ fontFamily: FONT_BODY, fontSize: "0.82rem", color: "rgba(245,240,181,0.45)" }}>Mon–Sat: 9am–7pm</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid rgba(73,197,246,0.15)", paddingTop: "1.5rem", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
          <span style={{ fontFamily: FONT_BODY, fontSize: "0.72rem", color: "rgba(245,240,181,0.25)" }}>
            © {new Date().getFullYear()} WMH Barber Shop. All rights reserved.
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Stars count={5} />
            <span style={{ fontFamily: FONT_BODY, fontSize: "0.72rem", color: "rgba(245,240,181,0.25)" }}>4.9 on Google</span>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
