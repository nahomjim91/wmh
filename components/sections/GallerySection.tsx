// components/sections/GallerySection.tsx
"use client";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SKY, NAVY, BG_BEIGE, GALLERY_IMGS } from "@/lib/constants";
import { staggerSlow, staggerFast, fadeUpDramatic, scaleIn, scaleInDramatic, hoverScaleImg, vpOnce } from "@/lib/animations";

// ✅ Explicit type — pos is optional, no `as const` inference conflict
type GridItem = {
  col: string;
  row: string;
  idx: number;
  pos?: string;
};

const DESKTOP_GRID: GridItem[] = [
  { col: "1 / 6",   row: "1 / 3", idx: 0 },
  { col: "6 / 10",  row: "1 / 2", idx: 1, pos: "center top" },
  { col: "10 / 13", row: "1 / 2", idx: 2 },
  { col: "6 / 9",   row: "2 / 3", idx: 3, pos: "center top" },
  { col: "9 / 13",  row: "2 / 3", idx: 4 },
];

export function GallerySection() {
  return (
    <section id="gallery" className="py-24 md:py-32" style={{ background: BG_BEIGE }}>
      <div className="container">

        {/* Header */}
        <motion.div variants={staggerSlow} initial="hidden" whileInView="visible" viewport={vpOnce} className="mb-12">
          <SectionLabel>V — Gallery</SectionLabel>
          <motion.h2
            variants={fadeUpDramatic}
            className="font-bold leading-tight mt-3 text-4xl md:text-5xl"
            style={{ fontFamily: "'Cinzel', serif", color: NAVY }}
          >
            Real Cuts.<br />
            <span style={{ color: SKY }}>Real Results.</span>
          </motion.h2>
        </motion.div>

        {/* Desktop grid — hidden on mobile */}
        <motion.div
          className="hidden md:grid gap-2.5"
          style={{ gridTemplateColumns: "repeat(12, 1fr)", gridTemplateRows: "280px 280px" }}
          variants={staggerFast}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
        >
          {DESKTOP_GRID.map(({ col, row, idx, pos }, i) => (
            <motion.div
              key={i}
              className="overflow-hidden gallery-img"
              style={{ gridColumn: col, gridRow: row }}
              variants={scaleInDramatic}
              whileHover={{ scale: 1.02, transition: { duration: 0.5 } }}
            >
              <motion.img
                src={GALLERY_IMGS[idx].src}
                alt={GALLERY_IMGS[idx].alt}
                className="w-full h-full object-cover"
                // ✅ pos is now safely optional — falls back to "center"
                style={{ objectPosition: pos ?? "center" }}
                whileHover={hoverScaleImg}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile grid — 2 col, shown only on mobile */}
        <motion.div
          className="grid md:hidden grid-cols-2 gap-2.5"
          variants={staggerFast}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
        >
          {GALLERY_IMGS.map((img, i) => (
            <motion.div key={i} className="overflow-hidden gallery-img h-44" variants={scaleIn}>
              <motion.img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover"
                whileHover={hoverScaleImg}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}