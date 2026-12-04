import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  RefreshCw,
  GitCommit,
  Layers,
  Cpu,
  Database,
  Camera,
  ClipboardList,
  MessageSquareText,
} from 'lucide-react';
import CommitSparkline from './CommitSparkline';
import { projectsConfig, type ProjectIconKey } from '../data/projects.config';
import { personalInfo } from '../data/portfolioData';
import type { RepoItem } from '../types/github';
import { formatRelativeTime } from '../utils/time';
import {
  MOTION_EASE,
  MOTION_DURATION,
  MOTION_STAGGER,
  MOTION_VIEWPORT,
  prefersReducedMotion,
} from '../lib/motion';

interface ProjectsProps {
  repos: RepoItem[];
  loading: boolean;
  isFallback: boolean;
  fetchedAt: string;
  highlightedSkill: string | null;
  onClearHighlightedSkill: () => void;
}

interface ResolvedProject {
  repo: RepoItem;
  title: string;
  blurb: string;
  category: string;
  icon: ProjectIconKey;
  keyHighlight: string;
  liveUrl: string | null;
}

const LANGUAGE_COLORS: Record<string, string> = {
  Python: '#3572A5',
  TypeScript: '#3178c6',
  JavaScript: '#d4b830',
  'Jupyter Notebook': '#9a5a2a',
  HTML: '#a84a28',
  CSS: '#563d7c',
  Dockerfile: '#384d54',
  Mako: '#7e8691',
};

function renderProjectIcon(icon: ProjectIconKey) {
  const cls = 'h-5 w-5 text-white';
  switch (icon) {
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'camera':
      return <Camera className={cls} aria-hidden="true" />;
    case 'clipboard':
      return <ClipboardList className={cls} aria-hidden="true" />;
    case 'message':
      return <MessageSquareText className={cls} aria-hidden="true" />;
    default:
      return <Layers className={cls} aria-hidden="true" />;
  }
}

