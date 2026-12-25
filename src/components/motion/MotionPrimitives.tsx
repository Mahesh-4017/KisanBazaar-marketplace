'use client';

import React, { useRef, useEffect, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useReducedMotion,
  type HTMLMotionProps,
} from 'framer-motion';
import { cn } from '@/lib/utils';

/* Shared industrial precision easing */
export const KB_EASE = [0.22, 1, 0.36, 1] as const;

export const KB_VIEWPORT = { once: true, amount: 'some' as const };

/* ─── Reveal ──────────────────────────────────────────────── */
interface RevealProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  x?: number;
  scale?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  duration = 0.65,
  y = 24,
  x = 0,
  scale = 1,
  className,
  ...rest
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={KB_VIEWPORT}
      transition={{ duration, delay, ease: KB_EASE }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/* ─── Stagger Group / Item ────────────────────────────────── */
export function StaggerGroup({
  children,
  className,
  stagger = 0.06,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={KB_VIEWPORT}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  y = 20,
}: {
  children: React.ReactNode;
  className?: string;
  y?: number;
}) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      variants={{
        hidden: prefersReduced ? { opacity: 1 } : { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: KB_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Animated Hairline Rule ──────────────────────────────── */
export function HairlineRule({
  className,
  orientation = 'horizontal',
  delay = 0,
  color = 'bg-[var(--kb-line-strong)]',
}: {
  className?: string;
  orientation?: 'horizontal' | 'vertical';
  delay?: number;
  color?: string;
}) {
  const isHorizontal = orientation === 'horizontal';
  return (
    <motion.div
      initial={isHorizontal ? { scaleX: 0 } : { scaleY: 0 }}
      whileInView={isHorizontal ? { scaleX: 1 } : { scaleY: 1 }}
      viewport={KB_VIEWPORT}
      transition={{ duration: 0.85, delay, ease: KB_EASE }}
      style={{ transformOrigin: isHorizontal ? 'left center' : 'top center' }}
      className={cn(
        isHorizontal ? 'h-px w-full' : 'w-px h-full',
        color,
        className
      )}
    />
  );
}

/* ─── Page Entrance Wrapper ───────────────────────────────── */
export function PageTransition({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: KB_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Animated Counter ────────────────────────────────────── */
export function AnimatedCounter({
  value,
  suffix = '',
  prefix = '',
  duration = 1.4,
  className,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    let start: number | null = null;
    let rafId = 0;

    const tick = (now: number) => {
      if (start === null) start = now;
      const elapsed = (now - start) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, duration, prefersReduced]);

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {prefix}
      {display.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

/* ─── Subtle Magnetic Button Wrapper ──────────────────────── */
export function MagneticWrap({
  children,
  className,
  strength = 0.16,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 20 });
  const sy = useSpring(y, { stiffness: 260, damping: 20 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={prefersReduced ? undefined : { x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn('inline-block', className)}
    >
      {children}
    </motion.div>
  );
}

/* ─── Section Header (editorial left-right rule) ─────────── */
export function SectionHeader({
  index,
  eyebrow,
  title,
  accent,
  subtitle,
  action,
  dark = false,
}: {
  index?: string;
  eyebrow: string;
  title: string;
  accent?: string;
  subtitle?: string;
  action?: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="mb-10 sm:mb-12">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          {index && (
            <span
              className={cn(
                'font-mono-tech text-[11px] font-semibold tracking-[0.18em] px-2 py-0.5 border rounded',
                dark
                  ? 'border-[var(--kb-obsidian-line)] text-[#8BA196]'
                  : 'border-[var(--kb-line-strong)] text-[var(--kb-ink-muted)]'
              )}
            >
              {index}
            </span>
          )}
          <span
            className={cn(
              'text-[11px] font-bold uppercase tracking-[0.22em]',
              dark ? 'text-[#56B87F]' : 'text-[var(--kb-forest)]'
            )}
          >
            {eyebrow}
          </span>
        </div>
        {action}
      </div>

      <HairlineRule
        color={dark ? 'bg-[var(--kb-obsidian-line)]' : 'bg-[var(--kb-line-strong)]'}
        className="mb-6"
      />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <Reveal y={16} duration={0.6}>
          <h2
            className={cn(
              'font-display font-extrabold uppercase tracking-[-0.02em] leading-[0.94] text-4xl sm:text-5xl lg:text-[3.5rem]',
              dark ? 'text-[#F6F5F1]' : 'text-[var(--kb-ink)]'
            )}
          >
            {title}
            {accent && (
              <span className={dark ? 'text-[#56B87F]' : 'text-[var(--kb-forest)]'}>
                {' '}
                {accent}
              </span>
            )}
          </h2>
        </Reveal>
        {subtitle && (
          <Reveal delay={0.1} y={12} duration={0.55}>
            <p
              className={cn(
                'max-w-md text-sm sm:text-base leading-relaxed',
                dark ? 'text-[#A6B7AE]' : 'text-[var(--kb-ink-muted)]'
              )}
            >
              {subtitle}
            </p>
          </Reveal>
        )}
      </div>
    </div>
  );
}
