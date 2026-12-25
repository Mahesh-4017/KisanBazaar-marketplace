'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import * as LucideIcons from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Riffle, Loupe } from '@lucasmarkes/hairline/react';
import { Search, ArrowUpRight, ArrowRight, X, Plus } from 'lucide-react';
import { tractorCategories } from '@/data/data';
import { HairlineRule, KB_EASE } from '@/components/motion/MotionPrimitives';

const getLucideIcon = (iconName: string) => {
  const formattedName = (iconName.charAt(0).toUpperCase() +
    iconName.slice(1)) as keyof typeof LucideIcons;
  return (LucideIcons[formattedName] ??
    LucideIcons.Package) as React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

type GroupFilter = 'all' | 'machinery' | 'implements' | 'inputs';

const MACHINERY_IDS = new Set(['tractors', 'harvesters']);
const IMPLEMENTS_IDS = new Set([
  'implements',
  'trailers',
  'grain-machinery',
  'sprayers',
  'irrigation',
]);

const featuredVisuals: Record<string, string> = {
  tractors: '/Images/cat-tractors-field.jpg',
  harvesters: '/Images/cat-harvesters-field.jpg',
};

const hairlineVars = {
  '--hairline-plate': '#FFFFFF',
  '--hairline-hi': '#1F5C3A',
  '--hairline-edge': 'rgba(28, 31, 26, 0.5)',
  '--hairline-mid': 'rgba(31, 92, 58, 0.25)',
  '--hairline-lo': 'rgba(28, 31, 26, 0.1)',
  '--hairline-stroke': '0.95',
} as React.CSSProperties;

function getGroup(id: string): Exclude<GroupFilter, 'all'> {
  if (MACHINERY_IDS.has(id)) return 'machinery';
  if (IMPLEMENTS_IDS.has(id)) return 'implements';
  return 'inputs';
}

function CategoriesContent() {
  const prefersReduced = useReducedMotion();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('search') ?? '');
  const [group, setGroup] = useState<GroupFilter>('all');

  const trimmed = query.trim().toLowerCase();

  const filtered = tractorCategories.filter((c) => {
    const matchesQuery =
      !trimmed ||
      c.name.toLowerCase().includes(trimmed) ||
      c.nameHindi.includes(query.trim()) ||
      c.description.toLowerCase().includes(trimmed);
    const matchesGroup = group === 'all' || getGroup(c.id) === group;
    return matchesQuery && matchesGroup;
  });

  const showSpotlight = !trimmed && group === 'all';
  const spotlightCats = showSpotlight ? tractorCategories.slice(0, 2) : [];
  const gridCats = showSpotlight ? filtered.slice(2) : filtered;

  const filterTabs: { id: GroupFilter; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'machinery', label: 'Primary Machines' },
    { id: 'implements', label: 'Implements & Systems' },
    { id: 'inputs', label: 'Parts & Farm Inputs' },
  ];

  return (
    <div className="pt-24 pb-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto min-h-screen">
      {/* Header Band with Interactive Hairline Riffle */}
      <div
        style={hairlineVars}
        className="mb-10 bg-white border border-[var(--kb-line-strong)] rounded-2xl p-6 sm:p-10 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(31,92,58,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(31,92,58,0.045) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1F5C3A]">
                Machinery Taxonomy · {tractorCategories.length} Categories
              </span>
            </div>

            <HairlineRule className="mb-6" />

            <motion.h1
              initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: KB_EASE }}
              className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl uppercase tracking-[-0.025em] leading-[0.9] text-[#1C1F1A]"
            >
              All <span className="text-[#1F5C3A]">Categories.</span>
            </motion.h1>
            <p className="text-sm sm:text-base text-[var(--kb-ink-muted)] mt-3 max-w-xl leading-relaxed">
              Browse agricultural tractors, harvesters, tillage implements, spare parts, and farm support gear organized by field job.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center lg:items-end">
            <div className="w-44 sm:w-52 rounded-xl border border-[var(--kb-line)] bg-white overflow-hidden shadow-sm">
              <Riffle
                theme="light"
                play
                intensity={0.74}
                label="Interactive card tray representing all equipment categories"
              />
            </div>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6A7066] mt-2">
              Hover or use arrow keys
            </span>
          </div>
        </div>
      </div>

      {/* Search & Group Filter Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="inline-flex flex-wrap items-center gap-1 bg-white border border-[var(--kb-line-strong)] p-1 rounded-lg">
          {filterTabs.map((tab) => {
            const active = group === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setGroup(tab.id)}
                className={`relative px-3.5 py-2 rounded-md text-xs font-bold uppercase tracking-[0.08em] transition-colors overflow-hidden ${
                  active
                    ? 'text-white'
                    : 'text-[var(--kb-ink-muted)] hover:text-[#1C1F1A]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="catDirFilterPill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 bg-[#1F5C3A] rounded-md z-0"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[var(--kb-ink-subtle)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search categories or हिंदी नाम..."
            className="w-full pl-10 pr-9 py-3 bg-white border border-[var(--kb-line-strong)] focus:border-[#1F5C3A] rounded-lg text-sm font-medium outline-none transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear category search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--kb-ink-subtle)] hover:text-[#1C1F1A]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Top 2 Visual Feature Cards (All view without search) */}
      {spotlightCats.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
          {spotlightCats.map((cat, idx) => {
            const Icon = getLucideIcon(cat.icon);
            return (
              <motion.div
                key={cat.id}
                initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: KB_EASE }}
                whileHover={prefersReduced ? undefined : { y: -4 }}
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
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-95 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1511]/95 via-[#0D1511]/35 to-transparent" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-white bg-[#0F1713]/75 backdrop-blur-sm border border-white/15 px-3 py-1 rounded-full">
                      <Icon className="w-3.5 h-3.5 text-[#56B87F]" strokeWidth={1.8} />
                      0{idx + 1} · Primary Class
                    </span>
                    {cat.tag && (
                      <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-[#1F5C3A] border border-[#56B87F]/45 text-white">
                        {cat.tag}
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-hindi text-xs font-semibold text-[#56B87F] mb-1">
                        {cat.nameHindi}
                      </p>
                      <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase text-white tracking-[-0.015em] leading-none">
                        {cat.name}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#D0DCD5] mt-2 max-w-md">
                        {cat.description}
                      </p>
                    </div>
                    <span className="w-11 h-11 rounded-lg bg-white text-[#151C17] group-hover:bg-[#56B87F] group-hover:text-[#0E1612] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:rotate-6">
                      <ArrowUpRight className="w-5 h-5" />
                    </span>
                  </div>

                  <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#56B87F] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Animated Category Grid */}
      {filtered.length > 0 ? (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {gridCats.map((cat, idx) => {
              const Icon = getLucideIcon(cat.icon);
              return (
                <motion.div
                  key={cat.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{
                    duration: 0.32,
                    delay: Math.min(idx * 0.03, 0.25),
                    ease: KB_EASE,
                  }}
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                >
                  <Link
                    href={`/category/${cat.id}`}
                    className="group relative flex flex-col justify-between h-full bg-white rounded-xl border border-[var(--kb-line-strong)] hover:border-[#1F5C3A] p-6 transition-all hover:shadow-xl hover:shadow-[#1F5C3A]/10 overflow-hidden"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-3 w-3 h-3 border-t border-r border-[#1F5C3A] opacity-0 group-hover:opacity-100 transition-opacity"
                    />

                    <div>
                      <div className="flex items-start justify-between gap-3 mb-7">
                        <div className="w-12 h-12 rounded-lg border border-[var(--kb-line)] bg-[#F7F5EF] group-hover:bg-[#1F5C3A] group-hover:border-[#1F5C3A] group-hover:text-white text-[#1F5C3A] flex items-center justify-center transition-all duration-300 group-hover:scale-105">
                          <Icon className="w-5 h-5" strokeWidth={1.75} />
                        </div>
                        {cat.tag ? (
                          <span className="font-mono-tech text-[9px] font-bold uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-[#1F5C3A]/10 border border-[#1F5C3A]/25 text-[#1F5C3A]">
                            {cat.tag}
                          </span>
                        ) : (
                          <ArrowUpRight className="w-4 h-4 text-[var(--kb-ink-subtle)] group-hover:text-[#1F5C3A] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        )}
                      </div>

                      <p className="font-hindi text-xs font-medium text-[#1F5C3A] mb-1">
                        {cat.nameHindi}
                      </p>
                      <h2 className="font-display font-extrabold text-2xl uppercase tracking-tight text-[#1C1F1A] group-hover:text-[#1F5C3A] transition-colors leading-tight">
                        {cat.name}
                      </h2>
                      <p className="text-xs text-[var(--kb-ink-muted)] mt-2 leading-relaxed">
                        {cat.description}
                      </p>
                    </div>

                    <div className="mt-7 pt-4 border-t border-[var(--kb-line)] flex items-center justify-between text-[11px] font-mono-tech font-bold uppercase tracking-[0.12em] text-[#1F5C3A]">
                      <span>Explore Class</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>

                    <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#1F5C3A] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  </Link>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div
          style={hairlineVars}
          className="bg-white border border-[var(--kb-line-strong)] rounded-xl p-10 sm:p-14 flex flex-col items-center text-center"
        >
          <div className="w-40 rounded-lg border border-[var(--kb-line)] bg-white overflow-hidden mb-5">
            <Loupe theme="light" play intensity={0.7} label="No matching category found" />
          </div>
          <p className="font-display font-extrabold text-3xl uppercase text-[#1C1F1A] mb-2">
            No matching categories
          </p>
          <p className="text-sm text-[var(--kb-ink-muted)] mb-5 max-w-sm">
            Try clearing your search or switching back to all equipment classes.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setGroup('all');
            }}
            className="inline-flex items-center gap-2 bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-[0.12em] px-5 py-3 rounded-md transition-colors"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Bottom Obsidian CTA Strip */}
      <div className="mt-12 bg-[#151C17] border border-[#2D3B31] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 text-white">
        <div>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#56B87F] block mb-1.5">
            Direct Marketplace
          </span>
          <h3 className="font-display font-extrabold text-3xl uppercase leading-none">
            Can&apos;t Find Your Exact Machine?
          </h3>
          <p className="text-sm text-[#C7D3CC] mt-2">
            Browse the full shop catalog or list your own equipment with zero listing fee.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            href="/buy"
            className="inline-flex items-center gap-2 bg-white hover:bg-[#56B87F] text-[#151C17] hover:text-[#0E1612] text-xs font-bold uppercase tracking-[0.12em] px-5 py-3.5 rounded-md transition-colors"
          >
            Browse Shop <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            href="/sell"
            className="inline-flex items-center gap-2 bg-[#1F5C3A] hover:bg-[#16442A] border border-[#56B87F]/40 text-white text-xs font-bold uppercase tracking-[0.12em] px-5 py-3.5 rounded-md transition-colors"
          >
            <Plus className="w-4 h-4" /> Post Listing
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function CategoriesPage() {
  return (
    <Suspense
      fallback={
        <div className="pt-28 px-6 max-w-[1440px] mx-auto font-mono-tech text-xs uppercase tracking-[0.16em] text-[#6A7066]">
          Loading categories...
        </div>
      }
    >
      <CategoriesContent />
    </Suspense>
  );
}
