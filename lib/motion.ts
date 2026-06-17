import type { Variants, Transition } from "framer-motion";

/** Bouncy spring used for almost every entrance — kids love the overshoot. */
export const springy: Transition = {
  type: "spring",
  stiffness: 460,
  damping: 13,
  mass: 0.7,
};

/** Pop in from nothing with a tiny tilt, then settle. Pass a custom index for stagger. */
export const popIn: Variants = {
  hidden: { scale: 0, opacity: 0, rotate: -10 },
  show: (i: number = 0) => ({
    scale: 1,
    opacity: 1,
    rotate: 0,
    transition: { ...springy, delay: i * 0.12 },
  }),
};

/** Rise + fade for headlines and text. */
export const fadeUp: Variants = {
  hidden: { y: 22, opacity: 0 },
  show: (i: number = 0) => ({
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 280, damping: 22, delay: i * 0.1 },
  }),
};

/** Gentle idle bob for friendly characters. */
export const floatLoop = {
  y: [0, -9, 0],
  transition: { duration: 2.6, repeat: Infinity, ease: "easeInOut" as const },
};

/** Frustrated wiggle for "stuck" / mismatched trades. */
export const wiggleLoop = {
  rotate: [0, -7, 7, -7, 7, 0],
  transition: { duration: 0.7, repeat: Infinity, repeatDelay: 0.7, ease: "easeInOut" as const },
};

/** Container that staggers its children. */
export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
