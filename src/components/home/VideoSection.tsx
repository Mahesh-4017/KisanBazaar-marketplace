'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import {
  Terrain,
  Plot,
  Padlock,
  Sieve,
  Turntable,
  Exploded,
} from '@lucasmarkes/hairline/react';
import {
  ArrowUpRight,
  Gauge,
  Compass,
  Sprout,
  Layers,
  CheckCircle2,
} from 'lucide-react';
import {
  StaggerGroup,
  StaggerItem,
  SectionHeader,
  KB_EASE,
} from '@/components/motion/MotionPrimitives';

const brands = [
  'Mahindra',
  'John Deere',
  'Swaraj',
  'Sonalika',
  'New Holland',
  'Kubota',
  'Eicher',
  'Farmtrac',
];

interface HpBand {
  id: string;
  range: string;
  watermark: string;
  label: string;
  desc: string;
  powerPct: number;
  acreage: string;
  soil: string;
  implements: string[];
  query: string;
  image: string;
  hairline: 'terrain' | 'plot' | 'turntable' | 'exploded';
}

const hpBands: HpBand[] = [
  {
    id: 'under-30',
    range: 'Under 30 HP',
    watermark: '30',
    label: 'Orchard & Mini',
    desc: 'Compact turning radius built for vineyards, orchards, and narrow inter-row tillage.',
    powerPct: 28,
    acreage: '1 – 4 Acres',
    soil: 'Light / Loamy',
    implements: ['Mini Rotavator', 'Sprayer', 'Inter-row Tiller'],
    query: 'Mini',
    image: '/Images/hp-mini-orchard.png',
    hairline: 'terrain',
  },
  {
    id: '31-45',
    range: '31 – 45 HP',
    watermark: '45',
    label: 'Utility All-Rounder',
    desc: 'Balanced fuel economy and PTO output for everyday seeding, ploughing, and trolley runs.',
    powerPct: 54,
    acreage: '4 – 10 Acres',
    soil: 'Medium / Mixed',
    implements: ['Cultivator', 'Seed Drill', '5ft Rotavator'],
    query: 'Utility',
    image: '/Images/hp-mid-utility.png',
    hairline: 'plot',
  },
  {
    id: '46-60',
    range: '46 – 60 HP',
    watermark: '60',
    label: 'Heavy Haulage',
    desc: 'High torque reserve made for heavy rotavators, loaded trolleys, and deep field tillage.',
    powerPct: 78,
    acreage: '10 – 25 Acres',
    soil: 'Hard / Clay',
    implements: ['7ft Rotavator', 'MB Plough', 'Heavy Trolley'],
    query: 'Heavy',
    image: '/Images/hero-red-utility.png',
    hairline: 'turntable',
  },
  {
    id: '60-plus',
    range: '60+ HP',
    watermark: '60+',
    label: 'Commercial Power',
    desc: '4WD traction and heavy hydraulic lift built for harvesters, balers, and large estates.',
    powerPct: 100,
    acreage: '25+ Acres',
    soil: 'All Terrain / Heavy',
    implements: ['Straw Reaper', 'Laser Leveler', 'Baler'],
    query: 'Commercial',
    image: '/Images/hp-commercial-4wd.png',
    hairline: 'exploded',
  },
];

const hairlineStageVars = {
  '--hairline-plate': '#F3F0E7',
  '--hairline-hi': '#1F5C3A',
  '--hairline-edge': 'rgba(28, 31, 26, 0.36)',
  '--hairline-mid': 'rgba(31, 92, 58, 0.2)',
  '--hairline-lo': 'rgba(28, 31, 26, 0.08)',
  '--hairline-stroke': '0.9',
} as React.CSSProperties;

