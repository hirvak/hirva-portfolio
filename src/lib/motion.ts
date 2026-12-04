import type { Transition, Variants } from 'framer-motion';

export const MOTION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MOTION_DURATION = {
  hover: 0.15,
  ui: 0.3,
  reveal: 0.6,
  revealSlow: 0.75,
} as const;

export const MOTION_STAGGER = 0.07;

export const MOTION_VIEWPORT = {
  once: true,
  amount: 0.2,
} as const;

export const revealTransition: Transition = {
  duration: MOTION_DURATION.reveal,
  ease: MOTION_EASE,
};

export const uiTransition: Transition = {
  duration: MOTION_DURATION.ui,
  ease: MOTION_EASE,
};

export const revealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: revealTransition,
  },
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: MOTION_STAGGER,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATION.reveal,
      ease: MOTION_EASE,
    },
  },
};

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
