import type { Transition, Variants } from "motion/react";

export const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  quick: 0.18,
  standard: 0.45,
  editorial: 0.7,
} as const;

export const TRANSITION_PREMIUM: Transition = {
  duration: DURATION.standard,
  ease: EASE_PREMIUM,
};

export const TRANSITION_EDITORIAL: Transition = {
  duration: DURATION.editorial,
  ease: EASE_PREMIUM,
};

export const REVEAL_VIEWPORT = {
  once: true,
  amount: 0.12,
} as const;

export const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: TRANSITION_EDITORIAL,
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};
