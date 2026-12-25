'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { KB_EASE, KB_VIEWPORT } from '@/components/motion/MotionPrimitives';

/**
 * Global scroll feedback mounted once in AppShell:
 * - Razor-thin spring-smoothed top emerald progress bar
 * - Floating circular scroll-to-top button with live SVG progress ring
 */
export function ScrollExperience() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [showTop, setShowTop] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const hideFloatingBtn =
    pathname.startsWith('/dashboard/messages') ||
    pathname.startsWith('/admin');

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{
          scaleX: prefersReduced ? scrollYProgress : smoothProgress,
          transformOrigin: '0% 50%',
        }}
        className="fixed top-0 left-0 right-0 h-[3px] z-[60] pointer-events-none bg-gradient-to-r from-[#1F5C3A] via-[#56B87F] to-[#1F5C3A]"
      />

      {/* Floating Scroll-to-Top Button with Live SVG Progress Ring */}
      <AnimatePresence>
        {showTop && !hideFloatingBtn && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.8, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.8, y: 16 }}
            transition={{ duration: 0.28, ease: KB_EASE }}
            whileHover={prefersReduced ? undefined : { scale: 1.08 }}
            whileTap={prefersReduced ? undefined : { scale: 0.94 }}
            className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-[#151C17] text-white shadow-xl shadow-[#151C17]/25 flex items-center justify-center group"
          >
            <svg
              className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
              viewBox="0 0 48 48"
              aria-hidden="true"
            >
              <circle
                cx="24"
                cy="24"
                r="21"
                fill="none"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="2.5"
              />
              <motion.circle
                cx="24"
                cy="24"
                r="21"
                fill="none"
                stroke="#56B87F"
                strokeWidth="2.5"
                strokeLinecap="round"
                style={{ pathLength: prefersReduced ? scrollYProgress : smoothProgress }}
              />
            </svg>
            <ArrowUp className="w-4 h-4 relative z-10 text-[#56B87F] group-hover:text-white transition-colors" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * Reusable scroll-reveal wrapper for homepage & inner-page sections.
 */
export function ScrollSection({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div id={id} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={KB_VIEWPORT}
      transition={{ duration: 0.65, ease: KB_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const HOME_SECTIONS = [
  { id: 'hero', label: 'Showroom' },
  { id: 'horsepower', label: 'Horsepower' },
  { id: 'categories', label: 'Categories' },
  { id: 'featured', label: 'Equipment' },
  { id: 'parts', label: 'Parts' },
  { id: 'why', label: 'Why Us' },
  { id: 'how', label: 'How It Works' },
  { id: 'cta', label: 'Get Started' },
];

/**
 * Subtle floating desktop section-jump indicator for the homepage.
 */
export function HomeScrollRail() {
  const [activeId, setActiveId] = useState('hero');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -35% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    HOME_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <nav
      aria-label="Page sections"
      className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col gap-2.5 bg-white/80 backdrop-blur-md border border-[#C8C1B1] px-2 py-3 rounded-full shadow-sm"
    >
      {HOME_SECTIONS.map(({ id, label }) => {
        const active = activeId === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => jumpTo(id)}
            title={label}
            aria-label={`Jump to ${label}`}
            className="group relative flex items-center justify-center w-3 h-3"
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                active
                  ? 'w-2.5 h-2.5 bg-[#1F5C3A] ring-2 ring-[#1F5C3A]/25'
                  : 'w-1.5 h-1.5 bg-[#C8C1B1] group-hover:bg-[#1F5C3A]/60'
              }`}
            />
            <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute right-6 bg-[#151C17] text-white font-mono-tech text-[9px] uppercase tracking-[0.14em] px-2 py-1 rounded whitespace-nowrap shadow">
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
