'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { Hub } from '@lucasmarkes/hairline/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageSquareLock,
} from 'lucide-react';
import {
  HairlineRule,
  MagneticWrap,
  KB_EASE,
  KB_VIEWPORT,
} from '@/components/motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';

const hairlineDarkVars = {
  '--hairline-plate': '#151C17',
  '--hairline-hi': '#56B87F',
  '--hairline-edge': 'rgba(231, 239, 233, 0.55)',
  '--hairline-mid': 'rgba(86, 184, 127, 0.3)',
  '--hairline-lo': 'rgba(86, 184, 127, 0.12)',
  '--hairline-stroke': '0.95',
} as React.CSSProperties;

const CtaSection = () => {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // Smooth scroll-linked tractor glide
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const tractorY = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const tractorScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1.03, 0.98]);

  // Subtle pointer depth on right stage
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const imgX = useSpring(useTransform(px, [-0.5, 0.5], [-16, 16]), {
    stiffness: 150,
    damping: 22,
  });
  const imgY = useSpring(useTransform(py, [-0.5, 0.5], [-10, 10]), {
    stiffness: 150,
    damping: 22,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <section
      ref={sectionRef}
      className="max-w-[1440px] mx-auto py-16 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        initial={prefersReduced ? undefined : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={KB_VIEWPORT}
        transition={{ duration: 0.7, ease: KB_EASE }}
        className="relative rounded-2xl overflow-hidden border border-[#2D3B31] bg-[#151C17] text-[#F6F5F1] shadow-2xl shadow-[#151C17]/20"
      >
        {/* Architectural Drafting Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(86,184,127,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(86,184,127,0.08) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />

        {/* Emerald Ambient Depth Spotlight behind tractor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 w-[560px] h-[560px] rounded-full opacity-25"
          style={{
            background:
              'radial-gradient(circle, rgba(86,184,127,0.6) 0%, transparent 68%)',
          }}
        />

        {/* GPU-only animated scanline sweep */}
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            initial={{ x: '-30%', opacity: 0 }}
            animate={{ x: '130%', opacity: [0, 0.35, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'linear', repeatDelay: 3 }}
            className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-[#56B87F] to-transparent z-10"
          />
        )}

        {/* Corner Registration Ticks */}
        <span aria-hidden="true" className="absolute top-4 left-4 w-4 h-4 border-t border-l border-[#56B87F]/60 pointer-events-none" />
        <span aria-hidden="true" className="absolute top-4 right-4 w-4 h-4 border-t border-r border-[#56B87F]/60 pointer-events-none" />
        <span aria-hidden="true" className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-[#56B87F]/60 pointer-events-none" />
        <span aria-hidden="true" className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-[#56B87F]/60 pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16">
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={KB_VIEWPORT}
              transition={{ duration: 0.5, ease: KB_EASE }}
              className="inline-flex items-center gap-2 bg-[#1D2B22] border border-[#56B87F]/35 px-3.5 py-1.5 rounded-full mb-5"
            >
              <span className="relative flex h-2 w-2">
                {!prefersReduced && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#56B87F] opacity-70" />
                )}
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#56B87F]" />
              </span>
              <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#56B87F]">
                {t.cta.eyebrow}
              </span>
            </motion.div>

            <motion.h2
              initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={KB_VIEWPORT}
              transition={{ duration: 0.6, delay: 0.08, ease: KB_EASE }}
              className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl uppercase tracking-[-0.02em] leading-[0.94] text-white mb-4"
            >
              {t.cta.title}{' '}
              <span className="text-[#56B87F] inline-block relative">
                {t.cta.accent}
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={KB_VIEWPORT}
                  transition={{ duration: 0.7, delay: 0.45, ease: KB_EASE }}
                  style={{ transformOrigin: 'left center' }}
                  className="block h-[3px] w-full bg-[#56B87F]/70 mt-1"
                />
              </span>
            </motion.h2>

            <motion.p
              initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={KB_VIEWPORT}
              transition={{ duration: 0.55, delay: 0.16, ease: KB_EASE }}
              className="text-base sm:text-lg text-[#C7D3CC] max-w-xl mb-8 leading-relaxed"
            >
              {t.cta.hindiLine}
            </motion.p>

            <HairlineRule color="bg-white/12" className="mb-8" />

            {/* High-Contrast Action Buttons */}
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={KB_VIEWPORT}
              transition={{ duration: 0.55, delay: 0.24, ease: KB_EASE }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <MagneticWrap strength={0.14}>
                <Link
                  href="/sell"
                  className="group relative overflow-hidden inline-flex items-center gap-2.5 bg-white hover:bg-[#56B87F] text-[#151C17] hover:text-[#0E1612] font-bold text-xs sm:text-sm uppercase tracking-[0.12em] px-7 py-4 rounded-md shadow-lg shadow-black/25 transition-colors"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-[#1F5C3A]/15 to-transparent"
                  />
                  <span className="relative z-10">{t.cta.sellBtn}</span>
                  <ArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </MagneticWrap>

              <Link
                href="/buy"
                className="group inline-flex items-center gap-2 bg-[#1F5C3A]/40 hover:bg-[#1F5C3A] border border-[#56B87F]/50 text-white font-bold text-xs sm:text-sm uppercase tracking-[0.12em] px-7 py-4 rounded-md transition-colors"
              >
                <span>{t.cta.browseBtn}</span>
                <ArrowUpRight className="w-4 h-4 text-[#56B87F] group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </motion.div>

            {/* Trust Chips */}
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={KB_VIEWPORT}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-7 flex flex-wrap gap-2.5"
            >
              {[t.cta.trust1, t.cta.trust2, t.cta.trust3].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D2E0D8] bg-white/5 border border-white/10 px-3 py-1.5 rounded-full"
                >
                  <Check className="w-3.5 h-3.5 text-[#56B87F] shrink-0" />
                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right Interactive Hairline + Floating Cutout Tractor Stage */}
          <div className="lg:col-span-5 relative min-h-[300px] sm:min-h-[360px] lg:min-h-[420px] flex items-center justify-center p-6 lg:p-8 overflow-visible">
            {/* Real @lucasmarkes/hairline/react Hub Network Figure */}
            <div
              style={hairlineDarkVars}
              className="pointer-events-auto absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[360px] opacity-65 z-0"
            >
              <Hub
                theme="dark"
                play
                intensity={0.74}
                label="Interactive network hub representing direct buyer and seller connections"
              />
            </div>

            {/* Subtle Ground Shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 w-[68%] h-8 rounded-full bg-black/55 blur-xl"
            />

            {/* Floating Transparent Cutout Tractor with Scroll + Pointer Parallax */}
            <motion.div
              style={prefersReduced ? undefined : { y: tractorY, scale: tractorScale }}
              className="relative z-10 w-full max-w-[460px] will-change-transform"
            >
              <motion.div
                style={prefersReduced ? undefined : { x: imgX, y: imgY }}
                className="w-full will-change-transform"
              >
                <motion.img
                  src="/Images/hero-green-cab.png"
                  alt="Green tractor ready for direct sale"
                  animate={prefersReduced ? undefined : { y: [0, -7, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-full h-auto object-contain drop-shadow-[0_24px_32px_rgba(0,0,0,0.5)] select-none"
                />
              </motion.div>
            </motion.div>

            {/* Floating Private Chat Tag */}
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={KB_VIEWPORT}
              transition={{ duration: 0.55, delay: 0.4, ease: KB_EASE }}
              className="absolute bottom-5 right-5 z-20 inline-flex items-center gap-2 bg-[#0F1713]/92 backdrop-blur-md border border-[#56B87F]/35 px-3.5 py-2 rounded-lg shadow-lg"
            >
              <MessageSquareLock className="w-3.5 h-3.5 text-[#56B87F]" />
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#E7EFE9]">
                Private In-Site Chat
              </span>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default CtaSection;
