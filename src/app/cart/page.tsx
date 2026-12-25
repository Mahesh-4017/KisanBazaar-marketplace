'use client';

import React from 'react';
import Link from 'next/link';
import { Minus, Plus, Trash2, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import { HairlineFigure } from '@/components/motion/HairlineFigure';
import { HairlineRule } from '@/components/motion/MotionPrimitives';

export default function CartPage() {
  const { items, subtotal, updateQty, removeItem, clearCart } = useCart();

  const shipping = items.length > 0 ? (subtotal >= 5000 ? 0 : 199) : 0;
  const total = subtotal + shipping;

  return (
    <div className="pt-24 pb-24 px-4 sm:px-6 lg:px-8 max-w-[1280px] mx-auto min-h-screen">
      <div className="mb-8">
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#1F5C3A] block mb-2">
          Parts &amp; Accessories Cart
        </span>
        <HairlineRule className="mb-6" />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl uppercase tracking-[-0.02em] text-[#1C1F1A]">
            Your <span className="text-[#1F5C3A]">Cart.</span>
          </h1>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs font-bold text-[var(--kb-ink-subtle)] hover:text-[#1C1F1A] underline"
            >
              Clear cart
            </button>
          )}
        </div>
      </div>

      {items.length === 0 ? (
        <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg p-10 sm:p-16 text-center max-w-2xl mx-auto">
          <div className="max-w-[220px] mx-auto mb-6">
            <HairlineFigure
              variant="cart"
              play
              intensity={0.6}
              label="Empty shopping cart tray illustration"
            />
          </div>
          <h2 className="font-display font-bold text-3xl uppercase text-[#1C1F1A] mb-2">
            Your Parts Cart Is Empty
          </h2>
          <p className="text-sm text-[var(--kb-ink-muted)] max-w-md mx-auto mb-8">
            Browse sample filters, clutch plates, hydraulic pumps, LED work lights, tyres, and canopy kits. Tractors use Quote &amp; Test Drive instead of cart checkout.
          </p>
          <Link
            href="/buy?tab=parts"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-[0.12em] transition-colors"
          >
            Browse Spare Parts <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Items List */}
          <div className="lg:col-span-8 bg-white border border-[var(--kb-line-strong)] rounded-lg divide-y divide-[var(--kb-line)]">
            {items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="p-5 sm:p-6 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center"
              >
                <Link
                  href={`/parts/${product.id}`}
                  className="w-24 h-20 rounded-md overflow-hidden border border-[var(--kb-line)] bg-[var(--kb-recessed)] shrink-0"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#1F5C3A]">
                    {product.partType} · {product.partNumber}
                  </p>
                  <Link href={`/parts/${product.id}`}>
                    <h3 className="font-bold text-base text-[#1C1F1A] hover:text-[#1F5C3A] transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="font-mono-tech text-sm font-bold text-[#1C1F1A] mt-1">
                    {formatPrice(product.price)} each
                  </p>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                  <div className="inline-flex items-center border border-[var(--kb-line-strong)] rounded-md bg-[#F7F5EF]">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => updateQty(product.id, quantity - 1)}
                      className="w-10 h-10 flex items-center justify-center hover:bg-white transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-10 text-center font-mono-tech font-bold text-sm">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => updateQty(product.id, quantity + 1)}
                      className="w-10 h-10 flex items-center justify-center hover:bg-white transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="font-mono-tech font-bold text-base text-[#1C1F1A] min-w-[78px] text-right">
                    {formatPrice(product.price * quantity)}
                  </p>

                  <button
                    type="button"
                    aria-label={`Remove ${product.name}`}
                    onClick={() => removeItem(product.id)}
                    className="p-2 text-[var(--kb-ink-subtle)] hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Box */}
          <div className="lg:col-span-4 bg-white border border-[var(--kb-line-strong)] rounded-lg p-6 lg:sticky lg:top-24">
            <h2 className="font-display font-bold text-2xl uppercase text-[#1C1F1A] mb-5">
              Order Summary
            </h2>

            <div className="space-y-3 text-sm pb-5 mb-5 border-b border-[var(--kb-line)]">
              <div className="flex justify-between">
                <span className="text-[var(--kb-ink-muted)]">Parts Subtotal</span>
                <span className="font-mono-tech font-semibold">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--kb-ink-muted)]">Estimated Delivery</span>
                <span className="font-mono-tech font-semibold">
                  {shipping === 0 ? 'Free' : formatPrice(shipping)}
                </span>
              </div>
              {subtotal < 5000 && (
                <p className="text-[11px] text-[#1F5C3A]">
                  Add {formatPrice(5000 - subtotal)} more for free sample delivery.
                </p>
              )}
            </div>

            <div className="flex justify-between items-baseline mb-6">
              <span className="font-bold text-[#1C1F1A]">Total (₹)</span>
              <span className="font-mono-tech text-2xl font-bold text-[#1C1F1A]">
                {formatPrice(total)}
              </span>
            </div>

            <Link
              href="/checkout"
              className="w-full h-14 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white font-bold text-sm uppercase tracking-[0.1em] flex items-center justify-center gap-2 transition-colors mb-4"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </Link>

            <p className="flex items-start gap-2 text-[11px] text-[var(--kb-ink-muted)] leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#1F5C3A] shrink-0 mt-0.5" />
              Checkout runs in <strong>Test Mode</strong> only. No real payment will be charged.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
