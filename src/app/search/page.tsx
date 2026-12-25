'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, ArrowRight, Tractor, Wrench, Package } from 'lucide-react';
import { HairlineRule } from '@/components/motion/MotionPrimitives';

const popularSearches = [
  'Mahindra 575',
  'John Deere 5310',
  'Swaraj 744',
  'Harvesters',
  'Rotavators',
  'Cultivators',
  'Sonalika Tiger',
  'Kubota 4WD',
];

const quickCats = [
  { name: 'Tractors', desc: 'New & verified pre-owned 2WD / 4WD units', icon: Tractor, href: '/category/tractors' },
  { name: 'Implements', desc: 'Rotavators, ploughs, harrows & cultivators', icon: Wrench, href: '/category/implements' },
  { name: 'Harvesters', desc: 'Self-propelled & combine grain harvesters', icon: Package, href: '/category/harvesters' },
];

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const goSearch = (term: string) => {
    const t = term.trim();
    if (!t) return;
    router.push(`/buy?q=${encodeURIComponent(t)}`);
  };

  return (
    <div className="pt-28 pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto min-h-screen">
      <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[var(--kb-forest)] block mb-3">
        Marketplace Search
      </span>
      <HairlineRule className="mb-6" />
      <h1 className="font-display font-extrabold text-5xl sm:text-6xl uppercase tracking-[-0.025em] leading-[0.9] text-[var(--kb-ink)] mb-4">
        Find Farm <span className="text-[var(--kb-forest)]">Equipment.</span>
      </h1>
      <p className="text-sm sm:text-base text-[var(--kb-ink-muted)] mb-8">
        Search by brand, model name, horsepower, district, or implement type.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          goSearch(query);
        }}
        className="flex flex-col sm:flex-row gap-2 mb-10"
      >
        <div className="relative flex-1">
          <Search className="w-5 h-5 text-[var(--kb-ink-subtle)] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ex: Mahindra Arjun 605, John Deere, Rotavator..."
            className="w-full pl-12 pr-4 py-4 bg-white border border-[var(--kb-line-strong)] focus:border-[var(--kb-forest)] rounded-md text-base font-medium outline-none"
          />
        </div>
        <button
          type="submit"
          className="px-8 py-4 rounded-md bg-[var(--kb-forest)] hover:bg-[var(--kb-amber)] text-white text-xs font-bold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-colors shrink-0"
        >
          Search <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      <div className="mb-12">
        <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--kb-ink-subtle)] mb-3">
          Popular Queries
        </p>
        <div className="flex flex-wrap gap-2">
          {popularSearches.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => goSearch(item)}
              className="px-3.5 py-2 rounded-md bg-white border border-[var(--kb-line-strong)] hover:border-[var(--kb-forest)] hover:text-[var(--kb-forest)] text-xs font-semibold text-[var(--kb-ink)] transition-colors"
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[var(--kb-line-strong)] border border-[var(--kb-line-strong)] rounded-lg overflow-hidden">
        {quickCats.map((cat) => {
          const Icon = cat.icon;
          return (
            <button
              key={cat.name}
              type="button"
              onClick={() => router.push(cat.href)}
              className="text-left bg-white hover:bg-[var(--kb-paper)] p-6 transition-colors group"
            >
              <Icon className="w-5 h-5 text-[var(--kb-forest)] mb-4" />
              <p className="font-bold text-sm text-[var(--kb-ink)] group-hover:text-[var(--kb-forest)]">
                {cat.name}
              </p>
              <p className="text-xs text-[var(--kb-ink-muted)] mt-1 leading-relaxed">{cat.desc}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
