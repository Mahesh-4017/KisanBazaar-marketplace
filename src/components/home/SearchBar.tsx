'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, ChevronDown, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { KB_EASE } from '@/components/motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';

const quickTags = ['Mahindra 575', 'John Deere 5310', 'Swaraj 744', 'Rotavator 7ft', '4WD Tractors'];

const SearchBar = () => {
  const { t } = useLanguage();
  const router = useRouter();
  const [category, setCategory] = useState('All Equipment');
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (category && category !== 'All Equipment') params.set('category', category);
    if (query.trim()) params.set('q', query.trim());
    if (location.trim()) params.set('location', location.trim());
    router.push(`/buy${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <section className="relative z-30 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-2">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25, ease: KB_EASE }}
        className="bg-white border border-[var(--kb-line-strong)] rounded-lg shadow-[0_24px_60px_rgba(17,26,22,0.14)] overflow-hidden"
      >
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[var(--kb-line)]"
        >
          {/* Category */}
          <div className="md:col-span-3 px-5 py-4 group">
            <label className="block font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--kb-ink-subtle)] mb-1.5">
              {t.search.typeLabel}
            </label>
            <div className="relative">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-transparent pr-7 text-sm font-bold text-[var(--kb-ink)] appearance-none outline-none cursor-pointer"
              >
                <option value="All Equipment">{t.search.allEquipment}</option>
                <option value="Tractors">{t.search.tractors}</option>
                <option value="Harvesters">{t.search.harvesters}</option>
                <option value="Implements">{t.search.implements}</option>
              </select>
              <ChevronDown className="w-4 h-4 text-[var(--kb-ink-subtle)] group-hover:text-[var(--kb-forest)] absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none transition-colors" />
            </div>
          </div>

          {/* Search query */}
          <div className="md:col-span-4 px-5 py-4 group">
            <label className="block font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--kb-ink-subtle)] mb-1.5">
              {t.search.modelLabel}
            </label>
            <div className="flex items-center gap-2.5">
              <Search className="w-4 h-4 text-[var(--kb-ink-subtle)] group-focus-within:text-[var(--kb-forest)] shrink-0 transition-colors" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.search.modelPlaceholder}
                className="w-full bg-transparent text-sm font-semibold text-[var(--kb-ink)] placeholder:text-[var(--kb-ink-subtle)] outline-none"
              />
            </div>
          </div>

          {/* Location */}
          <div className="md:col-span-3 px-5 py-4 group">
            <label className="block font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--kb-ink-subtle)] mb-1.5">
              {t.search.locationLabel}
            </label>
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[var(--kb-ink-subtle)] group-focus-within:text-[var(--kb-forest)] shrink-0 transition-colors" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder={t.search.locationPlaceholder}
                className="w-full bg-transparent text-sm font-semibold text-[var(--kb-ink)] placeholder:text-[var(--kb-ink-subtle)] outline-none"
              />
            </div>
          </div>

          {/* Submit */}
          <div className="md:col-span-2 p-2.5 flex items-stretch">
            <button
              type="submit"
              className="group w-full bg-[#1F5C3A] hover:bg-[#16442A] text-white rounded-md py-3.5 md:py-0 px-5 text-xs font-bold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors duration-300"
            >
              <span>{t.search.searchBtn}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </form>

        {/* Quick-filter ticker strip */}
        <div className="px-5 py-2.5 bg-[var(--kb-paper)] border-t border-[var(--kb-line)] flex items-center gap-3 overflow-x-auto scrollbar-hide">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] shrink-0">
            {t.search.trending}
          </span>
          {quickTags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => router.push(`/buy?q=${encodeURIComponent(tag)}`)}
              className="shrink-0 text-[11px] font-semibold text-[var(--kb-ink-muted)] hover:text-[var(--kb-forest)] bg-white border border-[var(--kb-line)] hover:border-[var(--kb-forest)] px-2.5 py-1 rounded-[4px] transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default SearchBar;
