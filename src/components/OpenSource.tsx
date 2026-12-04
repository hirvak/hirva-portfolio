import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, GitPullRequest, GitMerge } from 'lucide-react';
import SectionShell from './SectionShell';
import { dynavecHighlight, personalInfo } from '../data/portfolioData';
import type { PullRequestItem } from '../types/github';
import { formatShortDate } from '../utils/time';
import {
  MOTION_EASE,
  MOTION_DURATION,
  MOTION_STAGGER,
  MOTION_VIEWPORT,
  prefersReducedMotion,
} from '../lib/motion';

interface OpenSourceProps {
  pullRequests: PullRequestItem[];
  loading: boolean;
}

export default function OpenSource({ pullRequests, loading }: OpenSourceProps) {
  const reduced = prefersReducedMotion();

  const externalMergedOrOpen = pullRequests.filter(
    (pr) =>
      !pr.repo.toLowerCase().startsWith(`${personalInfo.githubUsername.toLowerCase()}/`) &&
      (pr.status === 'merged' || pr.status === 'open')
  );

  const groupedMap = new Map<string, PullRequestItem[]>();
  for (const pr of externalMergedOrOpen) {
    const existing = groupedMap.get(pr.repo) || [];
    existing.push(pr);
    groupedMap.set(pr.repo, existing);
  }

  const groupedRepos = Array.from(groupedMap.entries()).sort(([repoA], [repoB]) => {
    if (repoA.toLowerCase() === dynavecHighlight.repoFullName.toLowerCase()) return -1;
    if (repoB.toLowerCase() === dynavecHighlight.repoFullName.toLowerCase()) return 1;
    return repoA.localeCompare(repoB);
  });

  return (
    <SectionShell
      id="open-source"
      title="Open source"
      subtitle="Contributions to external repositories, pulled from merged GitHub pull requests."
      icon={<GitMerge className="h-4 w-4" aria-hidden="true" />}
      band="soft"
    >
      <div className="space-y-6">
        {/* Hand-written Dynavec blurb + tags */}
        <div className="editorial-card rounded-surface border border-line bg-surface p-6 space-y-4 hover:border-accent/60">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h3 className="font-heading text-lg font-semibold text-ink">
                {dynavecHighlight.name}
              </h3>
              <p className="max-w-[65ch] text-base text-muted mt-1">
                {dynavecHighlight.blurb}
              </p>
            </div>
            <a
              href={dynavecHighlight.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline shrink-0"
            >
              <span>View repository</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="flex flex-wrap gap-2">
            {dynavecHighlight.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-control border border-line bg-bg px-2.5 py-1 font-mono text-xs text-muted hover:-translate-y-0.5 hover:border-accent/60 hover:text-ink transition-all duration-150"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Live grouped PRs */}
        {loading && pullRequests.length === 0 ? (
          <div className="h-40 rounded-surface border border-line bg-surface skeleton-shimmer" />
        ) : groupedRepos.length > 0 ? (
          <div className="editorial-card divide-y divide-line rounded-surface border border-line bg-surface">
            {groupedRepos.map(([repoName, prs], repoIdx) => (
              <motion.div
                key={repoName}
                initial={reduced ? false : { opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={MOTION_VIEWPORT}
                transition={{
                  duration: MOTION_DURATION.reveal,
                  delay: repoIdx * MOTION_STAGGER,
                  ease: MOTION_EASE,
                }}
                className="p-5 sm:p-6 space-y-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={prs[0].repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group font-mono text-xs font-semibold text-ink hover:text-accent inline-flex items-center gap-1"
                  >
                    <span>{repoName}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                  <span className="font-mono text-xs text-muted">
                    {prs.length} {prs.length === 1 ? 'PR' : 'PRs'}
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {prs.map((pr) => (
                    <li
                      key={pr.id}
                      className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                    >
                      <a
                        href={pr.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-start gap-2 text-base text-ink hover:text-accent min-w-0"
                      >
                        {pr.status === 'merged' ? (
                          <GitMerge className="mt-1 h-4 w-4 text-accent shrink-0" aria-hidden="true" />
                        ) : (
                          <GitPullRequest className="mt-1 h-4 w-4 text-emerald-500 shrink-0" aria-hidden="true" />
                        )}
                        <span className="truncate">
                          <span className="font-mono text-xs text-muted mr-1.5">
                            #{pr.number}
                          </span>
                          {pr.title}
                        </span>
                      </a>

                      <div className="flex items-center gap-2.5 pl-6 sm:pl-0 shrink-0 font-mono text-xs">
                        <span
                          className={`rounded-control px-2 py-0.5 ${
                            pr.status === 'merged'
                              ? 'merged-shine bg-accent-soft text-accent-softInk'
                              : 'border border-line bg-bg text-ink'
                          }`}
                        >
                          {pr.status}
                        </span>
                        <span className="text-muted">
                          {formatShortDate(pr.mergedAt || pr.createdAt)}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="editorial-card rounded-surface border border-line bg-surface p-6 space-y-2">
            <p className="text-base text-muted">
              No external pull requests loaded right now. You can view all contributions directly on GitHub.
            </p>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
            >
              <span>Visit github.com/{personalInfo.githubUsername}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </SectionShell>
  );
}
