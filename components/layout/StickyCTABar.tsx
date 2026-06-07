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
          // ✅ aria-label tells screen readers what this bar is
          aria-label="Quick contact actions"
          role="complementary"
          className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden w-full overflow-hidden"
          style={{ background: "rgba(16,37,63,0.97)", borderTop: `2px solid ${SKY}` }}
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Call — flex-1 */}
          <motion.a
            href="tel:+12045053672"
            aria-label="Call WMH Barber Shop at (204) 505-3672"
            // ✅ flex-1 is valid Tailwind — flex-2 was not
            className="flex-1 min-w-0 flex items-center justify-center py-4 border-r font-semibold uppercase tracking-wider text-xs whitespace-nowrap no-underline"
            style={{
              fontFamily: FONT_LABEL,
              color: SKY,
              borderColor: `${SKY}40`,
              letterSpacing: "0.1em",
            }}
            whileHover={hoverPop}
            whileTap={tapPress}
          >
            Call Now
          </motion.a>

          {/* Book — grows to fill remaining space using inline flex basis */}
          <motion.button
            onClick={() => scrollTo("booking")}
            aria-label="Book an appointment at WMH Barber Shop"
            // ✅ flex-[2] is valid Tailwind arbitrary — takes 2x the space of Call
            className="flex-[2] min-w-0 flex items-center justify-center py-4 font-semibold uppercase tracking-wider text-xs whitespace-nowrap border-none cursor-pointer"
            style={{
              fontFamily: FONT_LABEL,
              background: SKY,
              color: NAVY,
              letterSpacing: "0.1em",
            }}
            whileHover={hoverPop}
            whileTap={tapPress}
          >
            Book Your Cut
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}