import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';
import TechLogo from './TechLogos';
import { skillsWallRows } from '../data/portfolioData';
import {
  MOTION_EASE,
  MOTION_DURATION,
  MOTION_VIEWPORT,
  prefersReducedMotion,
} from '../lib/motion';

interface SkillsProps {
  onSelectSkill?: (skill: string) => void;
  highlightedSkill?: string | null;
}

export default function Skills({ onSelectSkill, highlightedSkill }: SkillsProps) {
  const reduced = prefersReducedMotion();
  const [activeChip, setActiveChip] = useState<string | null>(null);

  let flatIndex = 0;

  return (
    <section
      id="skills"
      className="relative bg-grad-soft py-16 md:py-24 scroll-mt-16"
    >
      {/* Animated left-to-right hairline section divider */}
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
        {reduced ? (
          <div className="h-px w-full bg-line mb-14 md:mb-20" />
        ) : (
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: MOTION_DURATION.revealSlow, ease: MOTION_EASE }}
            style={{ originX: 0 }}
            className="h-px w-full bg-line mb-14 md:mb-20"
          />
        )}
      </div>

      <div className="mx-auto max-w-[1040px] px-5 sm:px-8 space-y-8">
        {/* Section Header matching original "What I Work With" design */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-[3px] w-7 rounded-full"
                style={{ backgroundImage: 'var(--grad-brand)' }}
              />
              <span className="text-accent">
                <Layers className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <h2 className="font-heading text-2xl font-semibold text-ink">
              What I Work With
            </h2>
            <p className="text-base text-muted">
              Tools and technologies I use to build, experiment and ship.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 font-mono text-xs text-muted shrink-0">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span>Hover to explore stack</span>
          </div>
        </div>

        {/* One large rounded container holding centred wrapping wall of pill chips */}
        <div className="editorial-card rounded-surface border border-line bg-surface bg-grad-soft p-5 sm:p-8 md:p-10">
          <div className="flex flex-col items-center gap-3 sm:gap-4">
            {skillsWallRows.map((row, rIdx) => (
              <div
                key={rIdx}
                className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5"
              >
                {row.map((skill) => {
                  const idx = flatIndex++;
                  const isFocusedOrHovered = activeChip === skill;
                  const isDimmed = activeChip !== null && !isFocusedOrHovered;
                  const isFiltered =
                    highlightedSkill?.toLowerCase() === skill.toLowerCase();

                  return (
                    <motion.button
                      key={skill}
                      type="button"
                      onClick={() => onSelectSkill?.(skill)}
                      onMouseEnter={() => setActiveChip(skill)}
                      onMouseLeave={() => setActiveChip(null)}
                      onFocus={() => setActiveChip(skill)}
                      onBlur={() => setActiveChip(null)}
                      initial={reduced ? false : { opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={MOTION_VIEWPORT}
                      transition={{
                        duration: 0.35,
                        delay: Math.min(idx * 0.02, 0.45),
                        ease: MOTION_EASE,
                      }}
                      whileTap={reduced ? undefined : { scale: 0.96 }}
                      className={`group editorial-card inline-flex items-center gap-2 sm:gap-2.5 rounded-control border bg-surface px-3 py-2 sm:px-4 sm:py-2.5 transition-all duration-200 ${
                        isFocusedOrHovered
                          ? '-translate-y-1 border-brown-300 shadow-md'
                          : isFiltered
                          ? 'border-accent bg-accent-soft'
                          : 'border-line'
                      } ${isDimmed ? 'opacity-55' : 'opacity-100'}`}
                    >
                      <span className="inline-flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110">
                        <TechLogo name={skill} className="h-full w-full object-contain" />
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-ink whitespace-nowrap">
                        {skill}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
