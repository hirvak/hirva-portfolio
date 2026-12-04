import React, { useEffect, useState, useCallback } from 'react';
import { flushSync } from 'react-dom';
import { MotionConfig, motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import CursorGlow from './components/CursorGlow';
import BackToTop from './components/BackToTop';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import OpenSource from './components/OpenSource';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import NotFoundTerminal from './components/NotFoundTerminal';
import { useGitHubData } from './hooks/useGitHubData';
import { personalInfo } from './data/portfolioData';
import { MOTION_EASE, prefersReducedMotion } from './lib/motion';

const KONAMI_SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

function getInitialDarkMode(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
  } catch {
    // ignore storage failures
  }
  return Boolean(
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(getInitialDarkMode);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [highlightedSkill, setHighlightedSkill] = useState<string | null>(null);

  const { data: githubData, loading: githubLoading, isFallback } = useGitHubData();

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const applyThemeClass = useCallback((nextDark: boolean) => {
    const root = document.documentElement;
    root.classList.toggle('dark', nextDark);
    root.classList.toggle('light', !nextDark);
    try {
      localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    } catch {
      // ignore storage failures
    }
  }, []);

  useEffect(() => {
    applyThemeClass(darkMode);
  }, [darkMode, applyThemeClass]);

  // Theme toggle with View Transitions API circular clip-path reveal from click point
  const toggleTheme = useCallback(
    (e?: React.MouseEvent<HTMLButtonElement>) => {
      const nextDark = !darkMode;
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      };

      if (
        !doc.startViewTransition ||
        prefersReducedMotion() ||
        !e ||
        typeof e.clientX !== 'number'
      ) {
        setDarkMode(nextDark);
        return;
      }

      const x = e.clientX || window.innerWidth - 40;
      const y = e.clientY || 32;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = doc.startViewTransition(() => {
        flushSync(() => {
          setDarkMode(nextDark);
          applyThemeClass(nextDark);
        });
      });

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 420,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      });
    },
    [darkMode, applyThemeClass]
  );

  // Lazy-loaded canvas-confetti easter egg
  const triggerHireEasterEgg = useCallback(async () => {
    showToast('Hire request accepted.');
    if (prefersReducedMotion()) return;
    try {
      const confetti = (await import('canvas-confetti')).default;
      confetti({
        particleCount: 75,
        spread: 68,
        origin: { y: 0.65 },
        colors: ['#3b1d0e', '#6b3410', '#b9783c', '#d9a971', '#f6ede3'],
      });
    } catch {
      // ignore if confetti fails to load
    }
  }, [showToast]);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      showToast('Copied');
    } catch {
      showToast(personalInfo.email);
    }
  }, [showToast]);

  const handleSelectSkill = useCallback(
    (skill: string) => {
      setHighlightedSkill((prev) =>
        prev?.toLowerCase() === skill.toLowerCase() ? null : skill
      );
      const projectsEl = document.getElementById('projects');
      if (projectsEl) {
        projectsEl.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        });
      }
    },
    []
  );

  // Global keyboard shortcuts: Ctrl/Cmd + K and Konami Code
  useEffect(() => {
    let konamiIdx = 0;

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
        return;
      }

      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }

      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === KONAMI_SEQUENCE[konamiIdx]) {
        konamiIdx += 1;
        if (konamiIdx === KONAMI_SEQUENCE.length) {
          konamiIdx = 0;
          triggerHireEasterEgg();
        }
      } else {
        konamiIdx = key === KONAMI_SEQUENCE[0] ? 1 : 0;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerHireEasterEgg]);

  // Custom terminal 404 route check
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  if (pathname !== '/' && pathname !== '/index.html') {
    return (
      <MotionConfig reducedMotion="user">
        <NotFoundTerminal pathname={pathname} />
      </MotionConfig>
    );
  }

  const latestPush = githubData.latestActivity[0] || null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-bg text-ink">
        <CursorGlow />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-control focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-accent-ink"
        >
          Skip to main content
        </a>

        <Navbar
          darkMode={darkMode}
          onToggleTheme={toggleTheme}
          onOpenCommandPalette={() => setPaletteOpen(true)}
        />

        <main id="main-content" className="relative z-10">
          <Hero latestPush={latestPush} loading={githubLoading} />
          <Stats />
          <About calendar={githubData.calendar} />
          <Experience />
          <Projects
            repos={githubData.repos}
            loading={githubLoading}
            isFallback={isFallback}
            fetchedAt={githubData.fetchedAt}
            highlightedSkill={highlightedSkill}
            onClearHighlightedSkill={() => setHighlightedSkill(null)}
          />
          <OpenSource
            pullRequests={githubData.pullRequests}
            loading={githubLoading}
          />
          <Skills
            highlightedSkill={highlightedSkill}
            onSelectSkill={handleSelectSkill}
          />
          <Achievements />
          <Contact repos={githubData.repos} onShowToast={showToast} />
        </main>

        <Footer latestActivity={githubData.latestActivity} />

        <BackToTop />

        <CommandPalette
          open={paletteOpen}
          darkMode={darkMode}
          onClose={() => setPaletteOpen(false)}
          onToggleTheme={() => toggleTheme()}
          onCopyEmail={handleCopyEmail}
          onTriggerHireEasterEgg={triggerHireEasterEgg}
        />

        {/* Toast Notification sliding up from bottom */}
        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={prefersReducedMotion() ? false : { opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion() ? undefined : { opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.25, ease: MOTION_EASE }}
              className="fixed bottom-6 right-6 z-50 rounded-control border border-line bg-surface px-4 py-2.5 font-mono text-xs text-ink shadow-lg"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
