import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { featuredListings } from '@/data';
import { tractorCategories } from '@/data/data';
import ListingCard from '@/components/ui/ListingCard';
import { HairlineRule } from '@/components/motion/MotionPrimitives';

export default async function CategorySlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = tractorCategories.find((c) => c.id.toLowerCase() === slug.toLowerCase());
  const title = cat?.name ?? slug.replace(/-/g, ' ');

  const matching = featuredListings.filter(
    (l) => l.category.toLowerCase() === slug.toLowerCase()
  );
  const displayItems = matching.length > 0 ? matching : featuredListings.slice(0, 8);

  return (
    <div className="pt-24 pb-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto min-h-screen">
      <nav className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--kb-ink-subtle)] mb-5">
        <Link href="/" className="hover:text-[var(--kb-forest)]">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/categories" className="hover:text-[var(--kb-forest)]">
          Categories
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[var(--kb-ink)] font-semibold">{title}</span>
      </nav>

      <HairlineRule className="mb-8" />

      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          {cat?.nameHindi && (
            <p className="font-hindi text-sm font-semibold text-[var(--kb-forest)] mb-2">
              {cat.nameHindi}
            </p>
          )}
          <h1 className="font-display font-extrabold text-5xl sm:text-6xl uppercase tracking-[-0.02em] leading-[0.9] text-[var(--kb-ink)]">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-[var(--kb-ink-muted)] mt-3 max-w-xl">
            {cat?.description ?? `Explore verified ${title.toLowerCase()} listings across India.`}
          </p>
        </div>

        <Link
          href="/buy"
          className="px-5 py-3 rounded-md bg-[var(--kb-forest)] hover:bg-[var(--kb-amber)] text-white text-xs font-bold uppercase tracking-[0.12em] transition-colors self-start md:self-auto"
        >
          Browse All Equipment
        </Link>
      </div>

      {matching.length === 0 && (
        <div className="mb-8 px-4 py-3 rounded-md bg-[var(--kb-recessed)] border border-[var(--kb-line-strong)] text-xs text-[var(--kb-ink-muted)]">
          Showing featured equipment while more <strong>{title}</strong> listings are being indexed.
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
        {displayItems.map((listing) => (
          <ListingCard key={listing.id} listing={listing} compact />
        ))}
      </div>
    </div>
  );
}
