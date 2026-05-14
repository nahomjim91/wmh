// components/sections/GallerySection.tsx
"use client";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import {
  SKY, NAVY, BG_BEIGE,
  FONT_DISPLAY,
  GALLERY_IMGS,
} from "@/lib/constants";
import {
  staggerSlow, staggerFast,
  fadeUpDramatic,
  scaleIn, scaleInDramatic,
  hoverScaleImg, vpOnce,
} from "@/lib/animations";

// Desktop grid layout config — keeps the JSX clean
const DESKTOP_GRID = [
  { col: "1 / 6",   row: "1 / 3", idx: 0 },
  { col: "6 / 10",  row: "1 / 2", idx: 1, pos: "center top" },
  { col: "10 / 13", row: "1 / 2", idx: 2 },
  { col: "6 / 9",   row: "2 / 3", idx: 3, pos: "center top" },
  { col: "9 / 13",  row: "2 / 3", idx: 4 },
] as const;

export function GallerySection() {
  return (
    <section id="gallery" style={{ background: BG_BEIGE, padding: "6rem 0" }}>
      <div className="container">

        {/* Header */}
        <motion.div variants={staggerSlow} initial="hidden" whileInView="visible" viewport={vpOnce} style={{ marginBottom: "3rem" }}>
          <SectionLabel>V — Gallery</SectionLabel>
          <motion.h2
            variants={fadeUpDramatic}
            style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: "clamp(2rem, 4vw, 3.2rem)", lineHeight: 1.1, color: NAVY, marginTop: "0.875rem" }}
          >
            Real Cuts.<br />
            <span style={{ color: SKY }}>Real Results.</span>
          </motion.h2>
        </motion.div>

        {/* Desktop grid */}
        <motion.div
          className="gallery-grid-desktop"
          variants={staggerFast}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
          style={{ display: "grid", gap: "0.625rem", gridTemplateColumns: "repeat(12, 1fr)", gridTemplateRows: "240px 240px" }}
        >
          {DESKTOP_GRID.map(({ col, row, idx, pos }, i) => (
            <motion.div
              key={i}
              className="gallery-img"
              style={{ gridColumn: col, gridRow: row, overflow: "hidden" }}
              variants={scaleInDramatic}
              whileHover={{ scale: 1.02, transition: { duration: 0.5 } }}
            >
              <motion.img
                src={GALLERY_IMGS[idx].src}
                alt={GALLERY_IMGS[idx].alt}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos ?? "center" }}
                whileHover={hoverScaleImg}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile grid */}
        <motion.div
          className="gallery-grid-mobile"
          variants={staggerFast}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
          style={{ display: "none", gap: "0.625rem", gridTemplateColumns: "1fr 1fr" }}
        >
          {GALLERY_IMGS.map((img, i) => (
            <motion.div key={i} className="gallery-img" style={{ height: 160, overflow: "hidden" }} variants={scaleIn}>
              <motion.img
                src={img.src}
                alt={img.alt}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                whileHover={hoverScaleImg}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