export default function Projects({
  repos,
  loading,
  isFallback,
  fetchedAt,
  highlightedSkill,
  onClearHighlightedSkill,
}: ProjectsProps) {
  const reduced = prefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const carouselRef = useRef<HTMLDivElement | null>(null);
  const isMouseDownRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const configMap = new Map(projectsConfig.map((c, idx) => [c.repo, { ...c, order: idx }]));

  const resolved: ResolvedProject[] = repos
    .filter((repo) => !configMap.get(repo.name)?.hidden)
    .map((repo) => {
      const cfg = configMap.get(repo.name);
      return {
        repo,
        title: cfg?.title || repo.name,
        blurb:
          cfg?.blurb ||
          repo.description ||
          `GitHub repository built with ${repo.languages[0] || 'modern tooling'}.`,
        category: cfg?.category || repo.languages[0] || 'Repository',
        icon: cfg?.icon || 'layers',
        keyHighlight:
          cfg?.keyHighlight ||
          (repo.latestCommit
            ? `Latest update: ${repo.latestCommit.message}`
            : `Built with ${repo.languages.slice(0, 3).join(', ') || 'GitHub source'}.`),
        liveUrl: cfg?.liveUrl || repo.homepage || null,
      };
    })
    .sort((a, b) => {
      const cfgA = configMap.get(a.repo.name);
      const cfgB = configMap.get(b.repo.name);
      if (cfgA && cfgB) return cfgA.order - cfgB.order;
      if (cfgA) return -1;
      if (cfgB) return 1;
      return new Date(b.repo.pushedAt).getTime() - new Date(a.repo.pushedAt).getTime();
    });

  const pauseTemporarily = useCallback(() => {
    setIsPaused(true);
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => setIsPaused(false), 4500);
  }, []);

  const scrollToProject = useCallback(
    (index: number) => {
      const container = carouselRef.current;
      if (!container || resolved.length === 0) return;
      const clamped = Math.max(0, Math.min(resolved.length - 1, index));
      const firstCard = container.querySelector<HTMLElement>('[data-project-card="true"]');
      const stepWidth = firstCard ? firstCard.offsetWidth + 24 : container.scrollWidth / resolved.length;
      container.scrollTo({
        left: clamped * stepWidth,
        behavior: reduced ? 'auto' : 'smooth',
      });
      setActiveIndex(clamped);
    },
    [reduced, resolved.length]
  );

  const handlePrev = () => {
    if (resolved.length === 0) return;
    pauseTemporarily();
    scrollToProject((activeIndex - 1 + resolved.length) % resolved.length);
  };

  const handleNext = useCallback(() => {
    if (resolved.length === 0) return;
    scrollToProject((activeIndex + 1) % resolved.length);
  }, [activeIndex, resolved.length, scrollToProject]);

  const handleManualNext = () => {
    pauseTemporarily();
    handleNext();
  };

  const handleScroll = () => {
    const container = carouselRef.current;
    if (!container || resolved.length === 0) return;
    const firstCard = container.querySelector<HTMLElement>('[data-project-card="true"]');
    const stepWidth = firstCard ? firstCard.offsetWidth + 24 : container.scrollWidth / resolved.length;
    const idx = Math.round(container.scrollLeft / Math.max(1, stepWidth));
    setActiveIndex(Math.min(resolved.length - 1, Math.max(0, idx)));
  };

  // Optional autoplay (disabled on reduced motion or hover/interaction)
  useEffect(() => {
    if (reduced || isPaused || resolved.length <= 1) return;
    const interval = setInterval(() => {
      handleNext();
    }, 4500);
    return () => clearInterval(interval);
  }, [handleNext, isPaused, reduced, resolved.length]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  // Mouse drag handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('a')) return;
    const container = carouselRef.current;
    if (!container) return;
    pauseTemporarily();
    isMouseDownRef.current = true;
    startXRef.current = e.pageX - container.offsetLeft;
    scrollLeftRef.current = container.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isMouseDownRef.current || !carouselRef.current) return;
    e.preventDefault();
    const x = e.pageX - carouselRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.25;
    carouselRef.current.scrollLeft = scrollLeftRef.current - walk;
  };

  const handleMouseUp = () => {
    isMouseDownRef.current = false;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleManualNext();
    }
  };

  const handleCardSpotlight = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const matchesSkill = (item: ResolvedProject) => {
    if (!highlightedSkill) return false;
    const needle = highlightedSkill.toLowerCase();
    const haystack = [
      item.title,
      item.blurb,
      item.category,
      item.keyHighlight,
      ...item.repo.languages,
      ...item.repo.topics,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(needle);
  };

  return (
    <section
      id="projects"
      className="relative bg-bg py-16 md:py-24 scroll-mt-16"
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
        {/* Section Header matching original "Featured Projects" design */}
        <div className="flex flex-col gap-4 min-[760px]:flex-row min-[760px]:items-end min-[760px]:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="h-[3px] w-7 rounded-full"
                style={{ backgroundImage: 'var(--grad-brand)' }}
              />
            </div>
            <h2 className="font-heading text-2xl font-semibold text-ink">
              Featured Projects
            </h2>
            <p className="max-w-[58ch] text-base text-muted">
              Things I've built while learning backend engineering, AI/ML and computer vision.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-0.5">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                <RefreshCw
                  className={`h-3.5 w-3.5 text-accent ${loading ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>
                  {isFallback ? 'Synced from GitHub' : 'Updated live from GitHub'} ·{' '}
                  {formatRelativeTime(fetchedAt)}
                </span>
              </span>

              {highlightedSkill && (
                <button
                  type="button"
                  onClick={onClearHighlightedSkill}
                  className="inline-flex items-center gap-1.5 rounded-control bg-accent-soft px-2.5 py-0.5 font-mono text-xs text-accent hover:opacity-90"
                >
                  <span>Skill filter: {highlightedSkill}</span>
                  <span aria-hidden="true">×</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous project"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink hover:border-brown-500 active:scale-[0.95] transition-all duration-150"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleManualNext}
                aria-label="Next project"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink hover:border-brown-500 active:scale-[0.95] transition-all duration-150"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-xs font-medium text-ink hover:text-accent"
            >
              <span>@{personalInfo.githubUsername} on GitHub</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Horizontal Carousel */}
        {loading && repos.length === 0 ? (
          <div className="flex gap-6 overflow-hidden" aria-busy="true" aria-label="Loading projects">
            <div className="h-[430px] w-[84vw] sm:w-[430px] lg:w-[465px] shrink-0 rounded-surface border border-line bg-surface skeleton-shimmer" />
            <div className="h-[430px] w-[84vw] sm:w-[430px] lg:w-[465px] shrink-0 rounded-surface border border-line bg-surface skeleton-shimmer" />
          </div>
        ) : (
          <div className="space-y-4">
            <div
              ref={carouselRef}
              onScroll={handleScroll}
              onKeyDown={handleKeyDown}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={() => {
                handleMouseUp();
                setIsPaused(false);
              }}
              onMouseEnter={() => setIsPaused(true)}
              onTouchStart={() => setIsPaused(true)}
              onTouchEnd={() => pauseTemporarily()}
              tabIndex={0}
              aria-label="Featured Projects Carousel"
              className="flex gap-6 overflow-x-auto scrollbar-none snap-x snap-mandatory py-2 cursor-grab active:cursor-grabbing focus:outline-none"
            >
              {resolved.map((item, idx) => {
                const isMatched = matchesSkill(item);
                const tags = Array.from(
                  new Set([...item.repo.topics, ...item.repo.languages])
                ).slice(0, 5);

                return (
                  <motion.article
                    key={item.repo.name}
                    data-project-card="true"
                    initial={reduced ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={MOTION_VIEWPORT}
                    transition={{
                      duration: MOTION_DURATION.reveal,
                      delay: Math.min(idx, 5) * MOTION_STAGGER,
                      ease: MOTION_EASE,
                    }}
                    onMouseMove={handleCardSpotlight}
                    className={`spotlight-card editorial-card w-[84vw] sm:w-[430px] lg:w-[465px] shrink-0 snap-start rounded-surface border bg-surface p-5 sm:p-6 flex flex-col justify-between gap-4 hover:-translate-y-1 ${
                      isMatched
                        ? 'border-accent ring-1 ring-accent/40'
                        : 'border-line'
                    }`}
                  >
                    <div className="relative z-10 space-y-4">
                      {/* 1. Top dark rounded panel with brown gradient icon tile + category label */}
                      <div className="flex h-24 items-center justify-between rounded-control bg-brown-900 dark:bg-surface-2 border border-line/40 px-4">
                        <div
                          className="inline-flex h-11 w-11 items-center justify-center rounded-control shadow-xs"
                          style={{ backgroundImage: 'var(--grad-brand)' }}
                        >
                          {renderProjectIcon(item.icon)}
                        </div>
                        <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#f6ede3]/90 text-right">
                          {item.category}
                        </span>
                      </div>

                      {/* 2. Title & Description */}
                      <div className="space-y-1.5">
                        <h3 className="font-heading text-lg sm:text-[1.35rem] font-semibold text-ink leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-base text-muted line-clamp-2 leading-relaxed">
                          {item.blurb}
                        </p>
                      </div>

                      {/* 3. Tech tag chips */}
                      <div className="flex flex-wrap gap-1.5">
                        {tags.map((tag) => {
                          const langColor = LANGUAGE_COLORS[tag];
                          return (
                            <span
                              key={tag}
                              className="inline-flex items-center gap-1.5 rounded-control bg-accent-soft px-2.5 py-0.5 font-mono text-xs font-medium text-accent"
                            >
                              {langColor && (
                                <span
                                  aria-hidden="true"
                                  className="h-2 w-2 rounded-full shrink-0"
                                  style={{ backgroundColor: langColor }}
                                />
                              )}
                              <span>{tag}</span>
                            </span>
                          );
                        })}
                      </div>

                      {/* 4. Key highlight inset box */}
                      <div className="rounded-control border border-line bg-surface-2/65 p-3.5 space-y-1">
                        <span className="block font-mono text-xs font-semibold text-accent">
                          Key highlight:
                        </span>
                        <p className="text-xs text-ink/90 leading-relaxed">
                          {item.keyHighlight}
                        </p>
                      </div>
                    </div>

                    {/* 5. Live GitHub strip + 12-week sparkline & 6. Card Footer */}
                    <div className="relative z-10 space-y-4">
                      <div className="flex items-center justify-between gap-3 pt-1">
                        <div className="min-w-0 flex items-center gap-1.5 font-mono text-xs text-muted">
                          <GitCommit className="h-3.5 w-3.5 text-accent shrink-0" aria-hidden="true" />
                          <span className="truncate">
                            {item.repo.latestCommit
                              ? `Last commit: ${formatRelativeTime(item.repo.latestCommit.date)}: ${item.repo.latestCommit.message}`
                              : `Last pushed ${formatRelativeTime(item.repo.pushedAt)}`}
                          </span>
                        </div>
                        <CommitSparkline
                          data={item.repo.commitActivity12w}
                          repoName={item.title}
                        />
                      </div>

                      <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
                        {item.liveUrl ? (
                          <a
                            href={item.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-1.5 text-xs font-medium text-ink hover:text-accent shrink-0"
                          >
                            <span>Live demo</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="truncate font-mono text-xs text-muted min-w-0">
                            hirvak/{item.repo.name}
                          </span>
                        )}

                        <a
                          href={item.repo.htmlUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group btn-brand-grad inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold active:scale-[0.97] shrink-0"
                        >
                          <span>View repository</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* Carousel Progress Dots */}
            {resolved.length > 1 && (
              <div className="flex items-center justify-center gap-2 pt-1">
                {resolved.map((item, idx) => (
                  <button
                    key={item.repo.name}
                    type="button"
                    onClick={() => {
                      pauseTemporarily();
                      scrollToProject(idx);
                    }}
                    aria-label={`Go to project ${idx + 1}: ${item.title}`}
                    className={`h-2 rounded-full transition-all duration-200 ${
                      activeIndex === idx
                        ? 'w-6 bg-accent'
                        : 'w-2 bg-line hover:bg-brown-300'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
