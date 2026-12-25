'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Plot } from '@lucasmarkes/hairline/react';
import {
  Plus,
  X,
  ArrowUpRight,
  CheckCircle2,
  Search,
  MessageSquare,
  SlidersHorizontal,
  Trophy,
  Gauge,
  Clock,
  IndianRupee,
} from 'lucide-react';
import { featuredListings } from '@/data';
import { formatPrice } from '@/lib/utils';
import { HairlineRule, KB_EASE } from '@/components/motion/MotionPrimitives';

const hairlineVars = {
  '--hairline-plate': '#FFFFFF',
  '--hairline-hi': '#1F5C3A',
  '--hairline-edge': 'rgba(28, 31, 26, 0.5)',
  '--hairline-mid': 'rgba(31, 92, 58, 0.25)',
  '--hairline-lo': 'rgba(28, 31, 26, 0.1)',
  '--hairline-stroke': '0.95',
} as React.CSSProperties;

function CompareContent() {
  const prefersReduced = useReducedMotion();
  const searchParams = useSearchParams();
  const addId = searchParams.get('add');

  const defaultIds =
    addId && featuredListings.some((l) => l.id === addId)
      ? Array.from(new Set([addId, '1', '2'])).slice(0, 3)
      : ['1', '2', '3'];

  const [selectedIds, setSelectedIds] = useState<string[]>(defaultIds);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerQuery, setPickerQuery] = useState('');
  const [diffsOnly, setDiffsOnly] = useState(false);

  const items = selectedIds
    .map((id) => featuredListings.find((l) => l.id === id))
    .filter((x): x is (typeof featuredListings)[number] => Boolean(x));

  const lowestPrice = items.length ? Math.min(...items.map((i) => i.price)) : 0;
  const maxPrice = items.length ? Math.max(...items.map((i) => i.price)) : 1;
  const newestYear = items.length ? Math.max(...items.map((i) => i.year)) : 0;
  const lowestHours = items.length
    ? Math.min(...items.map((i) => i.hoursUsed ?? Infinity))
    : 0;
  const maxHours = items.length
    ? Math.max(...items.map((i) => i.hoursUsed ?? 0), 1)
    : 1;
  const maxHp = items.length
    ? Math.max(...items.map((i) => i.horsepower ?? 0), 0)
    : 0;

  const bestValueItem = items.find((i) => i.price === lowestPrice);
  const leastUsedItem = items.find((i) => (i.hoursUsed ?? Infinity) === lowestHours);
  const newestItem = items.find((i) => i.year === newestYear);

  const removeItem = (id: string) =>
    setSelectedIds((prev) => prev.filter((x) => x !== id));

  const addItem = (id: string) => {
    if (selectedIds.length >= 3 || selectedIds.includes(id)) return;
    setSelectedIds((prev) => [...prev, id]);
    setPickerOpen(false);
    setPickerQuery('');
  };

  const availableToAdd = featuredListings.filter((l) => {
    if (selectedIds.includes(l.id)) return false;
    const q = pickerQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      l.title.toLowerCase().includes(q) ||
      (l.brand ?? '').toLowerCase().includes(q) ||
      l.category.toLowerCase().includes(q)
    );
  });

  const allSame = (values: (string | number | undefined)[]) =>
    new Set(values.map((v) => String(v ?? ''))).size <= 1;

  const rows = [
    {
      key: 'price',
      label: 'Sample Price',
      diff: !allSame(items.map((i) => i.price)),
      render: (item: (typeof items)[number]) => {
        const isBest = item.price === lowestPrice && items.length > 1;
        const pct = Math.max(18, (item.price / maxPrice) * 100);
        return (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`font-mono-tech text-base font-bold ${
                  isBest ? 'text-[#1F5C3A]' : 'text-[#1C1F1A]'
                }`}
              >
                {formatPrice(item.price)}
              </span>
              {isBest && (
                <span className="inline-flex items-center gap-1 font-mono-tech text-[9px] font-bold uppercase tracking-[0.1em] bg-[#1F5C3A]/12 text-[#1F5C3A] px-2 py-0.5 rounded-full">
                  <CheckCircle2 className="w-3 h-3" /> Lowest
                </span>
              )}
            </div>
            <div className="h-1.5 w-full bg-[#ECE8DC] rounded-full overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: pct / 100 }}
                transition={{ duration: 0.6, ease: KB_EASE }}
                style={{ transformOrigin: 'left center' }}
                className={`h-full rounded-full ${
                  isBest ? 'bg-[#1F5C3A]' : 'bg-[#1C1F1A]/35'
                }`}
              />
            </div>
          </div>
        );
      },
    },
    ...(maxHp > 0
      ? [
          {
            key: 'hp',
            label: 'Engine Output',
            diff: !allSame(items.map((i) => i.horsepower)),
            render: (item: (typeof items)[number]) => {
              const hp = item.horsepower ?? 0;
              const isBest = hp === maxHp && hp > 0 && items.length > 1;
              const pct = hp > 0 ? Math.max(18, (hp / maxHp) * 100) : 0;
              return (
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`font-mono-tech font-bold ${
                        isBest ? 'text-[#1F5C3A]' : 'text-[#1C1F1A]'
                      }`}
                    >
                      {hp > 0 ? `${hp} HP` : '—'}
                    </span>
                    {isBest && (
                      <span className="inline-flex items-center gap-1 font-mono-tech text-[9px] font-bold uppercase tracking-[0.1em] bg-[#1F5C3A]/12 text-[#1F5C3A] px-2 py-0.5 rounded-full">
                        Top HP
                      </span>
                    )}
                  </div>
                  {hp > 0 && (
                    <div className="h-1.5 w-full bg-[#ECE8DC] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: pct / 100 }}
                        transition={{ duration: 0.6, ease: KB_EASE }}
                        style={{ transformOrigin: 'left center' }}
                        className={`h-full rounded-full ${
                          isBest ? 'bg-[#1F5C3A]' : 'bg-[#1C1F1A]/35'
                        }`}
                      />
                    </div>
                  )}
                </div>
              );
            },
          },
        ]
      : []),
    {
      key: 'year',
      label: 'Model Year',
      diff: !allSame(items.map((i) => i.year)),
      render: (item: (typeof items)[number]) => {
        const isBest = item.year === newestYear && items.length > 1;
        return (
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`font-mono-tech font-bold ${
                isBest ? 'text-[#1F5C3A]' : 'text-[#1C1F1A]'
              }`}
            >
              {item.year}
            </span>
            {isBest && (
              <span className="font-mono-tech text-[9px] font-bold uppercase tracking-[0.1em] bg-[#1F5C3A]/12 text-[#1F5C3A] px-2 py-0.5 rounded-full">
                Newest
              </span>
            )}
          </div>
        );
      },
    },
    {
      key: 'hours',
      label: 'Hours Run',
      diff: !allSame(items.map((i) => i.hoursUsed ?? 0)),
      render: (item: (typeof items)[number]) => {
        const hrs = item.hoursUsed ?? 0;
        const isBest = hrs === lowestHours && items.length > 1;
        const pct = Math.max(10, (hrs / maxHours) * 100);
        return (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`font-mono-tech ${
                  isBest ? 'text-[#1F5C3A] font-bold' : 'text-[#1C1F1A]'
                }`}
              >
                {hrs.toLocaleString('en-IN')} hrs
              </span>
              {isBest && (
                <span className="font-mono-tech text-[9px] font-bold uppercase tracking-[0.1em] bg-[#1F5C3A]/12 text-[#1F5C3A] px-2 py-0.5 rounded-full">
                  Lowest
                </span>
              )}
            </div>
            <div className="h-1.5 w-full bg-[#ECE8DC] rounded-full overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: pct / 100 }}
                transition={{ duration: 0.6, ease: KB_EASE }}
                style={{ transformOrigin: 'left center' }}
                className={`h-full rounded-full ${
                  isBest ? 'bg-[#1F5C3A]' : 'bg-[#1C1F1A]/35'
                }`}
              />
            </div>
          </div>
        );
      },
    },
    {
      key: 'brand',
      label: 'Brand',
      diff: !allSame(items.map((i) => i.brand)),
      render: (item: (typeof items)[number]) => (
        <span className="font-bold text-[#1C1F1A]">{item.brand || '—'}</span>
      ),
    },
    {
      key: 'condition',
      label: 'Condition',
      diff: !allSame(items.map((i) => i.condition)),
      render: (item: (typeof items)[number]) => (
        <span className="inline-flex items-center px-2.5 py-1 rounded bg-[#F7F5EF] border border-[var(--kb-line-strong)] text-xs font-bold text-[#1C1F1A]">
          {item.condition}
        </span>
      ),
    },
    {
      key: 'location',
      label: 'Location',
      diff: !allSame(items.map((i) => i.location)),
      render: (item: (typeof items)[number]) => (
        <span className="text-[var(--kb-ink-muted)] text-xs font-medium">
          {item.location}
        </span>
      ),
    },
  ].filter((row) => !diffsOnly || row.diff);

  return (
    <div className="pt-24 pb-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto min-h-screen">
      {/* Header Band with Live Hairline Plot */}
      <div
        style={hairlineVars}
        className="mb-8 bg-white border border-[var(--kb-line-strong)] rounded-2xl p-6 sm:p-10 relative overflow-hidden"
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
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1F5C3A] block mb-3">
              Side-By-Side Specification Lab · Sample Catalog
            </span>
            <HairlineRule className="mb-6" />
            <motion.h1
              initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: KB_EASE }}
              className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl uppercase tracking-[-0.025em] leading-[0.9] text-[#1C1F1A]"
            >
              Compare <span className="text-[#1F5C3A]">Tractors.</span>
            </motion.h1>
            <p className="text-sm sm:text-base text-[var(--kb-ink-muted)] mt-3 max-w-xl">
              Line up to 3 machines side by side across sample price, engine power, running hours, year, and condition.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center lg:items-end">
            <div className="w-44 sm:w-52 rounded-xl border border-[var(--kb-line)] bg-white overflow-hidden shadow-sm">
              <Plot
                theme="light"
                play
                intensity={0.74}
                label="Interactive bar plot representing side by side tractor comparison"
              />
            </div>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6A7066] mt-2">
              {items.length} / 3 slots filled
            </span>
          </div>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <label className="inline-flex items-center gap-2.5 bg-white border border-[var(--kb-line-strong)] rounded-lg px-4 py-2.5 cursor-pointer hover:border-[#1F5C3A] transition-colors">
          <input
            type="checkbox"
            checked={diffsOnly}
            onChange={(e) => setDiffsOnly(e.target.checked)}
            className="w-4 h-4 accent-[#1F5C3A]"
          />
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#1F5C3A]" />
          <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#1C1F1A]">
            Highlight Differences Only
          </span>
        </label>

        {selectedIds.length < 3 && (
          <button
            type="button"
            onClick={() => setPickerOpen((v) => !v)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-[0.12em] transition-colors"
          >
            <Plus className="w-4 h-4" /> Add Machine
          </button>
        )}
      </div>

      {/* Animated Picker Drawer */}
      <AnimatePresence>
        {pickerOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -8 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -8 }}
            transition={{ duration: 0.3, ease: KB_EASE }}
            className="overflow-hidden mb-8"
          >
            <div className="bg-white border border-[#1F5C3A]/40 rounded-xl p-5 shadow-lg shadow-[#1F5C3A]/8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.16em] text-[#1F5C3A]">
                  Select Equipment To Add ({3 - selectedIds.length} slot left)
                </span>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-[var(--kb-ink-subtle)] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      value={pickerQuery}
                      onChange={(e) => setPickerQuery(e.target.value)}
                      placeholder="Filter model or brand..."
                      className="pl-8 pr-3 py-1.5 text-xs bg-[#F7F5EF] border border-[var(--kb-line-strong)] focus:border-[#1F5C3A] rounded-md outline-none"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setPickerOpen(false)}
                    aria-label="Close picker"
                    className="w-8 h-8 rounded-md border border-[var(--kb-line)] flex items-center justify-center text-[var(--kb-ink-subtle)] hover:text-[#1C1F1A]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-h-64 overflow-y-auto">
                {availableToAdd.slice(0, 12).map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => addItem(l.id)}
                    className="text-left p-3 rounded-lg border border-[var(--kb-line)] hover:border-[#1F5C3A] hover:bg-[#F7F5EF] transition-colors flex items-center gap-3 group"
                  >
                    <img
                      src={l.image}
                      alt={l.title}
                      className="w-12 h-12 rounded-md object-cover shrink-0 bg-[#ECE8DC]"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#1C1F1A] group-hover:text-[#1F5C3A] truncate">
                        {l.title}
                      </p>
                      <p className="font-mono-tech text-[11px] font-semibold text-[#1F5C3A]">
                        {formatPrice(l.price)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Machine Visual Slots */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <AnimatePresence mode="popLayout">
          {items.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.3, ease: KB_EASE }}
              className="bg-white border border-[var(--kb-line-strong)] rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] bg-gradient-to-br from-white via-[#F7F5EF] to-[#ECE8DC] p-3 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-contain drop-shadow-sm"
                  />
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.title}`}
                    className="absolute top-3 right-3 w-8 h-8 rounded-md bg-white/95 border border-[var(--kb-line-strong)] text-[#1C1F1A] hover:bg-[#151C17] hover:text-white flex items-center justify-center transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <span className="absolute top-3 left-3 font-mono-tech text-[9px] font-bold uppercase tracking-[0.14em] bg-[#151C17]/85 text-[#56B87F] px-2.5 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>
                <div className="p-4">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#6A7066]">
                    {item.brand || 'Sample'} · {item.year}
                  </p>
                  <h2 className="font-display font-extrabold text-2xl uppercase tracking-tight text-[#1C1F1A] mt-0.5 leading-tight">
                    {item.title}
                  </h2>
                </div>
              </div>

              <div className="px-4 pb-4 flex items-center gap-2">
                <Link
                  href={`/listing/${item.id}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-[0.08em] transition-colors"
                >
                  Inspect <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href={`/dashboard/messages?listing=${encodeURIComponent(item.id)}&item=${encodeURIComponent(item.title)}`}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-md border border-[var(--kb-line-strong)] hover:border-[#1F5C3A] bg-[#F7F5EF] text-[#1C1F1A] text-xs font-bold transition-colors"
                  title="Private In-Site Chat"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#1F5C3A]" />
                  Chat
                </Link>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {selectedIds.length < 3 && (
          <button
            type="button"
            onClick={() => setPickerOpen(true)}
            className="min-h-[260px] rounded-xl border-2 border-dashed border-[var(--kb-line-strong)] hover:border-[#1F5C3A] bg-white/60 hover:bg-white flex flex-col items-center justify-center gap-2 text-[#5C6358] hover:text-[#1F5C3A] transition-colors p-6"
          >
            <div className="w-12 h-12 rounded-full border border-current flex items-center justify-center">
              <Plus className="w-5 h-5" />
            </div>
            <span className="font-display font-bold text-xl uppercase">
              Add Machine
            </span>
            <span className="text-xs">Compare up to 3 models side by side</span>
          </button>
        )}
      </div>

      {/* Animated Spec Comparison Matrix */}
      {items.length > 0 && (
        <div className="overflow-x-auto bg-white border border-[var(--kb-line-strong)] rounded-xl mb-8">
          <table className="w-full min-w-[640px] border-collapse">
            <thead>
              <tr className="border-b border-[var(--kb-line-strong)] bg-[#F7F5EF]">
                <th className="w-44 p-4 text-left font-mono-tech text-[10px] font-bold uppercase tracking-[0.16em] text-[#5C6358]">
                  Specification
                </th>
                {items.map((item) => (
                  <th
                    key={item.id}
                    className="p-4 text-left border-l border-[var(--kb-line)] font-display font-bold text-lg uppercase text-[#1C1F1A]"
                  >
                    {item.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--kb-line)] text-sm">
              {rows.map((row) => (
                <tr key={row.key} className="hover:bg-[#F7F5EF]/50 transition-colors">
                  <td className="p-4 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C6358] bg-[#F7F5EF]/60">
                    {row.label}
                  </td>
                  {items.map((item) => (
                    <td
                      key={item.id}
                      className="p-4 border-l border-[var(--kb-line)] align-middle"
                    >
                      {row.render(item)}
                    </td>
                  ))}
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td
                    colSpan={items.length + 1}
                    className="p-8 text-center text-sm text-[var(--kb-ink-muted)]"
                  >
                    All selected machines share identical specs for these fields.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Verdict Summary Strip */}
      {items.length >= 2 && (
        <div className="bg-[#151C17] border border-[#2D3B31] rounded-2xl p-6 sm:p-8 text-white">
          <div className="flex items-center gap-2 mb-5">
            <Trophy className="w-4 h-4 text-[#56B87F]" />
            <span className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.18em] text-[#56B87F]">
              Comparison Snapshot
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {bestValueItem && (
              <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#9BB0A1] flex items-center gap-1.5 mb-1">
                  <IndianRupee className="w-3.5 h-3.5 text-[#56B87F]" /> Lowest Sample Price
                </p>
                <p className="font-display font-bold text-xl uppercase leading-tight">
                  {bestValueItem.title}
                </p>
                <p className="font-mono-tech text-sm font-bold text-[#56B87F] mt-1">
                  {formatPrice(bestValueItem.price)}
                </p>
              </div>
            )}
            {leastUsedItem && (
              <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#9BB0A1] flex items-center gap-1.5 mb-1">
                  <Clock className="w-3.5 h-3.5 text-[#56B87F]" /> Lowest Hours Run
                </p>
                <p className="font-display font-bold text-xl uppercase leading-tight">
                  {leastUsedItem.title}
                </p>
                <p className="font-mono-tech text-sm font-bold text-[#56B87F] mt-1">
                  {(leastUsedItem.hoursUsed ?? 0).toLocaleString('en-IN')} hrs
                </p>
              </div>
            )}
            {newestItem && (
              <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#9BB0A1] flex items-center gap-1.5 mb-1">
                  <Gauge className="w-3.5 h-3.5 text-[#56B87F]" /> Newest Model Year
                </p>
                <p className="font-display font-bold text-xl uppercase leading-tight">
                  {newestItem.title}
                </p>
                <p className="font-mono-tech text-sm font-bold text-[#56B87F] mt-1">
                  {newestItem.year}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ComparePage() {
  return (
    <Suspense
      fallback={
        <div className="pt-28 px-6 max-w-[1440px] mx-auto font-mono-tech text-xs uppercase tracking-[0.16em] text-[#6A7066]">
          Loading comparison...
        </div>
      }
    >
      <CompareContent />
    </Suspense>
  );
}
