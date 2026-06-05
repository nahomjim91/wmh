// components/ui/SectionLabel.tsx
"use client";
import { motion } from "framer-motion";
import { SKY, FONT_LABEL } from "@/lib/constants";
import { staggerContainer, lineExpand, fadeUpSm, vpOnce } from "@/lib/animations";

interface SectionLabelProps {
  children: React.ReactNode;
}

export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={vpOnce}
      className="flex items-center gap-3 mb-3"
    >
      <motion.span
        variants={lineExpand}
        className="block h-0.5 w-8 shrink-0"
        style={{ background: SKY, transformOrigin: "left" }}
      />
      <motion.span
        variants={fadeUpSm}
        className="font-semibold tracking-widest uppercase text-xs"
        style={{ fontFamily: FONT_LABEL, color: "#10253F" }}
      >
        {children}
      </motion.span>
    </motion.div>
  );
}