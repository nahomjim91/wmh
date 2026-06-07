// components/sections/LocationSection.tsx
"use client";
import { motion } from "framer-motion";
import { MapView } from "@/components/Map";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SKY, NAVY, BG_BEIGE, FONT_BODY, FONT_LABEL, LOCATION_INFO } from "@/lib/constants";
import {
  staggerSlow, staggerFast,
  fadeUp, fadeUpDramatic,
  scaleInDramatic, lineExpandY,
  hoverLift, vpOnce,
} from "@/lib/animations";

export function LocationSection() {
  return (
    <section
      id="location"
      aria-label="WMH Barber Shop location, hours, and contact information"
      className="py-24 md:py-32"
      style={{ background: BG_BEIGE }}
      // ✅ itemScope — marks entire section as the BarberShop entity
      itemScope
      itemType="https://schema.org/BarberShop"
    >
      {/* Hidden machine-readable name — ties microdata to the business */}
      <meta itemProp="name" content="WMH Barber Shop" />
      <meta itemProp="url" content="https://wmhbarbershop.ca" />

      <div className="container">

        {/* Header */}
        <motion.div
          variants={staggerSlow}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
          className="mb-14"
        >
          <SectionLabel>VII — Location</SectionLabel>
          <motion.h2
            variants={fadeUpDramatic}
            className="font-bold leading-tight mt-3 mb-10 text-4xl md:text-5xl"
            style={{ fontFamily: "'Cinzel', serif", color: NAVY }}
          >
            Visit Us<br />
            <span style={{ color: SKY }}>in Winnipeg</span>
          </motion.h2>

          {/* Info cards — 1 col → 2 col sm → 4 col lg */}
          <motion.div
            variants={staggerFast}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {LOCATION_INFO.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={hoverLift}
                className="relative pl-6"
              >
                {/* Animated left border */}
                <motion.span
                  variants={lineExpandY}
                  aria-hidden="true"
                  className="absolute left-0 top-0 bottom-0 w-0.5 block"
                  style={{ background: SKY, transformOrigin: "top" }}
                />
                <div
                  className="font-semibold tracking-widest uppercase text-xs mb-2"
                  style={{ fontFamily: FONT_LABEL, color: "rgba(73,197,246,0.7)" }}
                >
                  {item.label}
                </div>
                {item.lines.map((line, j) => (
                  <div
                    key={j}
                    className={j === 0 ? "text-base font-medium" : "text-sm mt-0.5"}
                    style={{
                      fontFamily: FONT_BODY,
                      color: j === 0 ? NAVY : "rgba(16,37,63,0.5)",
                    }}
                  >
                    {/* ✅ Address microdata */}
                    {item.label === "Address" && j === 0 && (
                      <span
                        itemProp="address"
                        itemScope
                        itemType="https://schema.org/PostalAddress"
                      >
                        <span itemProp="streetAddress">{line}</span>
                      </span>
                    )}
                    {item.label === "Address" && j === 1 && (
                      <span>
                        <span itemProp="addressLocality">Winnipeg</span>,{" "}
                        <span itemProp="addressRegion">MB</span>
                      </span>
                    )}
                    {/* ✅ Phone — correct number, itemProp, aria-label */}
                    {item.label === "Phone" && j === 0 && (
                      <a
                        href="tel:+12045053672"
                        aria-label="Call WMH Barber Shop at (204) 505-3672"
                        className="no-underline hover:underline transition-all"
                        style={{ color: NAVY }}
                        itemProp="telephone"
                      >
                        {line}
                      </a>
                    )}
                    {/* Hours microdata */}
                    {item.label === "Hours" && j === 0 && (
                      <span
                        itemProp="openingHours"
                        content="Mo-Sa 10:00-21:00"
                      >
                        {line}
                      </span>
                    )}
                    {item.label === "Hours" && j === 1 && (
                      <span
                        itemProp="openingHours"
                        content="Su 12:00-20:30"
                      >
                        {line}
                      </span>
                    )}
                    {/* Default rendering for Transit + non-special lines */}
                    {item.label !== "Phone" &&
                     item.label !== "Address" &&
                     item.label !== "Hours" && (
                      <span>{line}</span>
                    )}
                  </div>
                ))}
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Map */}
        <motion.div
          variants={scaleInDramatic}
          initial="hidden"
          whileInView="visible"
          viewport={vpOnce}
          className="h-96 md:h-[420px] overflow-hidden"
          style={{ border: `1px solid rgba(73,197,246,0.25)` }}
          // ✅ aria-label on map container for screen readers
          aria-label="Map showing WMH Barber Shop at 612 Ellice Ave, Winnipeg"
          itemProp="hasMap"
        >
          <MapView />
        </motion.div>
      </div>
    </section>
  );
}