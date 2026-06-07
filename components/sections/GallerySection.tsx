// components/sections/GallerySection.tsx
"use client";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SKY, NAVY, BG_BEIGE, GALLERY_IMGS } from "@/lib/constants";
import { staggerSlow, staggerFast, fadeUpDramatic, scaleIn, scaleInDramatic, hoverScaleImg, vpOnce } from "@/lib/animations";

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
    <section
      id="gallery"
      aria-label="Gallery of WMH Barber Shop haircuts and results"
      className="py-24 md:py-32"
      style={{ background: BG_BEIGE }}
    >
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

        {/* Desktop grid */}
        <motion.div
          className="hidden md:grid gap-2.5"
          style={{ gridTemplateColumns: "repeat(12, 1fr)", gridTemplateRows: "280px 280px" }}
          variants={staggerFast}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
          // ✅ role="list" so screen readers announce the image gallery
          role="list"
          aria-label="Haircut gallery photos"
        >
          {DESKTOP_GRID.map(({ col, row, idx, pos }, i) => (
            <motion.div
              key={i}
              className="overflow-hidden gallery-img"
              style={{ gridColumn: col, gridRow: row }}
              variants={scaleInDramatic}
              whileHover={{ scale: 1.02, transition: { duration: 0.5 } }}
              role="listitem"
            >
              <motion.img
                src={GALLERY_IMGS[idx].src}
                // ✅ Descriptive alt already in constants — Google Image Search indexes these
                alt={GALLERY_IMGS[idx].alt}
                className="w-full h-full object-cover"
                style={{ objectPosition: pos ?? "center" }}
                // ✅ loading="lazy" — all gallery images below fold should lazy load
                loading="lazy"
                whileHover={hoverScaleImg}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Mobile grid */}
        <motion.div
          className="grid md:hidden grid-cols-2 gap-2.5"
          variants={staggerFast}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
          role="list"
          aria-label="Haircut gallery photos"
        >
          {GALLERY_IMGS.map((img, i) => (
            <motion.div
              key={i}
              className="overflow-hidden gallery-img h-44"
              variants={scaleIn}
              role="listitem"
            >
              <motion.img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover"
                // ✅ lazy load all gallery images
                loading="lazy"
                whileHover={hoverScaleImg}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}