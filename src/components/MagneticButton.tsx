import React, { useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/motion';

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  className?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
}

export default function MagneticButton({
  children,
  href,
  onClick,
  className = '',
  target,
  rel,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [pressed, setPressed] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion()) return;
    if (e.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;
    const distance = Math.hypot(dx, dy);

    if (distance < 60 + Math.max(rect.width, rect.height) / 2) {
      setOffset({
        x: Math.max(-7, Math.min(7, dx * 0.22)),
        y: Math.max(-6, Math.min(6, dy * 0.22)),
      });
    }
  };

  const reset = () => {
    setOffset({ x: 0, y: 0 });
    setPressed(false);
  };

  const style: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${pressed ? 0.97 : 1})`,
    transition:
      offset.x === 0 && offset.y === 0
        ? 'transform 250ms cubic-bezier(0.22, 1, 0.36, 1)'
        : 'transform 100ms ease-out',
  };

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onClick={onClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={reset}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        style={style}
        className={`group inline-flex items-center justify-center ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      style={style}
      className={`group inline-flex items-center justify-center ${className}`}
    >
      {children}
    </button>
  );
}
