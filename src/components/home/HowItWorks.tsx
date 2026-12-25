'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Loupe, Basket, Padlock, Relay } from '@lucasmarkes/hairline/react';
import {
  Search,
  MessageSquare,
  ShieldCheck,
  Handshake,
  ArrowRight,
  Pause,
  Play,
  Info,
} from 'lucide-react';
import { SectionHeader, KB_EASE } from '@/components/motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';

const STEP_DURATION = 4200;

const hairlineLightVars = {
  '--hairline-plate': '#F7F5EF',
  '--hairline-hi': '#1F5C3A',
  '--hairline-edge': 'rgba(28, 31, 26, 0.5)',
  '--hairline-mid': 'rgba(31, 92, 58, 0.25)',
  '--hairline-lo': 'rgba(28, 31, 26, 0.1)',
  '--hairline-stroke': '0.95',
} as React.CSSProperties;

const hairlineDarkVars = {
  '--hairline-plate': '#151C17',
  '--hairline-hi': '#56B87F',
  '--hairline-edge': 'rgba(231, 239, 233, 0.72)',
  '--hairline-mid': 'rgba(86, 184, 127, 0.34)',
  '--hairline-lo': 'rgba(86, 184, 127, 0.14)',
  '--hairline-stroke': '0.95',
} as React.CSSProperties;

