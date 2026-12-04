import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, FileText, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import type { ActivityItem } from '../types/github';
import { formatRelativeTime } from '../utils/time';
import MagneticButton from './MagneticButton';
import { MOTION_EASE, MOTION_STAGGER, prefersReducedMotion } from '../lib/motion';

interface HeroProps {
  latestPush: ActivityItem | null;
  loading: boolean;
}

const FASTAPI_LINES = [
  'from fastapi import FastAPI',
  'app = FastAPI(title="hirva-api")',
  '@app.get("/v1/status")',
  'async def status():',
  '    return {"service": "online", "owner": "hirvak"}',
];

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

export default function Hero({ latestPush, loading }: HeroProps) {
  const reduced = prefersReducedMotion();

  const [nameDisplay, setNameDisplay] = useState(personalInfo.name);
  const scrambleTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [typedRole, setTypedRole] = useState(reduced ? personalInfo.role : '');
  const [roleCaretVisible, setRoleCaretVisible] = useState(!reduced);

  const [visibleLines, setVisibleLines] = useState(reduced ? FASTAPI_LINES.length : 0);
  const [showCurlCmd, setShowCurlCmd] = useState(reduced);
  const [showCurlJson, setShowCurlJson] = useState(reduced);

  useEffect(() => {
    if (reduced) {
      setTypedRole(personalInfo.role);
      setRoleCaretVisible(false);
      setVisibleLines(FASTAPI_LINES.length);
      setShowCurlCmd(true);
      setShowCurlJson(true);
      return;
    }

    let roleIdx = 0;
    let roleInterval: ReturnType<typeof setInterval>;
    let caretTimeout: ReturnType<typeof setTimeout>;
    const roleStart = setTimeout(() => {
      roleInterval = setInterval(() => {
        roleIdx += 2;
        if (roleIdx >= personalInfo.role.length) {
          setTypedRole(personalInfo.role);
          clearInterval(roleInterval);
          caretTimeout = setTimeout(() => setRoleCaretVisible(false), 650);
        } else {
          setTypedRole(personalInfo.role.slice(0, roleIdx));
        }
      }, 28);
    }, 180);

    // 2. Terminal line-by-line sequence (starts after ~220ms, finishes ~1.3s)
    const lineTimers: ReturnType<typeof setTimeout>[] = [];
    FASTAPI_LINES.forEach((_, idx) => {
      lineTimers.push(
        setTimeout(() => {
          setVisibleLines(idx + 1);
        }, 240 + idx * 140)
      );
    });
    lineTimers.push(setTimeout(() => setShowCurlCmd(true), 980));
    lineTimers.push(setTimeout(() => setShowCurlJson(true), 1220));

    return () => {
      clearTimeout(roleStart);
      clearInterval(roleInterval);
      clearTimeout(caretTimeout);
      lineTimers.forEach(clearTimeout);
    };
  }, [reduced]);

  useEffect(() => {
    return () => {
      if (scrambleTimerRef.current) clearInterval(scrambleTimerRef.current);
    };
  }, []);

  const handleNameHover = () => {
    if (reduced) return;
    if (scrambleTimerRef.current) clearInterval(scrambleTimerRef.current);

    let iteration = 0;
    const original = personalInfo.name;
    scrambleTimerRef.current = setInterval(() => {
      setNameDisplay(
        original
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return original[idx];
            return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
          })
          .join('')
      );
      iteration += 0.6;
      if (iteration >= original.length) {
        if (scrambleTimerRef.current) clearInterval(scrambleTimerRef.current);
        setNameDisplay(original);
      }
    }, 28);
  };

  const curlPayload = latestPush
    ? {
        status: 'online',
        latest_repo: latestPush.repo,
        commit: latestPush.message,
        pushed: formatRelativeTime(latestPush.date),
      }
    : {
        status: 'online',
        latest_repo: 'github.com/hirvak',
        commit: 'Synced from GitHub',
        pushed: 'recently',
      };

  const nameLetters = nameDisplay.split('');

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-bg py-10 md:py-16 lg:py-20"
    >
      {/* Atmosphere: dot-grid + --grad-glow (brown-700, brown-300, rose-tan #d8a48a) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-dot-grid opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[10%] h-[420px] w-[420px] rounded-full blur-3xl animate-glow-a opacity-25 dark:opacity-35"
        style={{
          background:
            'radial-gradient(circle, var(--brown-700) 0%, var(--brown-300) 48%, transparent 74%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-[6%] h-[390px] w-[390px] rounded-full blur-3xl animate-glow-b opacity-25 dark:opacity-35"
        style={{
          background:
            'radial-gradient(circle, var(--brown-300) 0%, #d8a48a 52%, transparent 75%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 left-[38%] h-[320px] w-[320px] rounded-full blur-3xl animate-glow-a opacity-20 dark:opacity-30"
        style={{
          background:
            'radial-gradient(circle, #d8a48a 0%, var(--brown-700) 55%, transparent 75%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1040px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left column */}
          <div className="lg:col-span-7 space-y-5">
            {/* Step 1 (0ms): Badge & Live GitHub Status Pill */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0, ease: MOTION_EASE }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="inline-flex items-center rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">
                {personalInfo.badge}
              </span>

              {loading && !latestPush ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-muted">
                  <span className="h-2 w-2 rounded-full bg-emerald-600/60 dark:bg-emerald-400/60" />
                  <span className="h-3 w-36 rounded bg-line/70 skeleton-shimmer" />
                </span>
              ) : latestPush ? (
                <a
                  href={latestPush.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-muted hover:border-accent hover:text-ink"
                >
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    {!reduced && (
                      <motion.span
                        animate={{ scale: [1, 2.2], opacity: [0.85, 0] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                        className="absolute inset-0 rounded-full bg-emerald-600 dark:bg-emerald-400"
                      />
                    )}
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                  </span>
                  <span>
                    Last pushed to <strong className="font-semibold text-ink">{latestPush.repo}</strong>{' '}
                    {formatRelativeTime(latestPush.date)}
                  </span>
                </a>
              ) : null}
            </motion.div>

            {/* Step 2 (70ms): Split-text masked H1 with whole-word ink->brown gradient + hover scramble */}
            <div className="space-y-2.5">
              <h1
                onMouseEnter={handleNameHover}
                aria-label={personalInfo.name}
                className="font-heading text-display font-semibold cursor-default select-none"
              >
                {reduced ? (
                  <span className="text-grad-name">{personalInfo.name}</span>
                ) : (
                  <span aria-hidden="true" className="inline-flex flex-wrap">
                    {nameLetters.map((char, idx) => (
                      <span
                        key={idx}
                        className="inline-block overflow-hidden align-bottom"
                      >
                        <motion.span
                          initial={{ y: '100%', opacity: 0 }}
                          animate={{ y: '0%', opacity: 1 }}
                          transition={{
                            duration: 0.45,
                            delay: MOTION_STAGGER + idx * 0.024,
                            ease: MOTION_EASE,
                          }}
                          className="inline-block text-grad-name"
                        >
                          {char === ' ' ? '\u00A0' : char}
                        </motion.span>
                      </span>
                    ))}
                  </span>
                )}
              </h1>

              {/* Step 3 (140ms): Typed role line */}
              <motion.p
                initial={reduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.35, delay: MOTION_STAGGER * 2, ease: MOTION_EASE }}
                className="min-h-[1.6em] text-lg font-medium text-accent"
              >
                <span>{typedRole}</span>
                {roleCaretVisible && (
                  <span
                    aria-hidden="true"
                    className="ml-0.5 inline-block h-4 w-[2px] bg-accent align-middle animate-pulse"
                  />
                )}
              </motion.p>
            </div>

            {/* Step 4 (210ms): Tagline */}
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: MOTION_STAGGER * 3, ease: MOTION_EASE }}
              className="max-w-[60ch] text-base text-muted leading-relaxed"
            >
              I build backend systems that stay{' '}
              <span className="font-semibold text-ink">fast</span> under load,{' '}
              <span className="font-semibold text-ink">secure</span> under access control, and{' '}
              <span className="font-semibold text-ink">reliable</span> in production.
            </motion.p>

            {/* Step 5 (280ms): Brand gradient primary CTA + interactive buttons */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: MOTION_STAGGER * 4, ease: MOTION_EASE }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <MagneticButton
                href="#projects"
                className="btn-brand-grad gap-2 rounded-control px-5 py-2.5 text-sm font-semibold"
              >
                <span>View projects</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </MagneticButton>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-control border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink hover:border-brown-500 active:scale-[0.97] transition-all duration-150"
              >
                <span>GitHub</span>
                <ArrowUpRight
                  className="h-4 w-4 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-control border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink hover:border-brown-500 active:scale-[0.97] transition-all duration-150"
              >
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="h-4 w-4 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={personalInfo.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-control border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink hover:border-brown-500 active:scale-[0.97] transition-all duration-150"
              >
                <FileText className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Resume</span>
              </a>
            </motion.div>
          </div>

          {/* Step 6 (350ms): Terminal card */}
          <motion.div
            initial={reduced ? false : { opacity: 0, x: 24, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: MOTION_STAGGER * 5, ease: MOTION_EASE }}
            className="lg:col-span-5 min-w-0"
          >
            <div className="editorial-card overflow-hidden rounded-surface border border-line bg-surface">
              <div className="flex items-center justify-between border-b border-line bg-surface-2/80 px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-brown-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-brown-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-brown-700" />
                </div>
                <div className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                  <Terminal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>main.py</span>
                </div>
                <span className="font-mono text-xs text-muted">uvicorn</span>
              </div>

              <div className="p-4 sm:p-5 font-mono text-xs leading-relaxed overflow-x-auto min-h-[268px]">
                <div className="space-y-1">
                  {FASTAPI_LINES.slice(0, visibleLines).map((line, i) => (
                    <motion.div
                      key={i}
                      initial={reduced ? false : { opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, ease: MOTION_EASE }}
                      className="text-ink whitespace-pre-wrap break-words"
                    >
                      {line}
                    </motion.div>
                  ))}
                </div>

                {showCurlCmd && (
                  <motion.div
                    initial={reduced ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, ease: MOTION_EASE }}
                    className="mt-4 border-t border-line pt-3 text-muted"
                  >
                    <span className="text-accent font-semibold">$</span> curl -s /api/github/latest
                  </motion.div>
                )}

                {showCurlJson && (
                  <motion.div
                    initial={reduced ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: MOTION_EASE }}
                    className="mt-2 space-y-2"
                  >
                    <pre className="text-ink bg-surface-2/60 rounded-control border border-line p-3 overflow-x-auto whitespace-pre-wrap break-words">
                      {JSON.stringify(curlPayload, null, 2)}
                    </pre>
                    <div className="flex items-center gap-1 text-muted">
                      <span className="text-accent font-semibold">$</span>
                      <span
                        aria-hidden="true"
                        className="inline-block h-3.5 w-1.5 bg-accent animate-pulse"
                      />
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
