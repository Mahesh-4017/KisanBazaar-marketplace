'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Drawer } from '@lucasmarkes/hairline/react';
import {
  ArrowRight,
  SlidersHorizontal,
  ShieldCheck,
  CheckCircle2,
  Plus,
  Tractor,
} from 'lucide-react';
import { featuredListings } from '@/data';
import { Listing } from '@/types';
import ListingCard from '@/components/ui/ListingCard';
import { SectionHeader, KB_EASE, Reveal } from '@/components/motion/MotionPrimitives';
import { useStoreProducts, dbProductToListing } from '@/hooks/useStoreProducts';
import { useLanguage } from '@/context/LanguageContext';

const tabs = ['All', 'Tractors', 'Harvesters', 'Implements'] as const;

const hairlineEmptyVars = {
  '--hairline-plate': '#F7F5EF',
  '--hairline-hi': '#1F5C3A',
  '--hairline-edge': 'rgba(28, 31, 26, 0.5)',
  '--hairline-mid': 'rgba(31, 92, 58, 0.25)',
  '--hairline-lo': 'rgba(28, 31, 26, 0.1)',
  '--hairline-stroke': '0.95',
} as React.CSSProperties;

const FeaturedListings = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>('All');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'year-desc'>('default');
  const { products: dbProducts, configured: dbConfigured, loading } = useStoreProducts();

  const sourceListings: Listing[] =
    dbConfigured && dbProducts
      ? dbProducts.filter((p) => p.category === 'tractor').map(dbProductToListing)
      : featuredListings;

  const filtered: Listing[] =
    activeTab === 'All'
      ? sourceListings
      : sourceListings.filter(
          (l) => l.category.toLowerCase() === activeTab.toLowerCase()
        );

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'year-desc') return b.year - a.year;
    return 0;
  });

  const visible = sorted.slice(0, 12);

  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto">
      <SectionHeader
        index="03"
        eyebrow={t.sections.featuredEyebrow}
        title={t.sections.featuredTitle}
        accent={t.sections.featuredAccent}
        subtitle={t.sections.featuredSubtitle}
        action={
          <span className="font-mono-tech text-xs text-[var(--kb-ink-muted)]">
            {t.sections.showing}{' '}
            <strong className="text-[#1C1F1A]">{visible.length}</strong>{' '}
            {t.sections.of}{' '}
            <strong className="text-[#1C1F1A]">{sorted.length}</strong>{' '}
            {t.sections.units}
          </span>
        }
      />

      {/* Filter & Sort Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-[var(--kb-line)]">
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-[0.08em] rounded-md transition-colors whitespace-nowrap overflow-hidden ${
                  isActive
                    ? 'text-white'
                    : 'text-[var(--kb-ink-muted)] hover:text-[#1C1F1A] hover:bg-[var(--kb-recessed)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="kb-featured-tab"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 bg-[#1F5C3A] rounded-md z-0"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-2.5 bg-white border border-[var(--kb-line-strong)] rounded-md px-3.5 py-2 self-start sm:self-auto">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--kb-ink-subtle)]" />
          <label htmlFor="kb-sort" className="sr-only">
            Sort listings
          </label>
          <select
            id="kb-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="bg-transparent text-xs font-bold uppercase tracking-[0.08em] text-[#1C1F1A] outline-none cursor-pointer pr-2"
          >
            <option value="default">Featured Order</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="year-desc">Newest Model Year</option>
          </select>
        </div>
      </div>

      {/* Product Grid / Loading / Empty State */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="rounded-lg border border-[var(--kb-line)] bg-white p-4 space-y-3 animate-pulse"
            >
              <div className="aspect-[4/3] rounded-md bg-[#ECE8DC]" />
              <div className="h-4 w-3/4 rounded bg-[#ECE8DC]" />
              <div className="h-3 w-1/2 rounded bg-[#ECE8DC]" />
              <div className="h-8 w-full rounded bg-[#ECE8DC]" />
            </div>
          ))}
        </div>
      ) : visible.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: KB_EASE }}
          style={hairlineEmptyVars}
          className="bg-white border border-[var(--kb-line-strong)] rounded-xl p-8 sm:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
        >
          <div className="md:col-span-4 max-w-[240px] mx-auto w-full rounded-lg border border-[var(--kb-line)] bg-[#F7F5EF] overflow-hidden">
            <Drawer
              theme="light"
              play
              intensity={0.72}
              label="Empty filing drawer representing no published tractors yet"
            />
          </div>

          <div className="md:col-span-8 text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#1F5C3A] bg-[#1F5C3A]/10 px-3 py-1 rounded-full mb-3">
              <Tractor className="w-3.5 h-3.5" /> Live Firestore Catalog
            </span>
            <h3 className="font-display font-extrabold text-3xl uppercase text-[#1C1F1A] mb-2">
              {t.sections.emptyProductsTitle}
            </h3>
            <p className="text-sm text-[var(--kb-ink-muted)] max-w-lg mb-6">
              {t.sections.emptyProductsDesc} Once published from your dashboard, listings appear here automatically — and deleted items stay removed.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              <Link
                href="/admin/products"
                className="inline-flex items-center gap-2 bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-[0.12em] px-5 py-3 rounded-md transition-colors"
              >
                <Plus className="w-4 h-4" /> Add Tractor in Admin
              </Link>
              <Link
                href="/sell"
                className="inline-flex items-center gap-2 border border-[var(--kb-line-strong)] hover:border-[#1F5C3A] bg-[#F7F5EF] text-[#1C1F1A] text-xs font-bold uppercase tracking-[0.12em] px-5 py-3 rounded-md transition-colors"
              >
                Post Seller Listing <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeTab}-${sortBy}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: KB_EASE }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"
          >
            {visible.map((listing, idx) => (
              <motion.div
                key={listing.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.035, 0.35),
                  ease: KB_EASE,
                }}
              >
                <ListingCard listing={listing} compact />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      )}

      {/* Bottom Action Bar */}
      <Reveal delay={0.1} className="mt-10">
        <div className="bg-[#151C17] text-white rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-[#2D3B31]">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-xs sm:text-sm">
            <span className="inline-flex items-center gap-2 text-[#CBD7D0]">
              <ShieldCheck className="w-4 h-4 text-[#56B87F]" />
              Verified RC &amp; Seller ID
            </span>
            <span className="inline-flex items-center gap-2 text-[#CBD7D0]">
              <CheckCircle2 className="w-4 h-4 text-[#56B87F]" />
              Zero Broker Commission
            </span>
            <span className="font-mono-tech text-[#95A99F]">
              Direct seller &amp; admin listings · ₹ INR
            </span>
          </div>

          <Link
            href="/buy"
            className="group inline-flex items-center justify-center gap-2.5 bg-white hover:bg-[#56B87F] text-[#151C17] hover:text-[#0E1612] font-bold text-xs uppercase tracking-[0.14em] px-6 py-3.5 rounded-md transition-colors shrink-0"
          >
            <span>{t.sections.exploreAll}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
};

export default FeaturedListings;