const hairlineCardVars = {
  '--hairline-plate': '#FFFFFF',
  '--hairline-hi': '#1F5C3A',
  '--hairline-edge': 'rgba(28, 31, 26, 0.5)',
  '--hairline-mid': 'rgba(31, 92, 58, 0.28)',
  '--hairline-lo': 'rgba(28, 31, 26, 0.1)',
  '--hairline-stroke': '0.95',
} as React.CSSProperties;

const VideoSection = () => {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeHp, setActiveHp] = useState(2);
  const [direction, setDirection] = useState(1);
  const currentBand = hpBands[activeHp];

  // Subtle pointer depth on the tractor showroom stage
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const imgX = useSpring(useTransform(px, [-0.5, 0.5], [-14, 14]), {
    stiffness: 150,
    damping: 22,
  });
  const imgY = useSpring(useTransform(py, [-0.5, 0.5], [-8, 8]), {
    stiffness: 150,
    damping: 22,
  });

  const handleSelect = (idx: number) => {
    setDirection(idx >= activeHp ? 1 : -1);
    setActiveHp(idx);
  };

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto">
      {/* Compact Brand Quick-Filter Strip */}
      <div className="mb-16 sm:mb-20">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--kb-ink-subtle)]">
            Browse By Tractor Brand
          </span>
          <Link
            href="/buy"
            className="kb-underline text-xs font-bold text-[#1F5C3A] inline-flex items-center gap-1"
          >
            All brands <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="flex flex-wrap gap-2">
          {brands.map((brand) => (
            <Link
              key={brand}
              href={`/buy?q=${encodeURIComponent(brand)}`}
              className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-white border border-[var(--kb-line-strong)] hover:border-[#1F5C3A] hover:bg-[#1F5C3A] text-[#1C1F1A] hover:text-white transition-all duration-200"
            >
              <span className="font-display font-bold text-lg uppercase tracking-tight leading-none">
                {brand}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 transition-opacity" />
            </Link>
          ))}
        </div>
      </div>

      {/* Shop By Horsepower — Interactive Studio Showcase */}
      <SectionHeader
        index="01"
        eyebrow="Engine Class Selector"
        title="Shop By"
        accent="Horsepower."
        subtitle="Match engine output directly to your soil type, implement load, and acreage."
        action={
          <Link
            href="/compare"
            className="kb-underline text-xs font-bold uppercase tracking-[0.14em] text-[#1F5C3A] inline-flex items-center gap-1.5"
          >
            Compare Specs <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Interactive Power Band Selector */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          {hpBands.map((band, idx) => {
            const active = idx === activeHp;
            return (
              <motion.button
                key={band.id}
                type="button"
                onClick={() => handleSelect(idx)}
                whileHover={prefersReduced ? undefined : { x: 3 }}
                transition={{ duration: 0.2, ease: KB_EASE }}
                className={`relative overflow-hidden text-left p-5 rounded-lg border transition-colors ${
                  active
                    ? 'bg-[#151C17] border-[#151C17] text-white shadow-lg shadow-[#151C17]/15'
                    : 'bg-white border-[var(--kb-line-strong)] hover:border-[#1F5C3A] text-[#1C1F1A]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="kb-hp-active-bar"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#56B87F]"
                  />
                )}

                <div className="flex items-start justify-between gap-4 pl-1">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Gauge
                        className={`w-4 h-4 ${
                          active ? 'text-[#56B87F]' : 'text-[#1F5C3A]'
                        }`}
                      />
                      <span className="font-display font-extrabold text-2xl sm:text-[1.7rem] uppercase tracking-tight leading-none">
                        {band.range}
                      </span>
                    </div>
                    <p
                      className={`text-xs font-semibold ${
                        active ? 'text-[#CBD7D0]' : 'text-[var(--kb-ink-muted)]'
                      }`}
                    >
                      {band.label}
                    </p>
                  </div>

                  <span
                    className={`font-mono-tech text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded border shrink-0 ${
                      active
                        ? 'border-[#56B87F]/40 bg-[#56B87F]/12 text-[#56B87F]'
                        : 'border-[var(--kb-line)] bg-[var(--kb-paper)] text-[var(--kb-ink-subtle)]'
                    }`}
                  >
                    {band.acreage}
                  </span>
                </div>

                {/* Animated Power Output Bar */}
                <div className="mt-4 pl-1 flex items-center gap-3">
                  <div
                    className={`h-1.5 flex-1 rounded-full overflow-hidden ${
                      active ? 'bg-white/12' : 'bg-[#ECE8DC]'
                    }`}
                  >
                    <motion.div
                      initial={false}
                      animate={{ scaleX: band.powerPct / 100 }}
                      transition={{ duration: 0.65, ease: KB_EASE }}
                      style={{ transformOrigin: 'left center' }}
                      className={`h-full rounded-full ${
                        active ? 'bg-[#56B87F]' : 'bg-[#1F5C3A]/45'
                      }`}
                    />
                  </div>
                  <span
                    className={`font-mono-tech text-[10px] font-bold shrink-0 ${
                      active ? 'text-[#56B87F]' : 'text-[#6A7066]'
                    }`}
                  >
                    {band.powerPct}%
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Right Bright Studio Showroom Stage */}
        <div
          ref={stageRef}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          className="lg:col-span-7 relative rounded-xl overflow-hidden border border-[var(--kb-line-strong)] flex flex-col justify-between p-6 sm:p-8 min-h-[430px]"
          style={{
            background:
              'radial-gradient(ellipse 80% 70% at 52% 40%, #FFFFFF 0%, #F7F5EF 62%, #EAE5D7 100%)',
          }}
        >
          {/* Giant Animated Outlined HP Watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute right-6 top-2 overflow-hidden z-0"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={currentBand.id}
                initial={prefersReduced ? { opacity: 0.1 } : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -24 }}
                transition={{ duration: 0.5, ease: KB_EASE }}
                className="block font-display font-extrabold text-[clamp(5.5rem,14vw,11rem)] leading-none tracking-[-0.04em]"
                style={{
                  color: 'rgba(31, 92, 58, 0.04)',
                  WebkitTextStroke: '1.5px rgba(31, 92, 58, 0.16)',
                }}
              >
                {currentBand.watermark}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Subtle Real @lucasmarkes/hairline Plinth behind tractor */}
          <div
            style={hairlineStageVars}
            className="pointer-events-auto hidden sm:block absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[360px] opacity-65 z-0"
          >
            {currentBand.hairline === 'terrain' && (
              <Terrain theme="light" play intensity={0.72} label="Orchard terrain grid" />
            )}
            {currentBand.hairline === 'plot' && (
              <Plot theme="light" play intensity={0.72} label="Utility efficiency plot" />
            )}
            {currentBand.hairline === 'turntable' && (
              <Turntable theme="light" play intensity={0.75} label="Heavy haulage turntable" />
            )}
            {currentBand.hairline === 'exploded' && (
              <Exploded theme="light" play intensity={0.75} label="Commercial chassis layers" />
            )}
          </div>

          {/* Top Metadata Row */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1F5C3A] bg-white/90 border border-[#C8C1B1] px-3 py-1 rounded-full">
              <Compass className="w-3.5 h-3.5" /> {currentBand.range} Class
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#4B5247] bg-white/80 border border-[#DFDACE] px-3 py-1 rounded-full">
              <Sprout className="w-3.5 h-3.5 text-[#1F5C3A]" /> {currentBand.soil}
            </span>
          </div>

          {/* Floating Tractor Cutout (mix-blend-multiply removes white box cleanly) */}
          <div className="relative z-10 my-4 flex items-center justify-center h-[210px] sm:h-[250px]">
            <motion.div
              style={prefersReduced ? undefined : { x: imgX, y: imgY }}
              className="w-full h-full flex items-center justify-center will-change-transform"
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentBand.id}
                  custom={direction}
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction * 75, scale: 0.92 }
                  }
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction * -75, scale: 0.95 }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 185,
                    damping: 22,
                    opacity: { duration: 0.3 },
                  }}
                  className="relative w-full h-full flex items-center justify-center"
                >
                  <motion.img
                    src={currentBand.image}
                    alt={currentBand.label}
                    animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="max-h-full max-w-[92%] object-contain drop-shadow-[0_18px_24px_rgba(28,31,26,0.18)] select-none"
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Bottom Details & CTA */}
          <div className="relative z-20 pt-4 border-t border-[#C8C1B1]/70 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentBand.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: KB_EASE }}
                className="space-y-2.5 max-w-md"
              >
                <h3 className="font-display font-extrabold text-3xl sm:text-4xl uppercase text-[#1C1F1A] tracking-[-0.015em] leading-none">
                  {currentBand.label}
                </h3>
                <p className="text-xs sm:text-sm text-[#4B5247] leading-relaxed">
                  {currentBand.desc}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {currentBand.implements.map((imp) => (
                    <span
                      key={imp}
                      className="inline-flex items-center gap-1 font-mono-tech text-[10px] font-semibold bg-white border border-[#C8C1B1] text-[#1C1F1A] px-2.5 py-1 rounded"
                    >
                      <Layers className="w-3 h-3 text-[#1F5C3A]" /> {imp}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <Link
              href={`/buy?q=${encodeURIComponent(currentBand.query)}`}
              className="group shrink-0 inline-flex items-center justify-center gap-2 bg-[#1F5C3A] hover:bg-[#16442A] text-white px-6 py-3.5 rounded-md text-xs font-bold uppercase tracking-[0.12em] shadow-md shadow-[#1F5C3A]/15 transition-colors"
            >
              <span>Explore Class</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* 3-Column Feature Strip Powered by Live @lucasmarkes/hairline/react Figures */}
      <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
        {[
          {
            key: 'inspection',
            title: '60-Point Inspection',
            badge: 'Verified Checks',
            desc: 'Engine compression, PTO, hydraulics, clutch & RC verification on certified listings.',
            figure: (
              <Padlock
                theme="light"
                play
                intensity={0.7}
                label="Interactive padlock representing verified inspection"
              />
            ),
          },
          {
            key: 'service',
            title: 'On-Farm Field Service',
            badge: 'Mobile Mechanics',
            desc: 'Schedule workshop or doorstep mechanics for routine maintenance, tyres, and repairs.',
            figure: (
              <Sieve
                theme="light"
                play
                intensity={0.7}
                label="Interactive sieve representing multi-stage service checks"
              />
            ),
          },
          {
            key: 'price',
            title: 'Transparent Price Guide',
            badge: '₹ INR Comparison',
            desc: 'Compare specs, model year, and hours run side by side before requesting a quote.',
            figure: (
              <Plot
                theme="light"
                play
                intensity={0.72}
                label="Interactive bar plot representing transparent price comparison"
              />
            ),
          },
        ].map((item) => (
          <StaggerItem key={item.key}>
            <div
              style={hairlineCardVars}
              className="group h-full p-5 sm:p-6 rounded-xl border border-[var(--kb-line-strong)] hover:border-[#1F5C3A] bg-white transition-all duration-300 flex items-center gap-4"
            >
              <div className="w-24 sm:w-28 shrink-0 rounded-lg border border-[var(--kb-line)] bg-white overflow-hidden">
                {item.figure}
              </div>
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1 font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[#1F5C3A] mb-1">
                  <CheckCircle2 className="w-3 h-3" /> {item.badge}
                </span>
                <h4 className="font-display font-bold text-xl uppercase tracking-tight text-[#1C1F1A] leading-tight mb-1.5">
                  {item.title}
                </h4>
                <p className="text-xs text-[var(--kb-ink-muted)] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
};

export default VideoSection;
