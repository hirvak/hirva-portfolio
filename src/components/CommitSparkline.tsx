import React, { useEffect, useId, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/motion';

interface CommitSparklineProps {
  data: number[];
  repoName: string;
}

export default function CommitSparkline({ data, repoName }: CommitSparklineProps) {
  const reduced = prefersReducedMotion();
  const [drawn, setDrawn] = useState(reduced);
  const [redrawKey, setRedrawKey] = useState(0);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const gradId = useId();

  const values = data && data.length === 12 ? data : Array(12).fill(0);
  const max = Math.max(1, ...values);
  const width = 112;
  const height = 26;
  const padX = 3;
  const baselineY = height - 4;

  const points = values.map((val, idx) => {
    const x = padX + (idx / (values.length - 1)) * (width - padX * 2);
    const y = baselineY - (val / max) * (baselineY - 4);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const pathD = `M ${points.join(' L ')}`;
  const totalCommits = values.reduce((sum, n) => sum + n, 0);
  const pathLength = 240;

  useEffect(() => {
    if (reduced || drawn) return;
    const node = wrapRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setDrawn(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [drawn, reduced]);

  const handleMouseEnter = () => {
    if (reduced) return;
    setDrawn(false);
    requestAnimationFrame(() => {
      setRedrawKey((k) => k + 1);
      requestAnimationFrame(() => setDrawn(true));
    });
  };

  return (
    <div
      ref={wrapRef}
      onMouseEnter={handleMouseEnter}
      className="inline-flex items-center shrink-0"
      title={`12-week commit activity for ${repoName}: ${totalCommits} commits`}
    >
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="overflow-visible"
        role="img"
        aria-label={`12-week commit sparkline for ${repoName} (${totalCommits} recent commits)`}
      >
        <defs>
          <linearGradient id={gradId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={width} y2="0">
            <stop offset="0%" stopColor="#6b3410" />
            <stop offset="50%" stopColor="#9a5a2a" />
            <stop offset="100%" stopColor="#d9a971" />
          </linearGradient>
        </defs>
        <line
          x1={padX}
          y1={baselineY}
          x2={width - padX}
          y2={baselineY}
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="2 2"
          className="text-line"
        />
        <path
          key={redrawKey}
          d={pathD}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={pathLength}
          strokeDashoffset={drawn ? 0 : pathLength}
          className="sparkline-path"
        />
      </svg>
    </div>
  );
}
