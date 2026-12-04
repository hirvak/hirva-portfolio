import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, Sun, Moon, Copy, ArrowUpRight, Terminal, X, FileDown } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { MOTION_EASE, MOTION_DURATION, prefersReducedMotion } from '../lib/motion';

interface CommandPaletteProps {
  open: boolean;
  darkMode: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
  onCopyEmail: () => void;
  onTriggerHireEasterEgg: () => void;
}

interface PaletteAction {
  id: string;
  label: string;
  hint: string;
  group: string;
  run: () => void;
  icon: React.ReactNode;
}

export default function CommandPalette({
  open,
  darkMode,
  onClose,
  onToggleTheme,
  onCopyEmail,
  onTriggerHireEasterEgg,
}: CommandPaletteProps) {
  const reduced = prefersReducedMotion();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 15);
    }
  }, [open]);

  const jumpTo = (hash: string) => {
    onClose();
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    } else {
      window.location.hash = hash;
    }
  };

  const actions: PaletteAction[] = [
    { id: 'home', label: 'Home', hint: '#home', group: 'Navigate', run: () => jumpTo('#home'), icon: <ArrowRight className="h-3.5 w-3.5" /> },
    { id: 'about', label: 'About', hint: '#about', group: 'Navigate', run: () => jumpTo('#about'), icon: <ArrowRight className="h-3.5 w-3.5" /> },
    { id: 'experience', label: 'Experience', hint: '#experience', group: 'Navigate', run: () => jumpTo('#experience'), icon: <ArrowRight className="h-3.5 w-3.5" /> },
    { id: 'projects', label: 'Projects', hint: '#projects', group: 'Navigate', run: () => jumpTo('#projects'), icon: <ArrowRight className="h-3.5 w-3.5" /> },
    { id: 'open-source', label: 'Open source', hint: '#open-source', group: 'Navigate', run: () => jumpTo('#open-source'), icon: <ArrowRight className="h-3.5 w-3.5" /> },
    { id: 'skills', label: 'Skills', hint: '#skills', group: 'Navigate', run: () => jumpTo('#skills'), icon: <ArrowRight className="h-3.5 w-3.5" /> },
    { id: 'achievements', label: 'Achievements', hint: '#achievements', group: 'Navigate', run: () => jumpTo('#achievements'), icon: <ArrowRight className="h-3.5 w-3.5" /> },
    { id: 'contact', label: 'Contact', hint: '#contact', group: 'Navigate', run: () => jumpTo('#contact'), icon: <ArrowRight className="h-3.5 w-3.5" /> },
    {
      id: 'theme',
      label: 'Toggle theme',
      hint: darkMode ? 'Light' : 'Dark',
      group: 'Actions',
      run: () => {
        onToggleTheme();
        onClose();
      },
      icon: darkMode ? <Sun className="h-3.5 w-3.5 text-accent" /> : <Moon className="h-3.5 w-3.5 text-accent" />,
    },
    {
      id: 'copy-email',
      label: 'Copy email',
      hint: personalInfo.email,
      group: 'Actions',
      run: () => {
        onCopyEmail();
        onClose();
      },
      icon: <Copy className="h-3.5 w-3.5 text-accent" />,
    },
    {
      id: 'download-resume',
      label: 'Download resume',
      hint: 'PDF',
      group: 'Links',
      run: () => {
        const a = document.createElement('a');
        a.href = personalInfo.resumePath;
        a.download = 'Hirva_Kansara_Resume.pdf';
        a.click();
        onClose();
      },
      icon: <FileDown className="h-3.5 w-3.5 text-accent" />,
    },
    {
      id: 'github',
      label: 'Open GitHub',
      hint: '@hirvak',
      group: 'Links',
      run: () => {
        window.open(personalInfo.github, '_blank', 'noopener,noreferrer');
        onClose();
      },
      icon: <ArrowUpRight className="h-3.5 w-3.5" />,
    },
    {
      id: 'linkedin',
      label: 'Open LinkedIn',
      hint: 'Profile',
      group: 'Links',
      run: () => {
        window.open(personalInfo.linkedin, '_blank', 'noopener,noreferrer');
        onClose();
      },
      icon: <ArrowUpRight className="h-3.5 w-3.5" />,
    },
  ];

  const normalized = query.trim().toLowerCase();
  const isHireCommand = normalized === 'sudo hire hirva';

  const filtered = isHireCommand
    ? [
        {
          id: 'sudo-hire',
          label: 'Execute: sudo hire hirva',
          hint: 'Easter egg',
          group: 'Command',
          run: () => {
            onClose();
            onTriggerHireEasterEgg();
          },
          icon: <Terminal className="h-3.5 w-3.5 text-accent" />,
        },
      ]
    : actions.filter(
        (a) =>
          a.label.toLowerCase().includes(normalized) ||
          a.group.toLowerCase().includes(normalized) ||
          a.hint.toLowerCase().includes(normalized)
      );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      if (isHireCommand) {
        onClose();
        onTriggerHireEasterEgg();
      } else if (filtered[selectedIndex]) {
        filtered[selectedIndex].run();
      }
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2, ease: MOTION_EASE }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-ink/40 px-4 pt-20 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: MOTION_DURATION.ui, ease: MOTION_EASE }}
            className="w-full max-w-lg overflow-hidden rounded-surface border border-line bg-surface shadow-xl"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <Search className="h-4 w-4 text-muted shrink-0" aria-hidden="true" />
              <label htmlFor="cmd-palette-input" className="sr-only">
                Type a command or section name
              </label>
              <input
                id="cmd-palette-input"
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Jump to section, toggle theme, copy email, or sudo hire hirva..."
                className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-control p-1 text-muted hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <ul className="max-h-80 overflow-y-auto divide-y divide-line">
              {filtered.length === 0 ? (
                <li className="px-4 py-6 text-center text-xs text-muted font-mono">
                  No matching command. Try "projects", "Toggle theme", or "sudo hire hirva".
                </li>
              ) : (
                filtered.map((item, idx) => {
                  const isSelected = idx === selectedIndex;
                  return (
                    <li key={item.id} className="relative">
                      {isSelected && (
                        <motion.span
                          layoutId={reduced ? undefined : 'palette-active-item'}
                          transition={{ duration: 0.18, ease: MOTION_EASE }}
                          aria-hidden="true"
                          className="absolute inset-0 bg-accent-soft"
                        />
                      )}
                      <button
                        type="button"
                        onClick={item.run}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`relative z-10 flex w-full items-center justify-between px-4 py-2.5 text-left text-sm ${
                          isSelected ? 'text-accent-softInk' : 'text-ink'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          {item.icon}
                          <span className="font-medium">{item.label}</span>
                        </span>
                        <span className="font-mono text-xs text-muted">{item.hint}</span>
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
