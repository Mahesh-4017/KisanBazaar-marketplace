'use client';

import React, { useState, use } from 'react';
import Link from 'next/link';
import {
  ChevronRight,
  ShoppingCart,
  Check,
  Minus,
  Plus,
  CheckCircle2,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { spareParts } from '@/data/parts';
import { useCart } from '@/context/CartContext';
import { PartCard } from '@/components/ui/PartCard';
import { formatPrice } from '@/lib/utils';
import { HairlineRule } from '@/components/motion/MotionPrimitives';

export default function PartDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const part = spareParts.find((p) => p.id === id) ?? spareParts[0];
  const { addItem } = useCart();

  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem(part, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const related = spareParts.filter((p) => p.id !== part.id).slice(0, 4);

  return (
    <div className="pt-24 pb-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto min-h-screen">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--kb-ink-subtle)] mb-5 overflow-x-auto whitespace-nowrap">
        <Link href="/" className="hover:text-[#1F5C3A]">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <Link href="/buy?tab=parts" className="hover:text-[#1F5C3A]">
          Parts &amp; Accessories
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <span className="text-[#1C1F1A] font-semibold truncate">{part.name}</span>
      </nav>

      <HairlineRule className="mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-20">
        {/* Left: Product Visual & Specs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative aspect-[4/3] bg-white border border-[var(--kb-line-strong)] rounded-lg overflow-hidden">
            <img src={part.image} alt={part.name} className="w-full h-full object-cover" />
            <span className="absolute top-4 left-4 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] bg-[#1C1F1A]/85 text-[#F7F5EF] px-2.5 py-1 rounded-[4px]">
              Sample Product
            </span>
          </div>

          {/* Compatible Tractor Models */}
          <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg p-6">
            <h2 className="font-display font-bold text-2xl uppercase text-[#1C1F1A] mb-4">
              Compatible Tractor Models
            </h2>
            <div className="flex flex-wrap gap-2">
              {part.compatibleModels.map((model) => (
                <span
                  key={model}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#F7F5EF] border border-[var(--kb-line-strong)] text-[#1C1F1A] px-3 py-2 rounded-md"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1F5C3A]" />
                  {model}
                </span>
              ))}
            </div>
          </div>

          {/* Specifications Table */}
          <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-[var(--kb-line)] flex items-center justify-between">
              <h2 className="font-display font-bold text-2xl uppercase text-[#1C1F1A]">
                Specifications
              </h2>
              <span className="font-mono-tech text-[11px] text-[var(--kb-ink-subtle)]">
                SKU: {part.partNumber}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[var(--kb-line)]">
              <div className="bg-white p-4">
                <p className="font-mono-tech text-[10px] uppercase text-[var(--kb-ink-subtle)]">
                  Brand / Fit
                </p>
                <p className="font-bold text-sm text-[#1C1F1A] mt-1">{part.brand}</p>
              </div>
              <div className="bg-white p-4">
                <p className="font-mono-tech text-[10px] uppercase text-[var(--kb-ink-subtle)]">
                  Part Type
                </p>
                <p className="font-bold text-sm text-[#1C1F1A] mt-1">{part.partType}</p>
              </div>
              {part.specs.map((spec) => (
                <div key={spec.label} className="bg-white p-4">
                  <p className="font-mono-tech text-[10px] uppercase text-[var(--kb-ink-subtle)]">
                    {spec.label}
                  </p>
                  <p className="font-bold text-sm text-[#1C1F1A] mt-1">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Sticky Add to Cart Box */}
        <div className="lg:col-span-5">
          <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg p-6 sm:p-8 lg:sticky lg:top-24">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#1F5C3A] font-semibold block mb-2">
              {part.partType} · {part.partNumber}
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-[-0.02em] leading-[0.95] text-[#1C1F1A]">
              {part.name}
            </h1>
            <p className="font-hindi text-sm text-[var(--kb-ink-subtle)] mt-1.5">
              {part.nameHindi}
            </p>

            <div className="my-6 py-5 border-y border-[var(--kb-line)] flex items-end justify-between gap-4">
              <div>
                <p className="font-mono-tech text-3xl font-bold text-[#1C1F1A] leading-none">
                  {formatPrice(part.price)}
                </p>
                <p className="text-xs text-[var(--kb-ink-subtle)] mt-1">
                  Sample price in ₹ · Test checkout only
                </p>
              </div>
              <span className="font-mono-tech text-xs font-semibold text-[#1F5C3A] bg-[#F7F5EF] border border-[var(--kb-line-strong)] px-3 py-1 rounded-[4px]">
                {part.stock} in stock
              </span>
            </div>

            <p className="text-sm text-[var(--kb-ink-muted)] leading-relaxed mb-6">
              {part.description}
            </p>

            {/* Quantity Stepper */}
            <div className="flex items-center justify-between gap-4 mb-5">
              <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[var(--kb-ink-subtle)]">
                Quantity
              </span>
              <div className="inline-flex items-center border border-[var(--kb-line-strong)] rounded-md bg-[#F7F5EF]">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-11 h-11 flex items-center justify-center text-[#1C1F1A] hover:bg-white transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-mono-tech font-bold text-sm text-[#1C1F1A]">
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => Math.min(part.stock, q + 1))}
                  className="w-11 h-11 flex items-center justify-center text-[#1C1F1A] hover:bg-white transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Primary Harvest Yellow Buy Button */}
            <button
              type="button"
              onClick={handleAddToCart}
              className="w-full h-14 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white font-bold text-sm uppercase tracking-[0.1em] flex items-center justify-center gap-2 transition-colors mb-3"
            >
              {added ? (
                <>
                  <Check className="w-5 h-5" /> Added to Cart
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" /> Add to Cart — {formatPrice(part.price * qty)}
                </>
              )}
            </button>

            <Link
              href="/cart"
              className="w-full h-12 rounded-md border border-[#1F5C3A] text-[#1F5C3A] hover:bg-[#1F5C3A] hover:text-white font-bold text-xs uppercase tracking-[0.12em] flex items-center justify-center transition-colors"
            >
              Go to Cart &amp; Checkout
            </Link>

            <div className="mt-6 pt-5 border-t border-[var(--kb-line)] space-y-2.5 text-xs text-[var(--kb-ink-muted)]">
              <p className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#1F5C3A] shrink-0" />
                Verify tractor model compatibility above before ordering.
              </p>
              <p className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#1F5C3A] shrink-0" />
                Dispatch &amp; payment flow shown in test mode only.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* More Parts */}
      <section>
        <div className="flex items-end justify-between gap-4 pb-5 mb-8 border-b border-[var(--kb-line)]">
          <h2 className="font-display font-extrabold text-3xl uppercase text-[#1C1F1A]">
            More Spare Parts
          </h2>
          <Link href="/buy?tab=parts" className="text-xs font-bold uppercase text-[#1F5C3A] hover:underline">
            View All Parts →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {related.map((p) => (
            <PartCard key={p.id} part={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
