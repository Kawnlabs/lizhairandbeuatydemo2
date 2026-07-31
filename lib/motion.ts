import type { Variants, Transition } from "framer-motion";

/** The brief's motion spec: 0.6–0.9s, ease in out, stagger children. */
export const EASE = [0.33, 0.72, 0.28, 1] as const;

export const base: Transition = { duration: 0.8, ease: EASE };

/** Fade + slide up. Default for text blocks and section heads. */
export const rise: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: base },
};

/** Scale from 95% → 100%. Default for images and large panels. */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.9, ease: EASE } },
};

/** Parent that staggers its children 80ms apart. */
export const stagger = (delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren } },
});

/** Child of a staggered grid. */
export const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

/** Headline lines that slide up from behind a mask. */
export const maskLine: Variants = {
  hidden: { y: "105%" },
  show: { y: 0, transition: { duration: 1, ease: EASE } },
};

/** Viewport settings shared by every scroll reveal. */
export const inView = { once: true, amount: 0.12, margin: "0px 0px -6% 0px" } as const;
