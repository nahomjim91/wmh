// components/ui/SectionLabel.tsx
"use client";
import { motion } from "framer-motion";
import { SKY, labelStyle } from "@/lib/constants";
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
      style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.75rem" }}
    >
      <motion.span
        variants={lineExpand}
        style={{
          width: "2rem",
          height: 2,
          background: SKY,
          display: "block",
          transformOrigin: "left",
        }}
      />
      <motion.span variants={fadeUpSm} style={labelStyle}>
        {children}
      </motion.span>
    </motion.div>
  );
}
