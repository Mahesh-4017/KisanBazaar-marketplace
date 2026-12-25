'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import * as LucideIcons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { tractorCategories } from '@/data/data';
import { SectionHeader, KB_EASE } from '@/components/motion/MotionPrimitives';

const getLucideIcon = (iconName: string) => {
  const formattedName = (iconName.charAt(0).toUpperCase() +
    iconName.slice(1)) as keyof typeof LucideIcons;
  return (LucideIcons[formattedName] ??
    LucideIcons.Package) as React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

const CategoriesShowcase = () => {
  const [activeId, setActiveId] = useState<string>(tractorCategories[0]?.id ?? 'tractors');
  const activeCategory =
    tractorCategories.find((c) => c.id === activeId) ?? tractorCategories[0];
  const ActiveIcon = getLucideIcon(activeCategory.icon);

  return (
    <section className="relative bg-[var(--kb-obsidian)] text-[#F6F5F1] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="kb-grid-dark absolute inset-0 opacity-50 pointer-events-none" />

      <div className="relative max-w-[1440px] mx-auto">
        <SectionHeader
          dark
          index="05"
          eyebrow="Interactive Directory"
          title="Machinery"
          accent="Index."
          subtitle="Select any equipment category to inspect inventory depth and jump directly into filtered listings."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Compact Directory Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-px bg-[var(--kb-obsidian-line)] border border-[var(--kb-obsidian-line)] rounded-lg overflow-hidden">
            {tractorCategories.map((cat) => {
              const Icon = getLucideIcon(cat.icon);
              const isActive = cat.id === activeId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveId(cat.id)}
                  className={`group relative text-left p-4 sm:p-5 transition-colors flex flex-col gap-3 ${
                    isActive
                      ? 'bg-[#1A2A22] text-white'
                      : 'bg-[var(--kb-obsidian-soft)] hover:bg-[#1A2A22]/70 text-[#CBD7D0]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="kb-orb-active-bar"
                      transition={{ duration: 0.25, ease: KB_EASE }}
                      className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--kb-amber)]"
                    />
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <Icon
                      className={`w-4 h-4 transition-colors ${
                        isActive ? 'text-[#56B87F]' : 'text-[#7F948A] group-hover:text-white'
                      }`}
                      strokeWidth={1.8}
                    />
                    {isActive && <Check className="w-3.5 h-3.5 text-[#6EE7B7]" />}
                  </div>
                  <div>
                    <p className="text-sm font-bold leading-snug text-white">{cat.name}</p>
                    <p className="font-hindi text-[11px] text-[#8DA196] mt-0.5">{cat.nameHindi}</p>
                  </div>
                  <p className="font-mono-tech text-[10px] text-[#56B87F] mt-auto">
                    {cat.count.toLocaleString('en-IN')}+ units
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Active Spec Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: KB_EASE }}
                className="bg-[var(--kb-obsidian-soft)] border border-[var(--kb-obsidian-line)] rounded-lg p-7 sm:p-8"
              >
                <div className="flex items-center justify-between gap-4 pb-6 mb-6 border-b border-[var(--kb-obsidian-line)]">
                  <div className="w-12 h-12 rounded-md border border-[var(--kb-obsidian-line)] bg-[#0E1612] flex items-center justify-center text-[#56B87F]">
                    <ActiveIcon className="w-6 h-6" strokeWidth={1.7} />
                  </div>
                  {activeCategory.tag && (
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-[4px] bg-[var(--kb-amber)] text-white font-semibold">
                      {activeCategory.tag}
                    </span>
                  )}
                </div>

                <p className="font-hindi text-sm text-[#56B87F] mb-1">
                  {activeCategory.nameHindi}
                </p>
                <h3 className="font-display font-extrabold text-4xl uppercase tracking-[-0.02em] text-white leading-none mb-3">
                  {activeCategory.name}
                </h3>
                <p className="text-sm text-[#A6B7AE] leading-relaxed mb-8">
                  {activeCategory.description}
                </p>

                <div className="grid grid-cols-2 gap-4 pb-8 mb-8 border-b border-[var(--kb-obsidian-line)]">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#7D9388]">
                      Live Inventory
                    </p>
                    <p className="font-display font-bold text-3xl text-white mt-1">
                      {activeCategory.count.toLocaleString('en-IN')}+
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#7D9388]">
                      Avg. Verification
                    </p>
                    <p className="font-display font-bold text-3xl text-[#6EE7B7] mt-1">
                      100%
                    </p>
                  </div>
                </div>

                <Link
                  href={`/category/${activeCategory.id}`}
                  className="group w-full inline-flex items-center justify-center gap-2.5 bg-[var(--kb-amber)] hover:bg-[var(--kb-amber-deep)] text-white font-bold text-xs uppercase tracking-[0.14em] px-6 py-4 rounded-md transition-colors"
                >
                  <span>Browse {activeCategory.name}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategoriesShowcase;
