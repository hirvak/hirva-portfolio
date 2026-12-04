import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Copy, Check, Phone, ArrowUpRight, FileText, Terminal } from 'lucide-react';
import SectionShell from './SectionShell';
import MagneticButton from './MagneticButton';
import {
  personalInfo,
  skillsGroups,
  experiencesData,
  educationData,
} from '../data/portfolioData';
import type { RepoItem } from '../types/github';
import { MOTION_EASE, prefersReducedMotion } from '../lib/motion';

interface ContactProps {
  repos: RepoItem[];
  onShowToast: (message: string) => void;
}

const DEV_JOKES = [
  'Why do programmers prefer dark mode? Because light attracts bugs.',
  'There are 10 types of people in the world: those who understand binary, and those who do not.',
  'A SQL query walks into a bar, walks up to two tables and asks: "Can I join you?"',
  'Works on my machine — shipping the container next.',
  '99 little bugs in the code, 99 little bugs. Take one down, patch it around, 127 little bugs in the code.',
];

export default function Contact({ repos, onShowToast }: ContactProps) {
  const reduced = prefersReducedMotion();
  const [copied, setCopied] = useState(false);
  const [commandInput, setCommandInput] = useState('GET /projects');
  const [apiLoading, setApiLoading] = useState(false);
  const [outputLines, setOutputLines] = useState<string[]>([]);
  const playgroundRef = useRef<HTMLDivElement | null>(null);
  const hasAutoRunRef = useRef(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      onShowToast('Copied');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onShowToast(personalInfo.email);
    }
  };

  const buildPayload = useCallback(
    (raw: string): string => {
      const trimmed = raw.trim();
      const normalized = trimmed.toLowerCase();

      if (!trimmed || normalized === 'help') {
        return JSON.stringify(
          {
            status: 200,
            endpoints: [
              'GET /projects',
              'GET /skills',
              'GET /experience',
              'GET /about',
              'GET /fun',
              'help',
            ],
          },
          null,
          2
        );
      }

      if (normalized === 'get /about') {
        return JSON.stringify(
          {
            status: 200,
            data: {
              name: personalInfo.name,
              role: personalInfo.role,
              badge: personalInfo.badge,
              education: educationData,
            },
          },
          null,
          2
        );
      }

      if (normalized === 'get /experience') {
        return JSON.stringify({ status: 200, data: experiencesData }, null, 2);
      }

      if (normalized === 'get /skills') {
        return JSON.stringify({ status: 200, data: skillsGroups }, null, 2);
      }

      if (normalized === 'get /projects') {
        const summary = repos.slice(0, 6).map((r) => ({
          name: r.name,
          description: r.description,
          languages: r.languages,
          last_commit: r.latestCommit?.message || null,
        }));
        return JSON.stringify(
          { status: 200, count: summary.length, data: summary },
          null,
          2
        );
      }

      if (normalized === 'get /fun') {
        const joke = DEV_JOKES[Math.floor(Math.random() * DEV_JOKES.length)];
        return JSON.stringify({ status: 200, joke }, null, 2);
      }

      return JSON.stringify(
        {
          status: 400,
          error: `Unknown command "${trimmed}". Type "help" for available endpoints.`,
        },
        null,
        2
      );
    },
    [repos]
  );

  const runApiCommand = useCallback(
    (raw: string, withTyping = false) => {
      const resultText = buildPayload(raw);
      const lines = resultText.split('\n');

      if (reduced) {
        setCommandInput(raw);
        setApiLoading(false);
        setOutputLines(lines);
        return;
      }

      if (withTyping) {
        setCommandInput('');
        let charIdx = 0;
        const typeTimer = setInterval(() => {
          charIdx += 1;
          setCommandInput(raw.slice(0, charIdx));
          if (charIdx >= raw.length) {
            clearInterval(typeTimer);
            setApiLoading(true);
            setOutputLines([]);
            setTimeout(() => {
              setApiLoading(false);
              setOutputLines(lines);
            }, 320);
          }
        }, 35);
      } else {
        setApiLoading(true);
        setOutputLines([]);
        setTimeout(() => {
          setApiLoading(false);
          setOutputLines(lines);
        }, 220);
      }
    },
    [buildPayload, reduced]
  );

  // Auto-run GET /projects on first view
  useEffect(() => {
    const node = playgroundRef.current;
    if (!node || hasAutoRunRef.current) return;

    if (typeof IntersectionObserver === 'undefined') {
      hasAutoRunRef.current = true;
      runApiCommand('GET /projects', false);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAutoRunRef.current) return;
        hasAutoRunRef.current = true;
        observer.disconnect();
        runApiCommand('GET /projects', true);
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [runApiCommand]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runApiCommand(commandInput, false);
  };

  return (
    <SectionShell
      id="contact"
      title="Contact"
      subtitle="Reach out for backend engineering roles, internships, or open-source work."
      icon={<Mail className="h-4 w-4" aria-hidden="true" />}
    >
      <div className="space-y-8">
        {/* Direct contact card */}
        <div className="editorial-card rounded-surface border border-line bg-surface p-6 space-y-5 hover:border-accent/60">
          <div className="space-y-2">
            <h3 className="font-heading text-lg font-semibold text-ink">
              Direct links
            </h3>
            <p className="max-w-[65ch] text-base text-muted">
              Fastest way to reach me is email. I am also active on GitHub and LinkedIn.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton
              href={`mailto:${personalInfo.email}`}
              className="btn-brand-grad gap-2 rounded-control px-4 py-2.5 text-sm font-semibold"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{personalInfo.email}</span>
            </MagneticButton>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-2 rounded-control border border-line bg-bg px-3.5 py-2.5 text-sm font-medium text-ink hover:border-accent active:scale-[0.97] transition-all duration-150"
            >
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="check"
                    initial={reduced ? false : { scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={reduced ? undefined : { scale: 0.6, opacity: 0 }}
                    transition={{ duration: 0.18, ease: MOTION_EASE }}
                    className="inline-flex items-center gap-1.5 text-emerald-500"
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span className="text-ink">Copied</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={reduced ? false : { scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={reduced ? undefined : { scale: 0.85, opacity: 0 }}
                    transition={{ duration: 0.18, ease: MOTION_EASE }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <Copy className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>Copy email</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <a
              href={personalInfo.phoneHref}
              className="inline-flex items-center gap-2 rounded-control border border-line bg-bg px-3.5 py-2.5 text-sm font-medium text-ink hover:border-accent active:scale-[0.97] transition-all duration-150"
            >
              <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>{personalInfo.phone}</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4 border-t border-line pt-4 text-xs font-medium">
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
              <span>Resume PDF</span>
            </a>
          </div>
        </div>

        {/* "Try the API" mini playground */}
        <div
          ref={playgroundRef}
          className="editorial-card rounded-surface border border-line bg-surface p-6 space-y-4 hover:border-accent/60"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-accent" aria-hidden="true" />
              <h3 className="font-heading text-lg font-semibold text-ink">
                Try the API
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5 font-mono text-xs">
              {['GET /projects', 'GET /skills', 'GET /experience', 'GET /fun', 'help'].map(
                (preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setCommandInput(preset);
                      runApiCommand(preset, false);
                    }}
                    className="rounded-control border border-line bg-bg px-2 py-1 text-muted hover:border-accent hover:text-ink active:scale-[0.97] transition-all duration-150"
                  >
                    {preset}
                  </button>
                )
              )}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2">
            <label htmlFor="api-playground-input" className="sr-only">
              API endpoint command
            </label>
            <input
              id="api-playground-input"
              type="text"
              value={commandInput}
              onChange={(e) => setCommandInput(e.target.value)}
              placeholder="GET /skills"
              className="min-w-0 flex-1 rounded-control border border-line bg-bg px-3 py-2 font-mono text-xs text-ink placeholder:text-muted focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              className="btn-brand-grad rounded-control px-4 py-2 font-mono text-xs font-semibold active:scale-[0.97] shrink-0"
            >
              Run
            </button>
          </form>

          {apiLoading ? (
            <div
              aria-busy="true"
              className="h-36 rounded-control border border-line bg-bg p-4 skeleton-shimmer"
            />
          ) : (
            <pre className="max-h-64 overflow-auto rounded-control border border-line bg-bg p-4 font-mono text-xs text-ink whitespace-pre-wrap break-words">
              {outputLines.map((line, i) => (
                <motion.div
                  key={`${i}-${line.slice(0, 12)}`}
                  initial={reduced ? false : { opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.14,
                    delay: Math.min(i * 0.015, 0.35),
                    ease: MOTION_EASE,
                  }}
                >
                  {line}
                </motion.div>
              ))}
            </pre>
          )}
        </div>
      </div>
    </SectionShell>
  );
}
