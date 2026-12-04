import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, FileText, Mail, Phone, GitCommit, Clock } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import type { ActivityItem } from '../types/github';
import { formatRelativeTime } from '../utils/time';
import { MOTION_EASE, prefersReducedMotion } from '../lib/motion';

interface FooterProps {
  latestActivity: ActivityItem[];
}

const ROTATING_TAGLINES = [
  'Backend systems, applied ML, and reliable APIs.',
  'Built with React, TypeScript, Tailwind CSS, and live GitHub data.',
  'Focused on FastAPI services, PostgreSQL, and computer vision.',
];

function getAhmedabadTime(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

export default function Footer({ latestActivity }: FooterProps) {
  const reduced = prefersReducedMotion();
  const currentYear = new Date().getFullYear();
  const [, setTimeTick] = useState(0);
  const [ahmedabadTime, setAhmedabadTime] = useState(getAhmedabadTime);
  const [taglineIdx, setTaglineIdx] = useState(0);

  // Tick live relative times and Ahmedabad clock every 30s
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeTick((n) => n + 1);
      setAhmedabadTime(getAhmedabadTime());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  // Rotate tagline every 4 seconds
  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => {
      setTaglineIdx((prev) => (prev + 1) % ROTATING_TAGLINES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [reduced]);

  return (
    <footer className="border-t border-line bg-surface/65 py-12 md:py-16">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8 space-y-10">
        {/* Latest GitHub activity strip (last 5 pushes) */}
        {latestActivity.length > 0 && (
          <div className="editorial-card rounded-surface border border-line bg-surface p-5 space-y-3">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 font-mono text-xs font-medium text-muted">
                <GitCommit className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Latest activity</span>
              </div>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group font-mono text-xs text-accent hover:underline inline-flex items-center gap-1"
              >
                <span>@{personalInfo.githubUsername}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
            <ul className="divide-y divide-line">
              {latestActivity.slice(0, 5).map((item, idx) => (
                <motion.li
                  key={`${item.repo}-${item.sha}-${idx}`}
                  initial={reduced ? false : { opacity: 0, y: -8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.05,
                    ease: MOTION_EASE,
                  }}
                  className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    {idx === 0 && (
                      <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                        {!reduced && (
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                        )}
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                      </span>
                    )}
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs font-semibold text-ink hover:text-accent shrink-0"
                    >
                      {item.repo}
                    </a>
                    <span className="truncate text-xs text-muted">
                      {item.message}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-muted shrink-0">
                    {formatRelativeTime(item.date)}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        )}

        {/* Minimal Footer Details */}
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="space-y-2 max-w-[44ch]">
            <p className="font-heading text-lg font-semibold text-ink">
              {personalInfo.name}
            </p>
            <div className="min-h-[1.5em]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={taglineIdx}
                  initial={reduced ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.3, ease: MOTION_EASE }}
                  className="text-xs text-muted"
                >
                  {ROTATING_TAGLINES[taglineIdx]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex flex-col gap-2 text-xs">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 text-ink hover:text-accent"
            >
              <Mail className="h-3.5 w-3.5 text-accent shrink-0" aria-hidden="true" />
              <span>{personalInfo.email}</span>
            </a>
            <a
              href={personalInfo.phoneHref}
              className="inline-flex items-center gap-2 text-ink hover:text-accent"
            >
              <Phone className="h-3.5 w-3.5 text-accent shrink-0" aria-hidden="true" />
              <span>{personalInfo.phone}</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-ink hover:text-accent"
            >
              <span>GitHub</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-ink hover:text-accent"
            >
              <span>LinkedIn</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={personalInfo.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-accent hover:underline"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 font-mono text-xs text-muted">
          <span>
            © {currentYear} {personalInfo.name}.
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>Local time in Ahmedabad: {ahmedabadTime}</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
