'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import * as LucideIcons from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Riffle } from '@lucasmarkes/hairline/react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { tractorCategories } from '@/data/data';
import {
  SectionHeader,
  StaggerGroup,
  StaggerItem,
  KB_EASE,
} from '@/components/motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';

const getLucideIcon = (iconName: string) => {
  const formattedName = (iconName.charAt(0).toUpperCase() +
    iconName.slice(1)) as keyof typeof LucideIcons;
  return (LucideIcons[formattedName] ??
    LucideIcons.Package) as React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

const featuredVisuals: Record<string, string> = {
  tractors: '/Images/cat-tractors-field.jpg',
  harvesters: '/Images/cat-harvesters-field.jpg',
};

const featuredLabels: Record<string, string> = {
  tractors: '01 · Primary Machines',
  harvesters: '02 · Harvest Systems',
};

const MACHINE_IDS = new Set([
  'implements',
  'trailers',
  'grain-machinery',
  'sprayers',
]);

type CatFilter = 'all' | 'machines' | 'inputs';

const hairlineRiffleVars = {
  '--hairline-plate': '#FFFFFF',
  '--hairline-hi': '#1F5C3A',
  '--hairline-edge': 'rgba(28, 31, 26, 0.5)',
  '--hairline-mid': 'rgba(31, 92, 58, 0.25)',
  '--hairline-lo': 'rgba(28, 31, 26, 0.1)',
  '--hairline-stroke': '0.95',
} as React.CSSProperties;

const Categories = () => {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();
  const [filter, setFilter] = useState<CatFilter>('all');

  const heroCats = tractorCategories.slice(0, 2);
  const secondaryAll = tractorCategories.slice(2, 10);

  const visibleCats = secondaryAll.filter((cat) => {
    if (filter === 'all') return true;
    if (filter === 'machines') return MACHINE_IDS.has(cat.id);
    return !MACHINE_IDS.has(cat.id);
  });

  const filters: { id: CatFilter; label: string }[] = [
    { id: 'all', label: 'All Categories' },
    { id: 'machines', label: 'Implements & Machinery' },
    { id: 'inputs', label: 'Parts & Farm Inputs' },
  ];

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#EFECE3]/65 border-y border-[var(--kb-line-strong)] relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        <SectionHeader
          index={t.sections.categoriesIndex}
          eyebrow={t.sections.categoriesEyebrow}
          title={t.sections.categoriesTitle}
          accent={t.sections.categoriesAccent}
          subtitle={t.sections.categoriesSubtitle}
          action={
            <Link
              href="/categories"
              className="kb-underline text-xs font-bold uppercase tracking-[0.14em] text-[#1F5C3A] inline-flex items-center gap-1.5"
            >
              {t.sections.allCategories} <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          }
        />

        {/* Editorial Top Row — 2 Cinematic Action Feature Cards */}
        <StaggerGroup className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-7">
          {heroCats.map((cat) => {
            const Icon = getLucideIcon(cat.icon);
            return (
              <StaggerItem key={cat.id}>
                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                  transition={{ duration: 0.3, ease: KB_EASE }}
                >
                  <Link
                    href={`/category/${cat.id}`}
                    className="group relative block rounded-xl overflow-hidden border border-[var(--kb-line-strong)] hover:border-[#1F5C3A] bg-[#151C17] aspect-[16/9] sm:aspect-[21/10] shadow-sm hover:shadow-xl hover:shadow-[#151C17]/15 transition-all"
                  >
                    <img
                      src={
                        featuredVisuals[cat.id] ??
                        '/Images/about-open-field.jpg'
                      }
                      alt={cat.name}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-95 transition-all duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D1511]/95 via-[#0D1511]/35 to-transparent" />

                    {/* Top Metadata */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-white/95 bg-[#0F1713]/75 backdrop-blur-sm border border-white/15 px-3 py-1 rounded-full">
                        <Icon className="w-3.5 h-3.5 text-[#56B87F]" strokeWidth={1.8} />
                        {featuredLabels[cat.id] ?? 'Featured Class'}
                      </span>
                      {cat.tag && (
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] font-bold bg-[#1F5C3A] border border-[#56B87F]/45 text-white px-2.5 py-1 rounded-full">
                          {cat.tag}
                        </span>
                      )}
                    </div>

                    {/* Bottom Copy */}
                    <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                      <div>
                        <p className="font-hindi text-xs font-semibold text-[#56B87F] mb-1">
                          {cat.nameHindi}
                        </p>
                        <h3 className="font-display font-extrabold text-3xl sm:text-4xl uppercase text-white tracking-[-0.015em] leading-none">
                          {cat.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#D0DCD5] mt-2 max-w-sm">
                          {cat.description}
                        </p>
                      </div>
                      <span className="w-11 h-11 rounded-lg bg-white text-[#151C17] group-hover:bg-[#56B87F] group-hover:text-[#0E1612] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:rotate-6">
                        <ArrowUpRight className="w-5 h-5" />
                      </span>
                    </div>

                    {/* Animated Bottom Hairline Sweep */}
                    <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#56B87F] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                  </Link>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Interactive Filter Tabs with Spring layoutId Pill */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="inline-flex flex-wrap items-center gap-1 bg-white border border-[var(--kb-line-strong)] p-1 rounded-lg">
            {filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`relative px-3.5 py-2 rounded-md text-xs font-bold uppercase tracking-[0.08em] transition-colors overflow-hidden ${
                    active
                      ? 'text-white'
                      : 'text-[var(--kb-ink-muted)] hover:text-[#1C1F1A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="kb-category-filter-pill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 bg-[#1F5C3A] rounded-md z-0"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>

          <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#5C6358]">
            Showing {visibleCats.length} of {secondaryAll.length} secondary classes
          </span>
        </div>

        {/* Interactive Secondary Category Cards */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {visibleCats.map((cat, idx) => {
              const Icon = getLucideIcon(cat.icon);
              return (
                <motion.div
                  key={cat.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.32,
                    delay: Math.min(idx * 0.03, 0.2),
                    ease: KB_EASE,
                  }}
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                >
                  <Link
                    href={`/category/${cat.id}`}
                    className="group relative flex flex-col justify-between h-full p-5 sm:p-6 rounded-xl bg-white border border-[var(--kb-line-strong)] hover:border-[#1F5C3A] hover:shadow-lg hover:shadow-[#1F5C3A]/10 transition-all overflow-hidden"
                  >
                    {/* Corner drafting tick on hover */}
                    <span
                      aria-hidden="true"
                      className="absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r border-[#1F5C3A] opacity-0 group-hover:opacity-100 transition-opacity"
                    />

                    <div className="flex items-start justify-between gap-2 mb-6">
                      <div className="w-11 h-11 rounded-lg border border-[var(--kb-line)] bg-[#F7F5EF] group-hover:bg-[#1F5C3A] group-hover:border-[#1F5C3A] group-hover:text-white text-[#1F5C3A] flex items-center justify-center transition-all duration-300 group-hover:scale-105">
                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[var(--kb-ink-subtle)] group-hover:text-[#1F5C3A] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>

                    <div>
                      <h4 className="font-display font-bold text-xl uppercase tracking-tight text-[#1C1F1A] group-hover:text-[#1F5C3A] transition-colors leading-tight">
                        {cat.name}
                      </h4>
                      <p className="font-hindi text-[11px] text-[var(--kb-ink-subtle)] mt-0.5">
                        {cat.nameHindi}
                      </p>

                      <div className="mt-4 pt-3 border-t border-[var(--kb-line)] flex items-center justify-between text-[11px] font-mono-tech uppercase tracking-[0.1em] text-[#1F5C3A]">
                        <span>Explore</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>

                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1F5C3A] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Hairline Riffle Interactive Deck CTA */}
        <div
          style={hairlineRiffleVars}
          className="mt-7 bg-white border border-[var(--kb-line-strong)] rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-5">
            <div className="w-24 sm:w-28 shrink-0 rounded-lg border border-[var(--kb-line)] bg-white overflow-hidden">
              <Riffle
                theme="light"
                play
                intensity={0.72}
                label="Interactive card tray representing all twelve equipment categories"
              />
            </div>
            <div>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#1F5C3A] block mb-1">
                Complete Equipment Index
              </span>
              <h4 className="font-display font-extrabold text-2xl uppercase text-[#1C1F1A] leading-tight">
                Browse All 12 Categories
              </h4>
              <p className="text-xs text-[var(--kb-ink-muted)] mt-1 max-w-md">
                Explore tractors, harvesters, implements, irrigation, tyres, lubricants, and spare parts in one directory.
              </p>
            </div>
          </div>

          <Link
            href="/categories"
            className="shrink-0 w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-[0.12em] px-6 py-3.5 rounded-md transition-colors"
          >
            <span>Open Directory</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Categories;