const HowItWorks = () => {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [hovered, setHovered] = useState(false);

  const steps = [
    {
      icon: Search,
      number: '01',
      title: t.sections.step1Title,
      desc: t.sections.step1Desc,
      href: '/buy',
      cta: 'Browse Catalog',
      tip: 'Use horsepower, brand, and part-type filters to narrow options fast.',
      figureKey: 'loupe' as const,
      label: 'Interactive magnifying glass over ruled catalog sheet',
    },
    {
      icon: MessageSquare,
      number: '02',
      title: t.sections.step2Title,
      desc: t.sections.step2Desc,
      href: '/cart',
      cta: 'View Parts Cart',
      tip: 'Tractors use Quote & Test Drive; spare parts check out in test mode.',
      figureKey: 'basket' as const,
      label: 'Interactive wire basket tilting with pointer motion',
    },
    {
      icon: ShieldCheck,
      number: '03',
      title: t.sections.step3Title,
      desc: t.sections.step3Desc,
      href: '/compare',
      cta: 'Compare Specs',
      tip: 'Verify RC, insurance, engine hours, and PTO condition before committing.',
      figureKey: 'padlock' as const,
      label: 'Interactive padlock representing verified document inspection',
    },
    {
      icon: Handshake,
      number: '04',
      title: t.sections.step4Title,
      desc: t.sections.step4Desc,
      href: '/dashboard/messages',
      cta: 'Open Private Chat',
      tip: 'Coordinate directly via in-website Chat — your phone number stays private.',
      figureKey: 'relay' as const,
      label: 'Interactive relay network showing direct buyer and seller completion',
    },
  ];

  useEffect(() => {
    if (prefersReduced || !autoPlay || hovered) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % steps.length);
    }, STEP_DURATION);
    return () => clearInterval(timer);
  }, [prefersReduced, autoPlay, hovered, steps.length]);

  const current = steps[active];
  const progressPct = ((active + 1) / steps.length) * 100;

  return (
    <section
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#F7F5EF] border-y border-[var(--kb-line-strong)] relative overflow-hidden"
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(31,92,58,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(31,92,58,0.05) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto">
        <SectionHeader
          index="06"
          eyebrow={t.sections.howEyebrow}
          title={t.sections.howTitle}
          accent={t.sections.howAccent}
          subtitle={t.sections.howSubtitle}
          action={
            <button
              type="button"
              onClick={() => setAutoPlay((p) => !p)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-[var(--kb-line-strong)] bg-white hover:border-[#1F5C3A] text-xs font-mono-tech uppercase tracking-[0.12em] text-[#1C1F1A] transition-colors"
            >
              {autoPlay ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#1F5C3A]" /> Pause Tour
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#1F5C3A]" /> Play Tour
                </>
              )}
            </button>
          }
        />

        {/* Animated Connected Step Timeline */}
        <div className="hidden lg:block mb-6">
          <div className="relative h-1 w-full bg-[#DFDACE] rounded-full overflow-hidden">
            <motion.div
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.55, ease: KB_EASE }}
              className="h-full bg-[#1F5C3A] rounded-full"
            />
          </div>
          <div className="grid grid-cols-4 gap-4 mt-2.5">
            {steps.map((s, idx) => {
              const done = idx <= active;
              return (
                <button
                  key={s.number}
                  type="button"
                  onClick={() => setActive(idx)}
                  className="flex items-center gap-2 text-left group"
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full transition-colors ${
                      done ? 'bg-[#1F5C3A]' : 'bg-[#C8C1B1] group-hover:bg-[#1F5C3A]/50'
                    }`}
                  />
                  <span
                    className={`font-mono-tech text-[10px] uppercase tracking-[0.16em] transition-colors ${
                      idx === active
                        ? 'text-[#1F5C3A] font-bold'
                        : done
                          ? 'text-[#1C1F1A]'
                          : 'text-[#6A7066]'
                    }`}
                  >
                    Step {s.number} · {s.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Interactive Step Cards with Live @lucasmarkes/hairline/react Figures */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isActive = idx === active;
            const figureTheme = isActive ? 'dark' : 'light';
            return (
              <motion.div
                key={step.number}
                onClick={() => setActive(idx)}
                onMouseEnter={() => setActive(idx)}
                layout
                whileHover={prefersReduced ? undefined : { y: -4 }}
                transition={{ duration: 0.28, ease: KB_EASE }}
                style={isActive ? hairlineDarkVars : hairlineLightVars}
                className={`group cursor-pointer relative rounded-xl border p-5 sm:p-6 flex flex-col justify-between transition-colors duration-300 overflow-hidden ${
                  isActive
                    ? 'bg-[#151C17] border-[#151C17] text-white shadow-xl shadow-[#151C17]/15'
                    : 'bg-white border-[var(--kb-line-strong)] hover:border-[#1F5C3A] text-[#1C1F1A]'
                }`}
              >
                {/* Top Active Accent Bar */}
                {isActive && (
                  <motion.span
                    layoutId="howActiveEdge"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute top-0 left-0 right-0 h-1 bg-[#56B87F]"
                  />
                )}

                <div>
                  {/* Header Row */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`font-mono-tech text-[11px] font-bold tracking-[0.18em] ${
                        isActive ? 'text-[#56B87F]' : 'text-[#1F5C3A]'
                      }`}
                    >
                      STEP {step.number}
                    </span>
                    <div
                      className={`w-9 h-9 rounded-md border flex items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-[#1F5C3A] border-[#56B87F]/40 text-white'
                          : 'bg-[#F7F5EF] border-[var(--kb-line)] text-[#1F5C3A]'
                      }`}
                    >
                      <Icon className="w-4 h-4" strokeWidth={1.8} />
                    </div>
                  </div>

                  {/* Interactive Hairline Figure */}
                  <div
                    className={`rounded-lg border overflow-hidden mb-5 transition-colors ${
                      isActive
                        ? 'bg-[#151C17] border-white/10'
                        : 'bg-[#F7F5EF] border-[var(--kb-line)]'
                    }`}
                  >
                    {step.figureKey === 'loupe' && (
                      <Loupe
                        theme={figureTheme}
                        play={isActive}
                        intensity={0.72}
                        label={step.label}
                      />
                    )}
                    {step.figureKey === 'basket' && (
                      <Basket
                        theme={figureTheme}
                        play={isActive}
                        intensity={0.72}
                        label={step.label}
                      />
                    )}
                    {step.figureKey === 'padlock' && (
                      <Padlock
                        theme={figureTheme}
                        play={isActive}
                        intensity={0.74}
                        label={step.label}
                      />
                    )}
                    {step.figureKey === 'relay' && (
                      <Relay
                        theme={figureTheme}
                        play={isActive}
                        intensity={0.75}
                        label={step.label}
                      />
                    )}
                  </div>

                  <h3 className="font-display font-extrabold text-2xl uppercase tracking-tight leading-tight mb-2">
                    {step.title}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      isActive ? 'text-[#C7D3CC]' : 'text-[var(--kb-ink-muted)]'
                    }`}
                  >
                    {step.desc}
                  </p>
                </div>

                {/* Bottom Action & Live Timer Bar */}
                <div className="mt-5 pt-4 border-t border-current/10">
                  <Link
                    href={step.href}
                    onClick={(e) => e.stopPropagation()}
                    className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
                      isActive
                        ? 'text-[#56B87F] hover:text-white'
                        : 'text-[#1F5C3A] hover:text-[#16442A]'
                    }`}
                  >
                    <span>{step.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <div
                    className={`mt-3 h-[2px] w-full rounded-full overflow-hidden ${
                      isActive ? 'bg-white/12' : 'bg-[#DFDACE]'
                    }`}
                  >
                    {isActive && autoPlay && !hovered && !prefersReduced ? (
                      <motion.div
                        key={`step-timer-${active}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: STEP_DURATION / 1000, ease: 'linear' }}
                        style={{ transformOrigin: 'left center' }}
                        className="h-full bg-[#56B87F]"
                      />
                    ) : (
                      <div
                        className={`h-full transition-all duration-300 ${
                          isActive ? 'w-full bg-[#56B87F]' : 'w-0'
                        }`}
                      />
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Live Active Step Tip Spotlight + Sample Notice */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-7 bg-[#151C17] border border-[#2D3B31] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.number}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.25, ease: KB_EASE }}
                className="min-w-0"
              >
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#56B87F] block mb-1">
                  Active · Step {current.number} — {current.title}
                </span>
                <p className="text-sm text-[#D2E0D8] leading-snug">
                  {current.tip}
                </p>
              </motion.div>
            </AnimatePresence>

            <Link
              href={current.href}
              className="shrink-0 inline-flex items-center justify-center gap-2 bg-[#1F5C3A] hover:bg-[#56B87F] hover:text-[#0E1612] text-white text-xs font-bold uppercase tracking-[0.12em] px-5 py-3 rounded-md transition-colors"
            >
              <span>{current.cta}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="lg:col-span-5 px-5 py-4 rounded-xl bg-white border border-[var(--kb-line-strong)] flex items-start gap-3">
            <Info className="w-4 h-4 text-[#1F5C3A] shrink-0 mt-0.5" />
            <div className="text-xs text-[var(--kb-ink-muted)] leading-relaxed">
              <p>{t.sections.sampleNotice}</p>
              <span className="inline-block mt-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#1F5C3A] font-bold">
                {t.sections.noLiveCharges}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
