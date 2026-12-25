'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Check, ArrowUpRight } from 'lucide-react';
import { PartProduct } from '@/data/parts';
import { useCart } from '@/context/CartContext';
import { formatPrice, cn } from '@/lib/utils';

interface PartCardProps {
  part: PartProduct;
  className?: string;
}

export function PartCard({ part, className }: PartCardProps) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(part, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  const inStock = part.stock > 0;

  return (
    <article
      className={cn(
        'kb-hairline-card group flex flex-col h-full bg-white border border-[var(--kb-line)] hover:border-[var(--kb-line-strong)] rounded-lg overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(28,31,26,0.08)]',
        className
      )}
    >
      <Link
        href={`/parts/${part.id}`}
        className="relative block aspect-[4/3] bg-[var(--kb-recessed)] overflow-hidden"
      >
        <img
          src={part.image}
          alt={part.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-2.5 left-2.5 font-mono-tech text-[9px] font-semibold uppercase tracking-[0.12em] bg-[#1C1F1A]/85 text-[#F7F5EF] px-2 py-0.5 rounded-[3px]">
          Sample Part
        </span>
        <span
          className={cn(
            'absolute top-2.5 right-2.5 font-mono-tech text-[9px] font-semibold uppercase tracking-[0.1em] px-2 py-0.5 rounded-[3px]',
            inStock
              ? 'bg-[#1F5C3A] text-white'
              : 'bg-[var(--kb-recessed)] text-[var(--kb-ink-muted)]'
          )}
        >
          {inStock ? `${part.stock} in stock` : 'Out of stock'}
        </span>
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1F5C3A]">
            {part.partType}
          </span>
          <span className="font-mono-tech text-[10px] text-[var(--kb-ink-subtle)]">
            {part.partNumber}
          </span>
        </div>

        <Link href={`/parts/${part.id}`} className="group/title">
          <h3 className="text-[15px] font-bold text-[#1C1F1A] leading-snug line-clamp-2 group-hover/title:text-[#1F5C3A] transition-colors">
            {part.name}
          </h3>
        </Link>

        <p className="text-[11px] text-[var(--kb-ink-subtle)] mt-1 line-clamp-1">
          Fits: {part.compatibleModels.slice(0, 2).join(', ')}
          {part.compatibleModels.length > 2 ? ` +${part.compatibleModels.length - 2}` : ''}
        </p>

        <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-[var(--kb-line)]">
          <div>
            <p className="font-mono-tech text-lg font-bold text-[#1C1F1A] leading-none">
              {formatPrice(part.price)}
            </p>
            <p className="text-[10px] text-[var(--kb-ink-subtle)] mt-0.5">Incl. sample GST</p>
          </div>

          <button
            type="button"
            disabled={!inStock}
            onClick={handleAdd}
            className={cn(
              'h-10 px-3.5 rounded-md text-xs font-bold flex items-center gap-1.5 transition-colors shrink-0 disabled:opacity-40',
              added
                ? 'bg-[#1F5C3A] text-white'
                : 'bg-[#1F5C3A] hover:bg-[#16442A] text-white'
            )}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" /> Added
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" /> Add
              </>
            )}
          </button>
        </div>

        <Link
          href={`/parts/${part.id}`}
          className="mt-2.5 text-[11px] font-semibold text-[#1F5C3A] hover:underline inline-flex items-center gap-1 self-start"
        >
          Specs &amp; compatibility <ArrowUpRight className="w-3 h-3" />
        </Link>
      </div>
    </article>
  );
}
