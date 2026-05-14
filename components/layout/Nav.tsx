// components/layout/Nav.tsx
"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SKY, NAVY, CREAM,
  FONT_DISPLAY, labelStyle,
  NAV_LINKS,
  scrollTo,
} from "@/lib/constants";
import {
  navDrop,
  mobileMenuSlide,
  staggerFast,
  fadeUpSm,
  hoverPop,
  tapPress,
} from "@/lib/animations";

export function Nav() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleScrollTo = (id: string) => {
    setMenuOpen(false);
    scrollTo(id);
  };

  return (
    <motion.nav
      className={`sticky-nav ${scrolled ? "scrolled" : ""}`}
      variants={navDrop}
      initial="hidden"
      animate="visible"
    >
      <div
        className="container"
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "1rem", paddingBottom: "1rem" }}
      >
        {/* Logo */}
        <motion.button
          onClick={() => handleScrollTo("hero")}
          style={{ display: "flex", flexDirection: "column", lineHeight: 1, textAlign: "left", background: "none", border: "none" }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "1.6rem", color: NAVY, letterSpacing: "0.1em" }}>WMH</span>
          <span style={{ ...labelStyle, fontSize: "0.5rem", letterSpacing: "0.3em", color: SKY }}>Barber Shop</span>
        </motion.button>

        {/* Desktop links */}
        <motion.div
          className="hidden-mobile"
          style={{ display: "flex", alignItems: "center", gap: "2rem" }}
          variants={staggerFast}
          initial="hidden"
          animate="visible"
        >
          {NAV_LINKS.map(([label, id]) => (
            <motion.button
              key={id}
              onClick={() => handleScrollTo(id)}
              style={{ ...labelStyle, fontSize: "0.62rem", color: "rgba(16,37,63,0.55)", background: "none", border: "none" }}
              variants={fadeUpSm}
              whileHover={{ color: SKY, y: -2 }}
              whileTap={tapPress}
            >
              {label}
            </motion.button>
          ))}
        </motion.div>

        {/* Desktop CTAs */}
        <motion.div
          className="hidden-mobile"
          style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
          variants={staggerFast}
          initial="hidden"
          animate="visible"
        >
          <motion.a
            href="tel:+12048001234"
            className="btn-gold"
            style={{ padding: "0.55rem 1.4rem", fontSize: "0.62rem" }}
            variants={fadeUpSm}
            whileHover={hoverPop}
            whileTap={tapPress}
          >
            Call Now
          </motion.a>
          <motion.button
            onClick={() => handleScrollTo("booking")}
            className="btn-gold-solid"
            style={{ padding: "0.55rem 1.4rem", fontSize: "0.62rem" }}
            variants={fadeUpSm}
            whileHover={hoverPop}
            whileTap={tapPress}
          >
            Book Your Cut
          </motion.button>
        </motion.div>

        {/* Hamburger */}
        <motion.button
          className="show-mobile"
          style={{ display: "none", flexDirection: "column", gap: 5, padding: "0.5rem", background: "none", border: "none" }}
          onClick={() => setMenuOpen(!menuOpen)}
          whileTap={tapPress}
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              style={{ width: 22, height: 1.5, display: "block", background: i === 1 && menuOpen ? "transparent" : menuOpen ? SKY : NAVY }}
              animate={{
                rotate:  i === 0 && menuOpen ? 45  : i === 2 && menuOpen ? -45 : 0,
                y:       i === 0 && menuOpen ? 6.5 : i === 2 && menuOpen ? -6.5 : 0,
                opacity: i === 1 && menuOpen ? 0   : 1,
              }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </motion.button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            variants={mobileMenuSlide}
            initial="hidden"
            animate="visible"
            exit="exit"
            style={{ background: "rgba(245,240,181,0.98)", borderTop: `1px solid rgba(73,197,246,0.25)`, overflow: "hidden" }}
          >
            <div style={{ padding: "1.5rem 1.25rem 2rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {[...NAV_LINKS, ["Location", "location"] as const].map(([label, id], i) => (
                <motion.button
                  key={id}
                  onClick={() => handleScrollTo(id)}
                  style={{ ...labelStyle, fontSize: "0.7rem", color: NAVY, textAlign: "left", background: "none", border: "none" }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ x: 6, color: SKY }}
                >
                  {label}
                </motion.button>
              ))}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginTop: "0.5rem" }}>
                <motion.a
                  href="tel:+12048001234"
                  className="btn-gold"
                  style={{ textAlign: "center", padding: "0.8rem", fontSize: "0.65rem" }}
                  whileHover={hoverPop}
                  whileTap={tapPress}
                >
                  Call Now
                </motion.a>
                <motion.button
                  onClick={() => handleScrollTo("booking")}
                  className="btn-gold-solid"
                  style={{ padding: "0.8rem", fontSize: "0.65rem", width: "100%" }}
                  whileHover={hoverPop}
                  whileTap={tapPress}
                >
                  Book Your Cut Now
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
