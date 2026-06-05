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
    <motion.nav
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
      {/* ── Main bar ── */}
      <div className="w-full max-w-full px-4 sm:px-6 lg:px-10 flex items-center justify-between py-4 mx-auto">

        {/* ── Logo ── */}
        <motion.button
          onClick={() => handleScrollTo("hero")}
          className="flex flex-col leading-none text-left bg-transparent border-none cursor-pointer shrink-0"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          {/*
            KEY FIX: no color in style={} — Tailwind className handles it.
            white on hero image, navy once scrolled.
          */}
          <span
            className={`font-bold text-xl sm:text-2xl transition-colors duration-300 ${
              scrolled ? "text-[#10253F]" : "text-white"
            }`}
            style={{ fontFamily: "'Cinzel', serif", letterSpacing: "0.08em" }}
          >
            WMH
          </span>
          {/* Sky blue always, slightly dimmed on transparent nav */}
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
        <motion.div
          className="hidden md:flex items-center gap-6 lg:gap-8 min-w-0"
          variants={staggerFast}
          initial="hidden"
          animate="visible"
        >
          {NAV_LINKS.map(([label, id]) => (
            <motion.button
              key={id}
              onClick={() => handleScrollTo(id)}
              // white/70 on hero, navy/60 when scrolled — no inline color override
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
          ))}
        </motion.div>

        {/* ── Desktop CTAs ── */}
        <motion.div
          className="hidden md:flex items-center gap-3 shrink-0"
          variants={staggerFast}
          initial="hidden"
          animate="visible"
        >
          <motion.a
            href="tel:+12048001234"
            className="btn-gold text-xs px-5 py-2.5 whitespace-nowrap"
            variants={fadeUpSm}
            whileHover={hoverPop}
            whileTap={tapPress}
          >
            Call Now
          </motion.a>
          <motion.button
            onClick={() => handleScrollTo("booking")}
            className="btn-gold-solid text-xs px-5 py-2.5 whitespace-nowrap"
            variants={fadeUpSm}
            whileHover={hoverPop}
            whileTap={tapPress}
          >
            Book Your Cut
          </motion.button>
        </motion.div>

        {/* ── Hamburger ── */}
        <motion.button
          className="flex md:hidden flex-col justify-center gap-[5px] p-2 bg-transparent border-none cursor-pointer shrink-0"
          onClick={() => setMenuOpen(!menuOpen)}
          whileTap={tapPress}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="block"
              style={{
                width: 22,
                height: 2,
                borderRadius: 2,
                // white on hero, navy when scrolled — menu open always uses SKY/navy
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
      </div>

      {/* ── Mobile menu drawer ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            variants={mobileMenuSlide}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="md:hidden w-full overflow-hidden border-t border-[#49C5F6]/25 bg-[#F5F0B5]/98"
          >
            <div className="flex flex-col gap-5 px-5 pt-6 pb-8">

              {/* Nav links */}
              {[...NAV_LINKS, ["Location", "location"] as const].map(([label, id], i) => (
                <motion.button
                  key={id}
                  onClick={() => handleScrollTo(id)}
                  className="w-full text-left bg-transparent border-none cursor-pointer font-semibold uppercase text-sm text-[#10253F]"
                  style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: "0.15em" }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ x: 6, color: SKY }}
                >
                  {label}
                </motion.button>
              ))}

              {/* Divider */}
              <div className="h-px w-full bg-[#10253F]/10" />

              {/* CTAs */}
              <div className="flex flex-col gap-3 w-full">
                <motion.a
                  href="tel:+12048001234"
                  className="btn-gold text-sm py-3 text-center w-full block"
                  whileHover={hoverPop}
                  whileTap={tapPress}
                >
                  Call Now
                </motion.a>
                <motion.button
                  onClick={() => handleScrollTo("booking")}
                  className="btn-gold-solid text-sm py-3 w-full block"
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