/*
 * WMH Barber Shop — Framer Motion Animation Config
 * File: lib/animations.ts
 *
 * Usage:
 *   import { fadeUp, staggerContainer, ... } from "@/lib/animations";
 *   <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} />
 */

import { Variants, Transition , TargetAndTransition } from "framer-motion";

// ─────────────────────────────────────────────────────────────────────────────
// SHARED TRANSITIONS
// ─────────────────────────────────────────────────────────────────────────────

/** Smooth ease used across most entrances */
export const easeOut: Transition = {
  duration: 0.7,
  ease: [0.22, 1, 0.36, 1], // custom cubic-bezier — feels cinematic
};

/** Slightly snappier — for small elements like labels, dots */
export const easeSnappy: Transition = {
  duration: 0.45,
  ease: [0.22, 1, 0.36, 1],
};

/** Slow and dramatic — for hero-level elements */
export const easeDramatic: Transition = {
  duration: 1.1,
  ease: [0.16, 1, 0.3, 1],
};

/** Spring — for scale effects, hover pops */
export const springPop: Transition = {
  type: "spring",
  stiffness: 260,
  damping: 20,
};

/** Spring — for subtle hover lifts */
export const springGentle: Transition = {
  type: "spring",
  stiffness: 180,
  damping: 22,
};

// ─────────────────────────────────────────────────────────────────────────────
// ENTRANCE VARIANTS
// Pair with: initial="hidden" whileInView="visible" viewport={{ once: true }}
// ─────────────────────────────────────────────────────────────────────────────

/** Classic fade + rise from below */
export const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: easeOut },
};

/** Fade + rise — shorter travel, for tighter spaces */
export const fadeUpSm: Variants = {
  hidden:  { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: easeSnappy },
};

/** Dramatic rise — hero headings */
export const fadeUpDramatic: Variants = {
  hidden:  { opacity: 0, y: 56 },
  visible: { opacity: 1, y: 0, transition: easeDramatic },
};

/** Fade in only — no movement */
export const fadeIn: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: easeOut },
};

/** Slide in from the left */
export const slideInLeft: Variants = {
  hidden:  { opacity: 0, x: -48 },
  visible: { opacity: 1, x: 0, transition: easeOut },
};

/** Slide in from the right */
export const slideInRight: Variants = {
  hidden:  { opacity: 0, x: 48 },
  visible: { opacity: 1, x: 0, transition: easeOut },
};

/** Scale up from slightly smaller */
export const scaleIn: Variants = {
  hidden:  { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: easeOut },
};

/** Scale in — dramatic, for gallery images */
export const scaleInDramatic: Variants = {
  hidden:  { opacity: 0, scale: 0.88 },
  visible: { opacity: 1, scale: 1, transition: easeDramatic },
};

/** Clip / reveal from below — like a curtain lifting */
export const clipReveal: Variants = {
  hidden:  { clipPath: "inset(100% 0% 0% 0%)", opacity: 0 },
  visible: {
    clipPath: "inset(0% 0% 0% 0%)",
    opacity: 1,
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
  },
};

/** Width expand from 0 — for decorative lines / dividers */
export const lineExpand: Variants = {
  hidden:  { scaleX: 0, originX: 0 },
  visible: { scaleX: 1, originX: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
};

/** Height expand from 0 — for vertical accent bars */
export const lineExpandY: Variants = {
  hidden:  { scaleY: 0, originY: 0 },
  visible: { scaleY: 1, originY: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

// ─────────────────────────────────────────────────────────────────────────────
// STAGGER CONTAINERS
// Wrap child motion elements — children inherit stagger timing
// ─────────────────────────────────────────────────────────────────────────────

/** Default stagger — 0.12s between children */
export const staggerContainer: Variants = {
  hidden:  {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.05,
    },
  },
};

/** Fast stagger — 0.08s, for many small items */
export const staggerFast: Variants = {
  hidden:  {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.0,
    },
  },
};

/** Slow stagger — 0.18s, for hero lines or feature cards */
export const staggerSlow: Variants = {
  hidden:  {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};

/** Hero stagger — dramatic delays for full cinematic entrance */
export const staggerHero: Variants = {
  hidden:  {},
  visible: {
    transition: {
      staggerChildren: 0.22,
      delayChildren: 0.3,
    },
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// HOVER / TAP INTERACTIONS
// Use directly on motion elements: whileHover={hoverLift}
// ─────────────────────────────────────────────────────────────────────────────

/** Subtle lift on hover — for cards */
export const hoverLift = {
  y: -6,
  transition: springGentle,
};

/** Scale pop — for buttons and badges */
export const hoverPop = {
  scale: 1.04,
  transition: springPop,
};

/** Gentle scale — for gallery images */

export const hoverScaleImg: TargetAndTransition = {
  scale: 1.06,
  transition: {
    duration: 0.6,
    ease: [0.22, 1, 0.36, 1],
  },
};

/** Press down — tap feedback */
export const tapPress = {
  scale: 0.97,
  transition: { duration: 0.1 },
};

// ─────────────────────────────────────────────────────────────────────────────
// NAVBAR VARIANTS
// ─────────────────────────────────────────────────────────────────────────────

export const navDrop: Variants = {
  hidden:  { y: -80, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 },
  },
};

export const mobileMenuSlide: Variants = {
  hidden:  { height: 0, opacity: 0 },
  visible: {
    height: "auto",
    opacity: 1,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    height: 0,
    opacity: 0,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// VIEWPORT CONFIG DEFAULTS
// Pass to viewport prop on motion elements
// ─────────────────────────────────────────────────────────────────────────────

/** Standard — fires once, 10% of element visible */
export const vpOnce = { once: true, amount: 0.1 };

/** Eager — fires when just the top edge enters */
export const vpEager = { once: true, amount: 0.05 };

/** Strict — fires when 25% is visible */
export const vpStrict = { once: true, amount: 0.25 };