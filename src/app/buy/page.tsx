'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Filter, Search, X, Check, SlidersHorizontal, GitCompare } from 'lucide-react';
import { featuredListings } from '@/data';
import { spareParts, PART_TYPES, PartType } from '@/data/parts';
import {
  useStoreProducts,
  dbProductToListing,
  dbProductToPart,
} from '@/hooks/useStoreProducts';
import ListingCard from '@/components/ui/ListingCard';
import { PartCard } from '@/components/ui/PartCard';
import { HairlineRule } from '@/components/motion/MotionPrimitives';

const BRANDS = ['Mahindra', 'John Deere', 'Swaraj', 'Sonalika', 'New Holland', 'Kubota', 'Eicher', 'Farmtrac', 'Universal'];
const HP_BANDS = [
  { id: 'under40', label: 'Under 40 HP' },
  { id: '40to55', label: '40 – 55 HP' },
  { id: 'over55', label: '55+ HP' },
];

const inferHp = (title: string): number => {
  const t = title.toLowerCase();
  if (t.includes('245') || t.includes('270') || t.includes('280')) return 27;
  if (t.includes('3036') || t.includes('36')) return 36;
  if (t.includes('735') || t.includes('45') || t.includes('4549') || t.includes('3048')) return 45;
  if (t.includes('744') || t.includes('557') || t.includes('5310') || t.includes('3630')) return 52;
  if (t.includes('605') || t.includes('60') || t.includes('5911') || t.includes('combine') || t.includes('harvester')) return 60;
  return 48;
};

function ShopContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get('tab') === 'parts' ? 'parts' : searchParams.get('tab') === 'tractors' ? 'tractors' : 'all';
  const { products: dbProducts, configured: dbConfigured, loading: dbLoading } = useStoreProducts();

  const sourceTractors = useMemo(() => {
    if (dbConfigured && dbProducts) {
      return dbProducts.filter((p) => p.category === 'tractor').map(dbProductToListing);
    }
    return featuredListings;
  }, [dbConfigured, dbProducts]);

  const sourceParts = useMemo(() => {
    if (dbConfigured && dbProducts) {
      return dbProducts
        .filter((p) => p.category === 'part' || p.category === 'accessory')
        .map(dbProductToPart);
    }
    return spareParts;
  }, [dbConfigured, dbProducts]);

  const [tab, setTab] = useState<'all' | 'tractors' | 'parts'>(initialTab);
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedCondition, setSelectedCondition] = useState<'all' | 'new' | 'used'>('all');
  const [selectedHp, setSelectedHp] = useState<string>('');
  const [selectedPartTypes, setSelectedPartTypes] = useState<PartType[]>([]);
  const [maxPriceLakhs, setMaxPriceLakhs] = useState<string>('');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const toggle = <T,>(arr: T[], setArr: (v: T[]) => void, item: T) => {
    setArr(arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item]);
  };

  const clearAll = () => {
    setQuery('');
    setSelectedBrands([]);
    setSelectedCondition('all');
    setSelectedHp('');
    setSelectedPartTypes([]);
    setMaxPriceLakhs('');
  };

  const filteredTractors = useMemo(() => {
    if (tab === 'parts') return [];
    const q = query.trim().toLowerCase();
    const maxP = maxPriceLakhs ? Number(maxPriceLakhs) * 100000 : Infinity;

    const list = sourceTractors.filter((item) => {
      if (selectedCondition === 'new' && item.condition !== 'New') return false;
      if (selectedCondition === 'used' && item.condition === 'New') return false;
      if (selectedBrands.length && !selectedBrands.some((b) => item.title.toLowerCase().includes(b.toLowerCase()))) return false;
      if (item.price > maxP) return false;
      if (selectedHp) {
        const hp = inferHp(item.title);
        if (selectedHp === 'under40' && hp >= 40) return false;
        if (selectedHp === '40to55' && (hp < 40 || hp > 55)) return false;
        if (selectedHp === 'over55' && hp <= 55) return false;
      }
      if (q && !(item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q) || item.location.toLowerCase().includes(q))) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return 0;
    });
  }, [tab, query, selectedCondition, selectedBrands, maxPriceLakhs, selectedHp, sortBy, sourceTractors]);

  const filteredParts = useMemo(() => {
    if (tab === 'tractors') return [];
    const q = query.trim().toLowerCase();
    const maxP = maxPriceLakhs ? Number(maxPriceLakhs) * 100000 : Infinity;

    const list = sourceParts.filter((item) => {
      if (selectedPartTypes.length && !selectedPartTypes.includes(item.partType)) return false;
      if (selectedBrands.length && !selectedBrands.some((b) => item.brand.toLowerCase().includes(b.toLowerCase()) || item.compatibleModels.some((m) => m.toLowerCase().includes(b.toLowerCase())))) {
        return false;
      }
      if (item.price > maxP) return false;
      if (
        q &&
        !(
          item.name.toLowerCase().includes(q) ||
          item.partType.toLowerCase().includes(q) ||
          item.partNumber.toLowerCase().includes(q) ||
          item.compatibleModels.some((m) => m.toLowerCase().includes(q))
        )
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return 0;
    });
  }, [tab, query, selectedPartTypes, selectedBrands, maxPriceLakhs, sortBy, sourceParts]);

  const totalCount = filteredTractors.length + filteredParts.length;
  const activeCount =
    selectedBrands.length +
    selectedPartTypes.length +
    (selectedCondition !== 'all' ? 1 : 0) +
    (selectedHp ? 1 : 0) +
    (maxPriceLakhs ? 1 : 0);

  return (
    <div className="pt-24 pb-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between gap-4 mb-3">
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#1F5C3A]">
            Shop · Sample Products (Prices in ₹)
          </span>
          <Link
            href="/compare"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-[#1F5C3A] hover:underline"
          >
            <GitCompare className="w-3.5 h-3.5" /> Compare Tractors
          </Link>
        </div>

        <HairlineRule className="mb-6" />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl uppercase tracking-[-0.02em] leading-[0.9] text-[#1C1F1A]">
              Shop <span className="text-[#1F5C3A]">Tractors &amp; Parts.</span>
            </h1>
            <p className="text-sm text-[var(--kb-ink-muted)] mt-2">
              {totalCount} sample items shown · Direct quotes for tractors, test-mode cart for parts.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative sm:w-72">
              <Search className="w-4 h-4 text-[var(--kb-ink-subtle)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tractor, part, SKU..."
                className="w-full pl-10 pr-8 py-2.5 bg-white border border-[var(--kb-line-strong)] focus:border-[#1F5C3A] rounded-md text-sm outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--kb-ink-subtle)]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShowMobileFilters((v) => !v)}
                className="lg:hidden flex-1 px-4 py-2.5 bg-white border border-[var(--kb-line-strong)] rounded-md text-xs font-bold uppercase flex items-center justify-center gap-2"
              >
                <Filter className="w-3.5 h-3.5" /> Filters {activeCount > 0 ? `(${activeCount})` : ''}
              </button>

              <div className="flex-1 sm:flex-none inline-flex items-center gap-2 px-3.5 py-2.5 bg-white border border-[var(--kb-line-strong)] rounded-md">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[var(--kb-ink-subtle)]" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="bg-transparent text-xs font-bold uppercase text-[#1C1F1A] outline-none cursor-pointer"
                >
                  <option value="default">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Shop Section Tabs */}
        <div className="flex items-center gap-2 mt-6 overflow-x-auto scrollbar-hide">
          {[
            { id: 'all' as const, label: 'All Items' },
            { id: 'tractors' as const, label: 'Tractors & Machinery' },
            { id: 'parts' as const, label: 'Spare Parts & Accessories' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`shrink-0 px-5 py-2.5 rounded-md text-xs font-bold uppercase tracking-[0.08em] transition-colors ${
                tab === item.id
                  ? 'bg-[#1F5C3A] text-white'
                  : 'bg-white border border-[var(--kb-line-strong)] text-[#1C1F1A] hover:border-[#1F5C3A]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split */}
      <div className="flex flex-col lg:flex-row gap-8 mt-8">
        {/* Sidebar Filters */}
        <aside className={`w-full lg:w-64 shrink-0 ${showMobileFilters ? 'block' : 'hidden lg:block'}`}>
          <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg p-5 lg:sticky lg:top-24 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--kb-line)]">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] font-semibold">
                Filters
              </span>
              {activeCount > 0 && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="text-xs font-bold text-[#1F5C3A] hover:underline"
                >
                  Clear all
                </button>
              )}
            </div>

            {/* New / Used */}
            {tab !== 'parts' && (
              <div>
                <h3 className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-2.5">
                  Condition (Tractors)
                </h3>
                <div className="grid grid-cols-3 gap-1.5">
                  {(['all', 'new', 'used'] as const).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setSelectedCondition(c)}
                      className={`py-2 rounded-[4px] text-xs font-bold capitalize border transition-colors ${
                        selectedCondition === c
                          ? 'bg-[#1F5C3A] border-[#1F5C3A] text-white'
                          : 'bg-[#F7F5EF] border-[var(--kb-line)] text-[#1C1F1A]'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Horsepower */}
            {tab !== 'parts' && (
              <div className="pt-4 border-t border-[var(--kb-line)]">
                <h3 className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-2.5">
                  Horsepower
                </h3>
                <div className="space-y-1.5">
                  {HP_BANDS.map((band) => (
                    <button
                      key={band.id}
                      type="button"
                      onClick={() => setSelectedHp(selectedHp === band.id ? '' : band.id)}
                      className={`w-full text-left px-3 py-2 rounded-[4px] text-xs font-semibold border transition-colors ${
                        selectedHp === band.id
                          ? 'bg-[#1F5C3A] border-[#1F5C3A] text-white'
                          : 'bg-[#F7F5EF] border-[var(--kb-line)] text-[#1C1F1A] hover:border-[#1F5C3A]'
                      }`}
                    >
                      {band.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Part Type */}
            {tab !== 'tractors' && (
              <div className="pt-4 border-t border-[var(--kb-line)]">
                <h3 className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-2.5">
                  Part Type
                </h3>
                <div className="space-y-1.5">
                  {PART_TYPES.map((pt) => {
                    const active = selectedPartTypes.includes(pt);
                    return (
                      <button
                        key={pt}
                        type="button"
                        onClick={() => toggle(selectedPartTypes, setSelectedPartTypes, pt)}
                        className="w-full flex items-center gap-2.5 py-1 text-left"
                      >
                        <span
                          className={`w-4 h-4 rounded-[3px] border flex items-center justify-center ${
                            active
                              ? 'bg-[#1F5C3A] border-[#1F5C3A] text-white'
                              : 'border-[var(--kb-line-strong)]'
                          }`}
                        >
                          {active && <Check className="w-3 h-3" strokeWidth={3} />}
                        </span>
                        <span className={`text-sm ${active ? 'font-bold text-[#1F5C3A]' : 'text-[var(--kb-ink-muted)]'}`}>
                          {pt}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Max Price */}
            <div className="pt-4 border-t border-[var(--kb-line)]">
              <h3 className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-2.5">
                Max Price (₹)
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { val: '0.1', label: '≤ ₹10k' },
                  { val: '0.5', label: '≤ ₹50k' },
                  { val: '6', label: '≤ ₹6L' },
                  { val: '10', label: '≤ ₹10L' },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => setMaxPriceLakhs(maxPriceLakhs === opt.val ? '' : opt.val)}
                    className={`font-mono-tech text-[11px] font-semibold px-2.5 py-1.5 rounded-[4px] border ${
                      maxPriceLakhs === opt.val
                        ? 'bg-[#1F5C3A] border-[#1F5C3A] text-white'
                        : 'bg-[#F7F5EF] border-[var(--kb-line)] text-[#1C1F1A]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Brands */}
            <div className="pt-4 border-t border-[var(--kb-line)]">
              <h3 className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-2.5">
                Brand
              </h3>
              <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
                {BRANDS.map((brand) => {
                  const active = selectedBrands.includes(brand);
                  return (
                    <button
                      key={brand}
                      type="button"
                      onClick={() => toggle(selectedBrands, setSelectedBrands, brand)}
                      className="w-full flex items-center gap-2.5 py-1 text-left"
                    >
                      <span
                        className={`w-4 h-4 rounded-[3px] border flex items-center justify-center ${
                          active
                            ? 'bg-[#1F5C3A] border-[#1F5C3A] text-white'
                            : 'border-[var(--kb-line-strong)]'
                        }`}
                      >
                        {active && <Check className="w-3 h-3" strokeWidth={3} />}
                      </span>
                      <span className={`text-sm ${active ? 'font-bold text-[#1F5C3A]' : 'text-[var(--kb-ink-muted)]'}`}>
                        {brand}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </aside>

        {/* Results */}
        <div className="flex-1 min-w-0 space-y-12">
          {filteredParts.length > 0 && (
            <section>
              <h2 className="font-display font-bold text-2xl uppercase text-[#1C1F1A] mb-5">
                Spare Parts &amp; Accessories ({filteredParts.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredParts.map((part) => (
                  <PartCard key={part.id} part={part} />
                ))}
              </div>
            </section>
          )}

          {filteredTractors.length > 0 && (
            <section>
              <h2 className="font-display font-bold text-2xl uppercase text-[#1C1F1A] mb-5">
                Tractors &amp; Heavy Machinery ({filteredTractors.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredTractors.map((listing) => (
                  <ListingCard key={listing.id} listing={listing} />
                ))}
              </div>
            </section>
          )}

          {totalCount === 0 && !dbLoading && (
            <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg p-14 text-center">
              <p className="font-display font-bold text-2xl uppercase text-[#1C1F1A] mb-2">
                {dbConfigured && (dbProducts?.length ?? 0) === 0
                  ? 'No Products Published Yet'
                  : 'No Matching Products'}
              </p>
              <p className="text-sm text-[var(--kb-ink-muted)] mb-6">
                {dbConfigured && (dbProducts?.length ?? 0) === 0
                  ? 'The catalog is currently empty. Add products from the Admin Dashboard to display them here.'
                  : 'Try removing one or more filters.'}
              </p>
              {dbConfigured && (dbProducts?.length ?? 0) === 0 ? (
                <Link
                  href="/admin/products"
                  className="inline-flex px-6 py-3 rounded-md bg-[#1F5C3A] text-white text-xs font-bold uppercase tracking-wider"
                >
                  Open Admin Dashboard
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={clearAll}
                  className="px-6 py-3 rounded-md bg-[#1F5C3A] text-white text-xs font-bold uppercase tracking-wider"
                >
                  Reset All Filters
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function BuyPage() {
  return (
    <Suspense fallback={<div className="pt-28 px-6 max-w-[1440px] mx-auto">Loading shop...</div>}>
      <ShopContent />
    </Suspense>
  );
}
