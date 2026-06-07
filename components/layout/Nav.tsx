// components/layout/Nav.tsx
"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SKY, NAVY, NAV_LINKS, scrollTo } from "@/lib/constants";
import {
  navDrop, mobileMenuSlide,
  staggerFast, fadeUpSm,
  hoverPop, tapPress,
} from "@/lib/animations";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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
    // ── SEO: <header> is a landmark element Google uses for site structure.
    // role="banner" reinforces it as the primary site header.
    <motion.header
      role="banner"
      variants={navDrop}
      initial="hidden"
      animate="visible"
      className={[
        "fixed top-0 left-0 right-0 z-50 w-full overflow-hidden transition-all duration-300",
        scrolled
          ? "bg-[#F5F0B5]/90 backdrop-blur-md border-b border-[#10253F]/10 shadow-sm"
          : "bg-transparent",
      ].join(" ")}
    >
      {/* ── nav wraps the navigation links specifically ── */}
      <nav
        aria-label="Main navigation"
        className="w-full max-w-full px-4 sm:px-6 lg:px-10 flex items-center justify-between py-4 mx-auto"
      >
        {/* ── Logo — aria-label tells screen readers what this button does ── */}
        <motion.button
          onClick={() => handleScrollTo("hero")}
          aria-label="WMH Barber Shop — back to top"
          className="flex flex-col leading-none text-left bg-transparent border-none cursor-pointer shrink-0"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <span
            className={`font-bold text-xl sm:text-2xl transition-colors duration-300 ${
              scrolled ? "text-[#10253F]" : "text-white"
            }`}
            style={{ fontFamily: "'Cinzel', serif", letterSpacing: "0.08em" }}
          >
            WMH
          </span>
          <span
            className={`font-semibold uppercase text-[10px] sm:text-xs transition-colors duration-300 ${
              scrolled ? "text-[#49C5F6]" : "text-[#49C5F6]/80"
            }`}
            style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: "0.2em" }}
          >
            Barber Shop
          </span>
        </motion.button>

        {/* ── Desktop nav links ── */}
        <motion.ul
          role="list"
          className="hidden md:flex items-center gap-6 lg:gap-8 min-w-0 list-none m-0 p-0"
          variants={staggerFast}
          initial="hidden"
          animate="visible"
        >
          {NAV_LINKS.map(([label, id]) => (
            <li key={id}>
              <motion.button
                onClick={() => handleScrollTo(id)}
                aria-label={`Go to ${label} section`}
                className={`bg-transparent border-none cursor-pointer font-semibold uppercase text-xs whitespace-nowrap transition-colors duration-300 ${
                  scrolled ? "text-[#10253F]/60" : "text-white/70"
                }`}
                style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: "0.15em" }}
                variants={fadeUpSm}
                whileHover={{ color: SKY, y: -2 }}
                whileTap={tapPress}
              >
                {label}
              </motion.button>
            </li>
          ))}
        </motion.ul>

        {/* ── Desktop CTAs ── */}
        <motion.div
          className="hidden md:flex items-center gap-3 shrink-0"
          variants={staggerFast}
          initial="hidden"
          animate="visible"
        >
          {/* ✅ Real phone number + aria-label for screen readers */}
          <motion.a
            href="tel:+12045053672"
            aria-label="Call WMH Barber Shop"
            className="btn-gold text-xs px-5 py-2.5 whitespace-nowrap"
            variants={fadeUpSm}
            whileHover={hoverPop}
            whileTap={tapPress}
          >
            Call Now
          </motion.a>
          <motion.button
            onClick={() => handleScrollTo("booking")}
            aria-label="Book an appointment at WMH Barber Shop"
            className="btn-gold-solid text-xs px-5 py-2.5 whitespace-nowrap"
            variants={fadeUpSm}
            whileHover={hoverPop}
            whileTap={tapPress}
          >
            Book Your Cut
          </motion.button>
        </motion.div>

        {/* ── Hamburger ── aria-expanded tells screen readers menu state ── */}
        <motion.button
          className="flex md:hidden flex-col justify-center gap-[5px] p-2 bg-transparent border-none cursor-pointer shrink-0"
          onClick={() => setMenuOpen(!menuOpen)}
          whileTap={tapPress}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="block"
              style={{
                width: 22,
                height: 2,
                borderRadius: 2,
                background:
                  i === 1 && menuOpen
                    ? "transparent"
                    : menuOpen
                    ? SKY
                    : scrolled
                    ? NAVY
                    : "white",
              }}
              animate={{
                rotate:  i === 0 && menuOpen ? 45  : i === 2 && menuOpen ? -45 : 0,
                y:       i === 0 && menuOpen ? 7   : i === 2 && menuOpen ? -7  : 0,
                opacity: i === 1 && menuOpen ? 0   : 1,
              }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </motion.button>
      </nav>

      {/* ── Mobile menu drawer ── id matches aria-controls above ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-label="Mobile navigation menu"
            variants={mobileMenuSlide}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="md:hidden w-full overflow-hidden border-t border-[#49C5F6]/25 bg-[#F5F0B5]/98"
          >
            <ul role="list" className="flex flex-col gap-5 px-5 pt-6 pb-8 list-none m-0 p-0 px-5 pt-6 pb-8">

              {/* Nav links */}
              {[...NAV_LINKS, ["Location", "location"] as const].map(([label, id], i) => (
                <li key={id}>
                  <motion.button
                    onClick={() => handleScrollTo(id)}
                    aria-label={`Go to ${label} section`}
                    className="w-full text-left bg-transparent border-none cursor-pointer font-semibold uppercase text-sm text-[#10253F]"
                    style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: "0.15em" }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ x: 6, color: SKY }}
                  >
                    {label}
                  </motion.button>
                </li>
              ))}

              {/* Divider */}
              <li aria-hidden="true" className="h-px w-full bg-[#10253F]/10" />

              {/* CTAs */}
              <li className="flex flex-col gap-3 w-full">
                <motion.a
                  href="tel:+12045053672"
                  aria-label="Call WMH Barber Shop"
                  className="btn-gold text-sm py-3 text-center w-full block"
                  whileHover={hoverPop}
                  whileTap={tapPress}
                >
                  Call Now
                </motion.a>
                <motion.button
                  onClick={() => handleScrollTo("booking")}
                  aria-label="Book an appointment"
                  className="btn-gold-solid text-sm py-3 w-full block"
                  whileHover={hoverPop}
                  whileTap={tapPress}
                >
                  Book Your Cut Now
                </motion.button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}