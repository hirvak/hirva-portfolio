import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';
import SectionShell from './SectionShell';
import { achievementsData } from '../data/portfolioData';
import {
  MOTION_EASE,
  MOTION_DURATION,
  MOTION_STAGGER,
  MOTION_VIEWPORT,
  prefersReducedMotion,
} from '../lib/motion';

export default function Achievements() {
  const reduced = prefersReducedMotion();

  return (
    <SectionShell
      id="achievements"
      title="Achievements"
      subtitle="Competitive exams, hackathons, and open-source recognition."
      icon={<Award className="h-4 w-4" aria-hidden="true" />}
      band="soft"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2" style={{ perspective: 900 }}>
        {achievementsData.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={reduced ? false : { opacity: 0, y: 20, rotateX: 12 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={MOTION_VIEWPORT}
            transition={{
              duration: MOTION_DURATION.reveal,
              delay: idx * MOTION_STAGGER,
              ease: MOTION_EASE,
            }}
            whileHover={reduced ? undefined : { y: -3 }}
            className="editorial-card rounded-surface border border-line bg-surface p-5 space-y-1 hover:border-accent/60"
          >
            <h3 className="font-heading text-lg font-semibold text-ink">
              {item.title}
            </h3>
            <p className="text-xs text-muted">{item.detail}</p>
          </motion.div>
        ))}
      </div>
    </SectionShell>
  );
}
