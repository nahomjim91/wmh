// components/layout/StickyCTABar.tsx
"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SKY, NAVY, FONT_LABEL, scrollTo } from "@/lib/constants";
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
          // Only show on mobile — hidden md+
          className="fixed w-full bottom-0 left-0 right-0 z-50 flex md:hidden gap-3 px-5 py-3"
          style={{ background: "rgba(16,37,63,0.97)", borderTop: `2px solid ${SKY}` }}
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.a
            href="tel:+12048001234"
            className="flex-1 text-center font-semibold tracking-widest uppercase text-sm py-3 border no-underline"
            style={{
              fontFamily: FONT_LABEL,
              color: SKY,
              borderColor: SKY,
            }}
            whileHover={hoverPop}
            whileTap={tapPress}
          >
            Call Now
          </motion.a>
          <motion.button
            onClick={() => scrollTo("booking")}
            className="flex-2 font-semibold tracking-widest uppercase text-sm py-3 border-none cursor-pointer"
            style={{
              fontFamily: FONT_LABEL,
              background: SKY,
              color: NAVY,
            }}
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