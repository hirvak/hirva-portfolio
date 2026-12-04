import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Command } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { MOTION_EASE, MOTION_DURATION, prefersReducedMotion } from '../lib/motion';

interface NavbarProps {
  darkMode: boolean;
  onToggleTheme: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onOpenCommandPalette: () => void;
}

const navLinks = [
  { id: 'home', name: 'Home', href: '#home' },
  { id: 'about', name: 'About', href: '#about' },
  { id: 'experience', name: 'Experience', href: '#experience' },
  { id: 'projects', name: 'Projects', href: '#projects' },
  { id: 'open-source', name: 'Open source', href: '#open-source' },
  { id: 'skills', name: 'Skills', href: '#skills' },
  { id: 'contact', name: 'Contact', href: '#contact' },
];

export default function Navbar({
  darkMode,
  onToggleTheme,
  onOpenCommandPalette,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>('home');
  const reduced = prefersReducedMotion();

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  // Scroll-spy active section observer
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const sectionIds = navLinks.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.05, 0.2, 0.4],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1040px] items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#home"
          className="font-heading text-lg font-semibold text-ink hover:text-accent shrink-0"
        >
          {personalInfo.name}
        </a>

        {/* Desktop navigation (>= 760px) with scroll-spy pill & underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden min-[760px]:flex items-center gap-1 lg:gap-2"
        >
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveId(link.id)}
                className={`group relative rounded-control px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                  isActive ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={reduced ? undefined : 'nav-active-pill'}
                    transition={{ duration: MOTION_DURATION.ui, ease: MOTION_EASE }}
                    className="absolute inset-0 rounded-control bg-accent-soft/80 dark:bg-accent-soft"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{link.name}</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1 left-2.5 right-2.5 h-[1.5px] origin-left scale-x-0 bg-accent transition-transform duration-200 group-hover:scale-x-100"
                />
              </a>
            );
          })}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette (Ctrl+K)"
            className="hidden min-[760px]:inline-flex items-center gap-1.5 rounded-control border border-line bg-surface px-2.5 py-1.5 font-mono text-xs text-muted hover:border-accent hover:text-ink active:scale-[0.97] transition-all duration-150"
          >
            <Command className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>Press Ctrl K</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={darkMode ? 'Switch to light theme' : 'Switch to dark theme'}
            className="relative inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-control border border-line bg-surface text-ink hover:border-accent active:scale-[0.95] transition-colors duration-150"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={darkMode ? 'sun' : 'moon'}
                initial={reduced ? false : { rotate: -70, scale: 0.5, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={reduced ? undefined : { rotate: 70, scale: 0.5, opacity: 0 }}
                transition={{ duration: MOTION_DURATION.ui, ease: MOTION_EASE }}
                className="inline-flex items-center justify-center"
              >
                {darkMode ? (
                  <Sun className="h-4 w-4 text-accent" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4 text-accent" aria-hidden="true" />
                )}
              </motion.span>
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-line bg-surface text-ink min-[760px]:hidden active:scale-[0.95]"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer (< 760px) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={reduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: MOTION_EASE }}
            className="border-t border-line bg-surface px-5 py-4 min-[760px]:hidden"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    setActiveId(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-base font-medium py-1 ${
                    activeId === link.id ? 'text-accent' : 'text-ink hover:text-accent'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCommandPalette();
                }}
                className="mt-1 inline-flex items-center gap-2 self-start rounded-control border border-line bg-bg px-3 py-1.5 font-mono text-xs text-muted hover:text-ink"
              >
                <Command className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Command palette</span>
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* 2px brand gradient scroll progress bar */}
      <div aria-hidden="true" className="h-[2px] w-full bg-transparent overflow-hidden">
        <div
          className="h-full w-full origin-left transition-transform duration-75 ease-out"
          style={{
            transform: `scaleX(${scrollProgress})`,
            backgroundImage: 'var(--grad-brand)',
          }}
        />
      </div>
    </header>
  );
}
