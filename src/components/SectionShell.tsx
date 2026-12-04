import React from 'react';
import { motion } from 'framer-motion';
import {
  MOTION_EASE,
  MOTION_DURATION,
  MOTION_VIEWPORT,
  prefersReducedMotion,
} from '../lib/motion';

interface SectionShellProps {
  id: string;
  title: string;
  subtitle?: string;
  meta?: React.ReactNode;
  icon?: React.ReactNode;
  band?: 'plain' | 'soft';
  children: React.ReactNode;
}

export default function SectionShell({
  id,
  title,
  subtitle,
  meta,
  icon,
  band = 'plain',
  children,
}: SectionShellProps) {
  const reduced = prefersReducedMotion();

  return (
    <section
      id={id}
      className={`relative py-16 md:py-24 scroll-mt-16 ${
        band === 'soft' ? 'bg-grad-soft' : 'bg-bg'
      }`}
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

      <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 min-[760px]:grid-cols-12 min-[760px]:gap-10">
          {/* Sticky section header on desktop with short brand gradient accent bar */}
          <div className="min-[760px]:col-span-4">
            <div className="min-[760px]:sticky min-[760px]:top-24 space-y-3">
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="h-[3px] w-7 rounded-full"
                  style={{ backgroundImage: 'var(--grad-brand)' }}
                />
                {icon && <span className="text-accent">{icon}</span>}
              </div>
              <h2 className="font-heading text-2xl font-semibold text-ink">
                {title}
              </h2>
              {subtitle && (
                <p className="max-w-[32ch] text-base text-muted leading-relaxed">
                  {subtitle}
                </p>
              )}
              {meta && <div className="pt-1">{meta}</div>}
            </div>
          </div>

          {/* Right column content */}
          <div className="min-[760px]:col-span-8 min-w-0">
            {reduced ? (
              children
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{ duration: MOTION_DURATION.reveal, ease: MOTION_EASE }}
              >
                {children}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
