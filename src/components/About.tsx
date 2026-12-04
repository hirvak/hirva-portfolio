import React from 'react';
import { motion } from 'framer-motion';
import { User } from 'lucide-react';
import SectionShell from './SectionShell';
import {
  coreCapabilities,
  educationData,
  roadmapLine,
} from '../data/portfolioData';
import type { ContributionCalendar } from '../types/github';
import {
  MOTION_EASE,
  MOTION_DURATION,
  MOTION_STAGGER,
  MOTION_VIEWPORT,
  prefersReducedMotion,
} from '../lib/motion';

interface AboutProps {
  calendar: ContributionCalendar | null;
}

export default function About({ calendar }: AboutProps) {
  const reduced = prefersReducedMotion();

  const getLevelClass = (level: number) => {
    switch (level) {
      case 1:
        return 'bg-accent/25';
      case 2:
        return 'bg-accent/50';
      case 3:
        return 'bg-accent/75';
      case 4:
        return 'bg-accent';
      default:
        return 'bg-line/70';
    }
  };

  return (
    <SectionShell
      id="about"
      title="About"
      subtitle="Education, engineering capabilities, and current technical focus."
      icon={<User className="h-4 w-4" aria-hidden="true" />}
    >
      <div className="space-y-10">
        {/* Core Capabilities */}
        <div className="space-y-4">
          <h3 className="font-heading text-lg font-semibold text-ink">
            Core capabilities
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {coreCapabilities.map((cap, idx) => (
              <motion.div
                key={cap.title}
                initial={reduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{
                  duration: MOTION_DURATION.reveal,
                  delay: idx * MOTION_STAGGER,
                  ease: MOTION_EASE,
                }}
                whileHover={reduced ? undefined : { y: -3 }}
                className="editorial-card rounded-surface border border-line bg-surface p-5 space-y-2 hover:border-accent/60"
              >
                <h4 className="font-sans text-base font-semibold text-ink">
                  {cap.title}
                </h4>
                <p className="font-mono text-xs text-muted">
                  {cap.items.join(' · ')}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="space-y-4">
          <h3 className="font-heading text-lg font-semibold text-ink">
            Education
          </h3>
          <div className="editorial-card divide-y divide-line rounded-surface border border-line bg-surface hover:border-accent/60">
            {educationData.map((edu) => (
              <div
                key={edu.institution}
                className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="font-medium text-ink">{edu.institution}</span>
                <span className="text-xs text-muted">{edu.detail}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Condensed Roadmap */}
        <div className="editorial-card rounded-surface border border-line bg-surface p-5 space-y-2 hover:border-accent/60">
          <h3 className="font-heading text-lg font-semibold text-ink">
            What I'm learning next
          </h3>
          <p className="max-w-[65ch] text-base text-muted leading-relaxed">
            <strong className="font-medium text-ink">Now:</strong> {roadmapLine.now}.{' '}
            <strong className="font-medium text-ink">Next:</strong> {roadmapLine.next}.{' '}
            <strong className="font-medium text-ink">Goal:</strong> {roadmapLine.goal}.
          </p>
        </div>

        {/* Real GraphQL GitHub Contribution Calendar */}
        {calendar && calendar.weeks.length > 0 && (
          <div className="editorial-card rounded-surface border border-line bg-surface p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-heading text-lg font-semibold text-ink">
                Contribution calendar
              </h3>
              <span className="font-mono text-xs text-muted">
                {calendar.totalContributions} contributions in the last year
              </span>
            </div>

            <div className="overflow-x-auto pb-1">
              <div
                className="inline-grid grid-flow-col gap-1"
                role="img"
                aria-label={`GitHub contribution calendar showing ${calendar.totalContributions} contributions`}
              >
                {calendar.weeks.map((week, wIdx) => (
                  <div key={wIdx} className="grid grid-rows-7 gap-1">
                    {week.map((day) => (
                      <div
                        key={day.date}
                        title={`${day.count} contributions on ${day.date}`}
                        className={`h-2.5 w-2.5 rounded-[2px] ${getLevelClass(day.level)}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-1.5 font-mono text-xs text-muted">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((level) => (
                <span
                  key={level}
                  className={`h-2.5 w-2.5 rounded-[2px] ${getLevelClass(level)}`}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        )}
      </div>
    </SectionShell>
  );
}
