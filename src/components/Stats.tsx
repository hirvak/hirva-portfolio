import React, { useEffect, useRef, useState } from 'react';
import { statsData, type StatItem } from '../data/portfolioData';
import Reveal from './Reveal';
import { prefersReducedMotion } from '../lib/motion';

function AnimatedNumber({ item }: { item: StatItem }) {
  const reduced = prefersReducedMotion();
  const [displayValue, setDisplayValue] = useState<string>(reduced ? item.display : '0');
  const [hasAnimated, setHasAnimated] = useState(reduced);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || hasAnimated) return;

    if (reduced || typeof IntersectionObserver === 'undefined') {
      setDisplayValue(item.display);
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setHasAnimated(true);
        observer.disconnect();

        const duration = 750;
        const start = performance.now();

        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = item.value * eased;
          setDisplayValue(
            item.decimals > 0
              ? current.toFixed(item.decimals)
              : Math.round(current).toString()
          );
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            setDisplayValue(item.display);
          }
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasAnimated, item, reduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
    </span>
  );
}

export default function Stats() {
  return (
    <section
      aria-label="Academic and project highlights"
      className="border-t border-line bg-grad-soft py-8"
    >
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
        <Reveal y={16}>
          <dl className="grid grid-cols-2 gap-6 min-[760px]:grid-cols-4 min-[760px]:divide-x min-[760px]:divide-line">
            {statsData.map((stat, idx) => (
              <div
                key={stat.label}
                className={idx > 0 ? 'min-[760px]:pl-6' : ''}
              >
                <dd className="font-heading text-2xl sm:text-[2.1rem] font-semibold text-grad-stat leading-tight">
                  <AnimatedNumber item={stat} />
                </dd>
                <dt className="mt-1 text-xs font-medium text-muted">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
