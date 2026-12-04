import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import SectionShell from './SectionShell';
import { experiencesData } from '../data/portfolioData';
import {
  MOTION_EASE,
  MOTION_DURATION,
  MOTION_VIEWPORT,
  prefersReducedMotion,
} from '../lib/motion';

export default function Experience() {
  const reduced = prefersReducedMotion();
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <SectionShell
      id="experience"
      title="Experience"
      subtitle="Internships focused on backend APIs, data pipelines, and machine learning."
      icon={<Briefcase className="h-4 w-4" aria-hidden="true" />}
      band="soft"
    >
      <div ref={timelineRef} className="relative overflow-x-clip pl-7 sm:pl-9 space-y-6">
        {/* Static track + scroll-drawn brand gradient timeline line */}
        <div
          aria-hidden="true"
          className="absolute left-2.5 top-3 bottom-3 w-[2px] bg-line/70"
        />
        {reduced ? (
          <div
            aria-hidden="true"
            className="absolute left-2.5 top-3 bottom-3 w-[2px]"
            style={{ backgroundImage: 'var(--grad-brand)' }}
          />
        ) : (
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: lineScaleY,
              originY: 0,
              backgroundImage: 'var(--grad-brand)',
            }}
            className="absolute left-2.5 top-3 bottom-3 w-[2px]"
          />
        )}

        {experiencesData.map((exp, idx) => (
          <div key={`${exp.year}-${exp.company}`} className="relative">
            {/* Node dot pop (scale 0 -> 1.2 -> 1) */}
            {reduced ? (
              <span
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[30px] top-6 h-3.5 w-3.5 rounded-full border-2 border-surface shadow-xs"
                style={{ backgroundImage: 'var(--grad-brand)' }}
              />
            ) : (
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: [0, 1.25, 1], opacity: 1 }}
                viewport={MOTION_VIEWPORT}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.1,
                  ease: MOTION_EASE,
                }}
                className="absolute -left-[22px] sm:-left-[30px] top-6 h-3.5 w-3.5 rounded-full border-2 border-surface shadow-xs"
                style={{ backgroundImage: 'var(--grad-brand)' }}
              />
            )}

            {/* Experience card slides in from the right */}
            <motion.article
              initial={reduced ? false : { opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={MOTION_VIEWPORT}
              transition={{
                duration: MOTION_DURATION.reveal,
                delay: idx * 0.08,
                ease: MOTION_EASE,
              }}
              className="editorial-card rounded-surface border border-line bg-surface p-6 space-y-3 hover:border-accent/60"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-heading text-lg font-semibold text-ink">
                    {exp.company}
                  </h3>
                  <p className="text-base font-medium text-accent">
                    {exp.role}
                  </p>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs text-muted">
                  <span>{exp.year}</span>
                  <span aria-hidden="true">·</span>
                  <span className="rounded-control bg-accent-soft px-2.5 py-0.5 text-accent-softInk">
                    {exp.duration}
                  </span>
                </div>
              </div>

              <ul className="max-w-[65ch] space-y-1.5 text-base text-muted">
                {exp.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-accent shrink-0"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
