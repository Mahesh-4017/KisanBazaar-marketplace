'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { Terrain, Exploded, Turntable } from '@lucasmarkes/hairline/react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Gauge,
  Compass,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { KB_EASE, MagneticWrap } from '@/components/motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';

const SLIDE_DURATION = 5500;

interface HeroMachine {
  id: string;
  index: string;
  name: string;
  shortName: string;
  brand: string;
  hp: number;
  hpMax: number;
  drive: string;
  tag: string;
  spec: string;
  price: string;
  image: string;
  blendMultiply?: boolean;
  hairlineType: 'terrain' | 'exploded' | 'turntable';
}

const HERO_MACHINES: HeroMachine[] = [
  {
    id: '2',
    index: '01',
    name: 'John Deere 5075E Cab',
    shortName: '5075E Cab',
    brand: 'John Deere',
    hp: 75,
    hpMax: 90,
    drive: '4WD · AC Cab',
    tag: 'Flagship Cab',
    spec: '75 HP · 4WD · Enclosed Cabin',
    price: '₹11.50L',
    image: '/Images/hero-green-cab.png',
    blendMultiply: false,
    hairlineType: 'terrain',
  },
  {
    id: '1',
    index: '02',
    name: 'Mahindra Arjun Novo 605',
    shortName: 'Arjun Novo 605',
    brand: 'Mahindra',
    hp: 57,
    hpMax: 90,
    drive: '4WD · DI-i',
    tag: 'Heavy Utility',
    spec: '57 HP · 4WD · High-Torque PTO',
    price: '₹8.50L',
    image: '/Images/hero-red-utility.png',
    blendMultiply: false,
    hairlineType: 'turntable',
  },
  {
    id: '3',
    index: '03',
    name: 'Mahindra OJA 3140',
    shortName: 'OJA 3140',
    brand: 'Mahindra',
    hp: 40,
    hpMax: 90,
    drive: '4WD · Compact',
    tag: 'Orchard Series',
    spec: '40 HP · 4WD · Lightweight Frame',
    price: '₹6.85L',
    image: '/Images/hp-mini-orchard.png',
    blendMultiply: false,
    hairlineType: 'exploded',
  },
];

const MARQUEE_ITEMS = [
  'MAHINDRA',
  'JOHN DEERE',
  'SWARAJ',
  'SONALIKA',
  'KUBOTA',
  'NEW HOLLAND',
  'EICHER',
  'FARMTRAC',
  '₹ INR SAMPLE CATALOG',
  'TEST MODE CHECKOUT',
  'QUOTE + TRIAL FOR TRACTORS',
];

const hairlineLightVars = {
  '--hairline-plate': '#F4F1E8',
  '--hairline-hi': '#1F5C3A',
  '--hairline-edge': 'rgba(28, 31, 26, 0.42)',
  '--hairline-mid': 'rgba(31, 92, 58, 0.22)',
  '--hairline-lo': 'rgba(28, 31, 26, 0.08)',
  '--hairline-stroke': '0.9',
} as React.CSSProperties;

