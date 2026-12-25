'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Basket } from '@lucasmarkes/hairline/react';
import { ArrowRight, Plus, Wrench } from 'lucide-react';
import { spareParts } from '@/data/parts';
import { PartCard } from '@/components/ui/PartCard';
import {
  SectionHeader,
  StaggerGroup,
  StaggerItem,
  KB_EASE,
} from '@/components/motion/MotionPrimitives';
import { useStoreProducts, dbProductToPart } from '@/hooks/useStoreProducts';
import { useLanguage } from '@/context/LanguageContext';

const hairlinePartsVars = {
  '--hairline-plate': '#F7F5EF',
  '--hairline-hi': '#1F5C3A',
  '--hairline-edge': 'rgba(28, 31, 26, 0.5)',
  '--hairline-mid': 'rgba(31, 92, 58, 0.25)',
  '--hairline-lo': 'rgba(28, 31, 26, 0.1)',
  '--hairline-stroke': '0.95',
} as React.CSSProperties;

export default function PopularParts() {
  const { t } = useLanguage();
  const { products: dbProducts, configured: dbConfigured, loading } = useStoreProducts();

  const items =
    dbConfigured && dbProducts
      ? dbProducts
          .filter((p) => p.category === 'part' || p.category === 'accessory')
          .map(dbProductToPart)
      : spareParts;

  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto">
      <SectionHeader
        index="04"
        eyebrow={t.sections.partsEyebrow}
        title={t.sections.partsTitle}
        accent={t.sections.partsAccent}
        subtitle={t.sections.partsSubtitle}
        action={
          <Link
            href="/buy?tab=parts"
            className="kb-underline text-xs font-bold uppercase tracking-[0.14em] text-[#1F5C3A] inline-flex items-center gap-1.5"
          >
            {t.sections.shopAllParts} <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        }
      />

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="rounded-lg border border-[var(--kb-line)] bg-white p-4 space-y-3 animate-pulse"
            >
              <div className="aspect-[4/3] rounded-md bg-[#ECE8DC]" />
              <div className="h-4 w-3/4 rounded bg-[#ECE8DC]" />
              <div className="h-3 w-1/2 rounded bg-[#ECE8DC]" />
              <div className="h-9 w-full rounded bg-[#ECE8DC]" />
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: KB_EASE }}
          style={hairlinePartsVars}
          className="bg-white border border-[var(--kb-line-strong)] rounded-xl p-8 sm:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
        >
          <div className="md:col-span-4 max-w-[240px] mx-auto w-full rounded-lg border border-[var(--kb-line)] bg-[#F7F5EF] overflow-hidden">
            <Basket
              theme="light"
              play
              intensity={0.72}
              label="Empty wire basket representing no published spare parts yet"
            />
          </div>

          <div className="md:col-span-8 text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#1F5C3A] bg-[#1F5C3A]/10 px-3 py-1 rounded-full mb-3">
              <Wrench className="w-3.5 h-3.5" /> Spare Parts &amp; Accessories
            </span>
            <h3 className="font-display font-extrabold text-3xl uppercase text-[#1C1F1A] mb-2">
              {t.sections.emptyPartsTitle}
            </h3>
            <p className="text-sm text-[var(--kb-ink-muted)] max-w-lg mb-6">
              {t.sections.emptyPartsDesc} Add filters, clutch assemblies, hydraulic pumps, lights, or tyres from the Admin Dashboard with category set to <strong>part</strong> or <strong>accessory</strong>.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              <Link
                href="/admin/products"
                className="inline-flex items-center gap-2 bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-[0.12em] px-5 py-3 rounded-md transition-colors"
              >
                <Plus className="w-4 h-4" /> Add Parts in Admin
              </Link>
              <Link
                href="/buy"
                className="inline-flex items-center gap-2 border border-[var(--kb-line-strong)] hover:border-[#1F5C3A] bg-[#F7F5EF] text-[#1C1F1A] text-xs font-bold uppercase tracking-[0.12em] px-5 py-3 rounded-md transition-colors"
              >
                Browse Shop <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      ) : (
        <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.slice(0, 8).map((part) => (
            <StaggerItem key={part.id}>
              <PartCard part={part} />
            </StaggerItem>
          ))}
        </StaggerGroup>
      )}
    </section>
  );
}
