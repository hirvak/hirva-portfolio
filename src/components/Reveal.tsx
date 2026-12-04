import React from 'react';
import { motion } from 'framer-motion';
import {
  MOTION_EASE,
  MOTION_DURATION,
  MOTION_VIEWPORT,
  prefersReducedMotion,
} from '../lib/motion';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 24,
}: RevealProps) {
  const reduced = prefersReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={MOTION_VIEWPORT}
      transition={{
        duration: MOTION_DURATION.reveal,
        delay,
        ease: MOTION_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