const Hero = () => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const [readout, setReadout] = useState('live grid');

  const machine = HERO_MACHINES[active];

  // Scroll parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const tractorScrollY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const watermarkScrollX = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);

  // Mouse parallax depth on hero stage
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tractorX = useSpring(useTransform(pointerX, [-0.5, 0.5], [-16, 16]), {
    stiffness: 120,
    damping: 20,
  });
  const tractorY = useSpring(useTransform(pointerY, [-0.5, 0.5], [-10, 10]), {
    stiffness: 120,
    damping: 20,
  });
  const badgeX = useSpring(useTransform(pointerX, [-0.5, 0.5], [14, -14]), {
    stiffness: 150,
    damping: 22,
  });
  const badgeY = useSpring(useTransform(pointerY, [-0.5, 0.5], [10, -10]), {
    stiffness: 150,
    damping: 22,
  });

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleStageLeave = () => {
    setPaused(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  const goTo = useCallback(
    (idx: number) => {
      setDirection(idx >= active ? 1 : -1);
      setActive(idx);
    },
    [active]
  );

  const next = useCallback(() => {
    setDirection(1);
    setActive((prev) => (prev + 1) % HERO_MACHINES.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setActive((prev) => (prev - 1 + HERO_MACHINES.length) % HERO_MACHINES.length);
  }, []);

  useEffect(() => {
    if (prefersReduced || paused) return;
    const id = setInterval(next, SLIDE_DURATION);
    return () => clearInterval(id);
  }, [prefersReduced, paused, next]);

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleStageMove}
      onMouseLeave={handleStageLeave}
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden pt-20 text-[#1C1F1A]"
      style={{
        background:
          'radial-gradient(ellipse 75% 65% at 68% 48%, #FFFFFF 0%, #F7F5EF 54%, #ECE7DA 100%)',
      }}
    >
      {/* Subtle architectural drafting grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(31,92,58,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(31,92,58,0.055) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Giant Kinetic Watermark Typography behind the tractor */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { x: watermarkScrollX }}
        className="pointer-events-none select-none absolute inset-x-0 top-[18%] lg:top-[16%] flex justify-end pr-6 lg:pr-16 overflow-hidden z-0"
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={machine.id}
            initial={prefersReduced ? { opacity: 0.08 } : { opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -30, scale: 1.04 }}
            transition={{ duration: 0.65, ease: KB_EASE }}
            className="font-display font-extrabold uppercase leading-none tracking-[-0.04em] text-[clamp(7rem,22vw,19rem)] whitespace-nowrap"
            style={{
              color: 'rgba(31, 92, 58, 0.045)',
              WebkitTextStroke: '1.5px rgba(31, 92, 58, 0.14)',
            }}
          >
            {machine.hp} HP
          </motion.span>
        </AnimatePresence>
      </motion.div>

      {/* Main Content Stage */}
      <div
        ref={stageRef}
        className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center py-6 lg:py-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 xl:col-span-5 relative z-20">
            {/* Live Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: KB_EASE }}
              className="inline-flex items-center gap-2 bg-white border border-[#C8C1B1] shadow-sm px-3.5 py-1.5 rounded-full mb-5"
            >
              <span className="relative flex h-2 w-2">
                {!prefersReduced && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1F5C3A] opacity-60" />
                )}
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1F5C3A]" />
              </span>
              <span className="font-mono-tech text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C1F1A]">
                {t.hero.topBadge}
              </span>
            </motion.div>

            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: KB_EASE }}
              className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#1F5C3A] mb-3"
            >
              {t.hero.eyebrow}
            </motion.p>

            {/* Stacked Display Headline */}
            <h1 className="font-display font-extrabold uppercase tracking-[-0.025em] leading-[0.93] text-[clamp(3.15rem,6.3vw,5.7rem)] text-[#1C1F1A]">
              <span className="block overflow-hidden py-0.5">
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.72, delay: 0.14, ease: KB_EASE }}
                  className="block"
                >
                  {t.hero.line1}
                </motion.span>
              </span>
              <span className="block overflow-hidden py-0.5">
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.72, delay: 0.24, ease: KB_EASE }}
                  className="inline-block text-[#1F5C3A]"
                >
                  {t.hero.line2}
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.75, delay: 0.65, ease: KB_EASE }}
                    style={{ transformOrigin: 'left center' }}
                    className="block h-[4px] w-full bg-[#1F5C3A] mt-1"
                  />
                </motion.span>
              </span>
              <span className="block overflow-hidden py-0.5">
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.72, delay: 0.34, ease: KB_EASE }}
                  className="block"
                >
                  {t.hero.line3}
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.46, ease: KB_EASE }}
              className="mt-5 max-w-md text-sm sm:text-base text-[#4B5247] leading-relaxed"
            >
              {t.hero.subtitle}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.56, ease: KB_EASE }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <MagneticWrap strength={0.14}>
                <Link
                  href="/buy"
                  className="group relative overflow-hidden inline-flex items-center gap-2.5 bg-[#1F5C3A] hover:bg-[#16442A] text-white font-bold text-xs sm:text-sm uppercase tracking-[0.12em] px-7 py-4 rounded-md shadow-lg shadow-[#1F5C3A]/20 transition-colors"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />
                  <span className="relative z-10">{t.hero.primaryCta}</span>
                  <ArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </MagneticWrap>

              <Link
                href="/buy?tab=parts"
                className="group inline-flex items-center gap-2 border-2 border-[#1C1F1A]/20 hover:border-[#1F5C3A] bg-white/85 hover:bg-white text-[#1C1F1A] font-bold text-xs sm:text-sm uppercase tracking-[0.12em] px-6 py-3.5 rounded-md transition-colors"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowUpRight className="w-4 h-4 text-[#1F5C3A] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </motion.div>

            {/* Honest Scope Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="mt-7 pt-5 border-t border-[#C8C1B1]/70 flex flex-wrap items-center gap-x-6 gap-y-2.5"
            >
              {[
                { val: t.hero.stat1Val, label: t.hero.stat1Label },
                { val: t.hero.stat2Val, label: t.hero.stat2Label },
                { val: t.hero.stat3Val, label: t.hero.stat3Label },
              ].map((s) => (
                <div key={s.val} className="flex items-baseline gap-1.5">
                  <span className="font-display font-extrabold text-xl text-[#1F5C3A] leading-none">
                    {s.val}
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[#5C6358]">
                    {s.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Stage — Giant Floating Cutout Tractor + Full-Size @lucasmarkes/hairline Plinth */}
          <div
            className="lg:col-span-7 xl:col-span-7 relative flex flex-col items-center justify-center min-h-[380px] sm:min-h-[460px] lg:min-h-[540px]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* Full-Size Interactive Hairline Isometric Figure beneath the floating tractor */}
            <div
              style={hairlineLightVars}
              className="pointer-events-auto w-full max-w-[560px] aspect-[5/4] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[44%] opacity-70"
            >
              {machine.hairlineType === 'terrain' && (
                <Terrain
                  theme="light"
                  play
                  intensity={0.78}
                  onRead={setReadout}
                  label="Interactive isometric field terrain"
                />
              )}
              {machine.hairlineType === 'turntable' && (
                <Turntable
                  theme="light"
                  play
                  intensity={0.78}
                  onRead={setReadout}
                  label="Interactive isometric showroom turntable"
                />
              )}
              {machine.hairlineType === 'exploded' && (
                <Exploded
                  theme="light"
                  play
                  intensity={0.75}
                  onRead={setReadout}
                  label="Interactive exploded chassis layers"
                />
              )}
            </div>

            {/* Ambient studio pedestal glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[12%] left-1/2 -translate-x-1/2 w-[78%] h-14 rounded-full blur-2xl opacity-35"
              style={{
                background: 'radial-gradient(ellipse, #1F5C3A 0%, transparent 72%)',
              }}
            />

            {/* Floating Giant Tractor Cutout Carousel */}
            <motion.div
              style={prefersReduced ? undefined : { y: tractorScrollY }}
              className="relative z-20 w-full max-w-[650px] aspect-[16/10] will-change-transform"
            >
              <motion.div
                style={prefersReduced ? undefined : { x: tractorX, y: tractorY }}
                className="w-full h-full flex items-center justify-center will-change-transform"
              >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={machine.id}
                  custom={direction}
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction * 95, scale: 0.92, rotate: direction * 1.5 }
                  }
                  animate={{ opacity: 1, x: 0, scale: 1, rotate: 0 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction * -95, scale: 0.94, rotate: direction * -1 }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 165,
                    damping: 22,
                    opacity: { duration: 0.35 },
                  }}
                  className="w-full h-full flex items-center justify-center relative"
                >
                  {/* Dynamic Ground Shadow */}
                  <motion.div
                    aria-hidden="true"
                    animate={
                      prefersReduced
                        ? undefined
                        : { scaleX: [0.96, 1.02, 0.96], opacity: [0.22, 0.3, 0.22] }
                    }
                    transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute bottom-[4%] left-1/2 -translate-x-1/2 w-[74%] h-7 bg-[#1C1F1A] rounded-full blur-xl pointer-events-none"
                  />

                  <motion.img
                    src={machine.image}
                    alt={machine.name}
                    animate={prefersReduced ? undefined : { y: [0, -7, 0] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                    className={`w-full h-full object-contain drop-shadow-[0_24px_30px_rgba(28,31,26,0.22)] select-none ${
                      machine.blendMultiply ? 'mix-blend-multiply scale-105' : 'scale-100'
                    }`}
                  />
                </motion.div>
              </AnimatePresence>
              </motion.div>
            </motion.div>

            {/* Floating Spec Card — Top Right */}
            <motion.div
              style={prefersReduced ? undefined : { x: badgeX, y: badgeY }}
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.5, ease: KB_EASE }}
              className="hidden sm:flex flex-col gap-2 absolute top-4 right-0 lg:right-2 z-30 bg-white/92 backdrop-blur-md border border-[#C8C1B1] rounded-lg px-4 py-3 shadow-lg shadow-[#1C1F1A]/8 min-w-[168px]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[#1F5C3A] flex items-center gap-1">
                  <Gauge className="w-3 h-3" /> Output
                </span>
                <span className="font-mono-tech text-[9px] text-[#6A7066]">
                  {machine.index}/0{HERO_MACHINES.length}
                </span>
              </div>
              <p className="font-display font-extrabold text-3xl text-[#1C1F1A] leading-none">
                {machine.hp} HP
              </p>
              <div className="h-1.5 w-full bg-[#ECE8DC] rounded-full overflow-hidden">
                <motion.div
                  key={machine.id}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: machine.hp / machine.hpMax }}
                  transition={{ duration: 0.7, ease: KB_EASE }}
                  style={{ transformOrigin: 'left center' }}
                  className="h-full bg-[#1F5C3A] rounded-full"
                />
              </div>
              <span className="font-mono-tech text-[10px] text-[#5C6358]">
                {machine.drive}
              </span>
            </motion.div>

            {/* Floating Hairline Live Readout Pill — Top Left of Stage */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6, ease: KB_EASE }}
              className="hidden sm:inline-flex items-center gap-2 absolute top-6 left-2 z-30 bg-[#151C17] text-[#F7F5EF] px-3 py-1.5 rounded-full shadow-md"
            >
              <Compass className="w-3.5 h-3.5 text-[#56B87F]" />
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.12em]">
                {readout}
              </span>
            </motion.div>

            {/* Floating Spotlight Action Card — Bottom Right */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.58, ease: KB_EASE }}
              className="relative sm:absolute sm:bottom-2 sm:right-2 z-30 mt-3 sm:mt-0 w-full sm:w-auto sm:min-w-[290px] bg-white/95 backdrop-blur-md border border-[#C8C1B1] rounded-lg p-3.5 shadow-xl shadow-[#1C1F1A]/10"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1 font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[#1F5C3A]">
                    <ShieldCheck className="w-3 h-3" /> {machine.tag}
                  </span>
                  <h2 className="font-bold text-sm sm:text-base text-[#1C1F1A] truncate">
                    {machine.name}
                  </h2>
                  <p className="font-mono-tech text-[10px] text-[#6A7066]">
                    {machine.spec}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <p className="font-mono-tech text-lg font-bold text-[#1F5C3A] leading-none">
                    {machine.price}
                  </p>
                  <Link
                    href={`/listing/${machine.id}`}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1C1F1A] hover:text-[#1F5C3A] mt-1 transition-colors"
                  >
                    {t.hero.inspect} <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Machine Selector Strip with Animated layoutId Pill */}
            <div className="relative z-30 mt-4 sm:mt-0 sm:self-start sm:ml-2 flex items-center gap-2 bg-white/90 backdrop-blur-sm border border-[#C8C1B1] p-1.5 rounded-lg shadow-sm">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous tractor"
                className="w-8 h-8 rounded-md border border-[#DFDACE] hover:border-[#1F5C3A] hover:text-[#1F5C3A] flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1">
                {HERO_MACHINES.map((m, idx) => {
                  const isActive = idx === active;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => goTo(idx)}
                      className={`relative px-3 py-1.5 rounded-md text-[11px] font-bold uppercase tracking-[0.06em] transition-colors overflow-hidden ${
                        isActive ? 'text-white' : 'text-[#4B5247] hover:text-[#1C1F1A]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="heroMachinePill"
                          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                          className="absolute inset-0 bg-[#1F5C3A] rounded-md z-0"
                        />
                      )}
                      <span className="relative z-10 hidden sm:inline">{m.shortName}</span>
                      <span className="relative z-10 sm:hidden">{m.index}</span>
                      {isActive && !paused && !prefersReduced && (
                        <motion.span
                          key={`prog-${active}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: SLIDE_DURATION / 1000, ease: 'linear' }}
                          style={{ transformOrigin: 'left center' }}
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#56B87F]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={next}
                aria-label="Next tractor"
                className="w-8 h-8 rounded-md border border-[#DFDACE] hover:border-[#1F5C3A] hover:text-[#1F5C3A] flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Infinite Smooth Kinetic Brand & Capability Marquee */}
      <div className="relative z-20 w-full bg-[#151C17] border-t border-[#2D3B31] py-3.5 overflow-hidden">
        <motion.div
          animate={prefersReduced ? undefined : { x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="flex items-center gap-10 whitespace-nowrap w-max"
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-3 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E7EFE9]"
            >
              <Sparkles className="w-3 h-3 text-[#56B87F] shrink-0" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
