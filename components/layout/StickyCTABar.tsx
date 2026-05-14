// components/layout/StickyCTABar.tsx
"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SKY, NAVY, labelStyle, scrollTo } from "@/lib/constants";
import { hoverPop, tapPress } from "@/lib/animations";

export function StickyCTABar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="sticky-cta-bar"
          style={{
            position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 99,
            background: "rgba(16,37,63,0.97)",
            borderTop: `2px solid ${SKY}`,
            padding: "0.75rem 1.25rem",
            display: "flex",
            gap: "0.75rem",
          }}
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.a
            href="tel:+12048001234"
            style={{ flex: 1, ...labelStyle, fontSize: "0.62rem", border: `1px solid ${SKY}`, color: SKY, padding: "0.75rem", textAlign: "center", textDecoration: "none" }}
            whileHover={hoverPop}
            whileTap={tapPress}
          >
            Call Now
          </motion.a>
          <motion.button
            onClick={() => scrollTo("booking")}
            style={{ flex: 2, ...labelStyle, fontSize: "0.62rem", background: SKY, color: NAVY, padding: "0.75rem", border: "none" }}
            whileHover={hoverPop}
            whileTap={tapPress}
          >
            Book Your Cut Now
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
