'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Listing } from '@/types';
import { formatPrice, cn } from '@/lib/utils';
import { MapPin, Calendar, Clock, Heart, ArrowUpRight, GitCompare, ShieldCheck, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import { KB_EASE } from '@/components/motion/MotionPrimitives';

interface ListingCardProps {
  listing: Listing;
  featured?: boolean;
  compact?: boolean;
  imageOnly?: boolean;
  infoOnly?: boolean;
  imageClassName?: string;
  className?: string;
}

const conditionStyle: Record<string, string> = {
  New: 'bg-[var(--kb-forest)] text-white',
  Excellent: 'bg-[#1F7A52] text-white',
  Good: 'bg-[#F6F5F1] text-[var(--kb-ink)] border border-[var(--kb-line-strong)]',
  Fair: 'bg-[#8A3B12] text-white',
};

const ListingCard: React.FC<ListingCardProps> = ({
  listing,
  featured = false,
  compact = false,
  imageOnly = false,
  infoOnly = false,
  imageClassName,
  className,
}) => {
  const [liked, setLiked] = useState(false);

  if (imageOnly) {
    return (
      <img
        src={listing.image}
        alt={listing.title}
        className={cn(
          'w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105',
          imageClassName
        )}
      />
    );
  }

  if (infoOnly) {
    return (
      <div className={cn('flex flex-col h-full', className)}>
        <p className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--kb-forest)] mb-1">
          {listing.category}
        </p>
        <h3 className="text-sm font-bold text-[var(--kb-ink)] leading-snug line-clamp-2 group-hover:text-[var(--kb-forest)] transition-colors">
          {listing.title}
        </h3>
        <p className="font-hindi text-[11px] text-[var(--kb-ink-subtle)] mt-0.5 line-clamp-1">
          {listing.titleHindi}
        </p>
        <div className="mt-auto pt-3 flex items-center justify-between border-t border-[var(--kb-line)]">
          <span className="font-mono-tech text-sm font-bold text-[var(--kb-ink)]">
            {formatPrice(listing.price)}
          </span>
          <ArrowUpRight className="w-4 h-4 text-[var(--kb-forest)]" />
        </div>
      </div>
    );
  }

  const imgAspect = featured ? 'aspect-[16/10]' : compact ? 'aspect-[4/3]' : 'aspect-[16/11]';

  return (
    <article
      className={cn(
        'kb-hairline-card group relative flex flex-col h-full bg-white border border-[var(--kb-line)] hover:border-[var(--kb-line-strong)] rounded-lg overflow-hidden transition-all duration-300 hover:shadow-[0_14px_34px_rgba(17,26,22,0.08)]',
        featured && 'border-[var(--kb-line-strong)]',
        className
      )}
    >
      {/* Image Frame */}
      <Link href={`/listing/${listing.id}`} className={cn('relative block overflow-hidden bg-[var(--kb-recessed)] shrink-0', imgAspect)}>
        <img
          src={listing.image}
          alt={listing.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />

        {/* Subtle bottom vignette */}
        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/45 via-black/10 to-transparent pointer-events-none" />

        {/* Top-left condition & verified tags */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 z-10">
          <span
            className={cn(
              'font-mono-tech text-[9px] font-semibold uppercase tracking-[0.12em] px-2 py-0.5 rounded-[3px]',
              conditionStyle[listing.condition] ?? 'bg-white text-[var(--kb-ink)]'
            )}
          >
            {listing.condition}
          </span>
          {listing.discount && (
            <span className="font-mono-tech text-[9px] font-semibold uppercase tracking-[0.08em] px-2 py-0.5 rounded-[3px] bg-[var(--kb-amber)] text-white">
              -{listing.discount}%
            </span>
          )}
        </div>

        {/* Bottom-left verified micro-mark */}
        <div className="absolute bottom-2 left-2.5 flex items-center gap-1 text-[10px] font-medium text-white/90 z-10">
          <ShieldCheck className="w-3 h-3 text-[#6EE7B7]" />
          <span className="hidden sm:inline">Verified</span>
        </div>
      </Link>

      {/* Top-right floating actions */}
      <div className="absolute top-2.5 right-2.5 z-20 flex items-center gap-1.5">
        <Link
          href={`/compare?add=${listing.id}`}
          title="Compare"
          aria-label={`Compare ${listing.title}`}
          className="w-7 h-7 rounded-[4px] bg-white/90 backdrop-blur-sm text-[var(--kb-ink-muted)] hover:bg-[var(--kb-forest)] hover:text-white flex items-center justify-center border border-black/5 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
        >
          <GitCompare className="w-3.5 h-3.5" />
        </Link>
        <motion.button
          type="button"
          aria-label={liked ? 'Remove from saved' : 'Save listing'}
          whileTap={{ scale: 0.85 }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setLiked((prev) => !prev);
          }}
          className={cn(
            'w-7 h-7 rounded-[4px] backdrop-blur-sm flex items-center justify-center border transition-colors',
            liked
              ? 'bg-[var(--kb-amber)] border-[var(--kb-amber)] text-white'
              : 'bg-white/90 border-black/5 text-[var(--kb-ink-muted)] hover:text-[var(--kb-amber)]'
          )}
        >
          <Heart className={cn('w-3.5 h-3.5', liked && 'fill-current')} />
        </motion.button>
      </div>

      {/* Content */}
      <div className={cn('flex flex-col flex-1', compact ? 'p-3' : 'p-4')}>
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="font-mono-tech text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--kb-forest)]">
            {listing.category}
          </span>
          <span className="font-mono-tech text-[9px] sm:text-[10px] text-[var(--kb-ink-subtle)]">
            {listing.year}
          </span>
        </div>

        <Link href={`/listing/${listing.id}`} className="group/title block">
          <h3
            className={cn(
              'font-bold text-[var(--kb-ink)] leading-snug line-clamp-2 group-hover/title:text-[var(--kb-forest)] transition-colors',
              featured ? 'text-base sm:text-lg' : compact ? 'text-[13px]' : 'text-[15px]'
            )}
          >
            {listing.title}
          </h3>
        </Link>

        <p
          className={cn(
            'font-hindi text-[var(--kb-ink-subtle)] line-clamp-1 mt-0.5',
            compact ? 'text-[10px] hidden sm:block' : 'text-[11px]'
          )}
        >
          {listing.titleHindi}
        </p>

        {/* Technical specs strip */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] sm:text-[11px] text-[var(--kb-ink-muted)] mt-2.5 mb-3">
          <span className="inline-flex items-center gap-1 min-w-0">
            <MapPin className="w-3 h-3 text-[var(--kb-ink-subtle)] shrink-0" />
            <span className="truncate max-w-[115px]">
              <span className="sm:hidden">{listing.location.split(',')[0]}</span>
              <span className="hidden sm:inline">{listing.location}</span>
            </span>
          </span>
          {listing.hoursUsed !== undefined && (
            <span className="inline-flex items-center gap-1 font-mono-tech">
              <Clock className="w-3 h-3 text-[var(--kb-ink-subtle)] shrink-0" />
              {listing.hoursUsed}h
            </span>
          )}
          <span className="hidden sm:inline-flex items-center gap-1 font-mono-tech">
            <Calendar className="w-3 h-3 text-[var(--kb-ink-subtle)] shrink-0" />
            {listing.year}
          </span>
        </div>

        {/* Footer price + action */}
        <div className="mt-auto pt-2.5 border-t border-[var(--kb-line)] flex items-end justify-between gap-2">
          <div className="min-w-0">
            {listing.discount && (
              <p className="font-mono-tech text-[9px] sm:text-[10px] text-[var(--kb-ink-subtle)] line-through leading-none mb-0.5">
                {formatPrice(Math.round(listing.price / (1 - listing.discount / 100)))}
              </p>
            )}
            <p
              className={cn(
                'font-mono-tech font-bold text-[var(--kb-ink)] leading-none',
                featured ? 'text-lg sm:text-xl' : compact ? 'text-[13px] sm:text-sm' : 'text-base'
              )}
            >
              {formatPrice(listing.price)}
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <Link
              href={`/dashboard/messages?listing=${encodeURIComponent(listing.id)}&item=${encodeURIComponent(listing.title)}`}
              aria-label={`Chat about ${listing.title}`}
              className="h-7 sm:h-8 px-2.5 rounded-[4px] bg-[#1F5C3A] hover:bg-[#16442A] text-white text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1 transition-colors"
            >
              <MessageSquare className="w-3 h-3" />
              <span>Chat</span>
            </Link>
            <Link
              href={`/listing/${listing.id}`}
              aria-label={`View ${listing.title}`}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-[4px] border border-[var(--kb-line-strong)] group-hover:border-[var(--kb-forest)] group-hover:bg-[var(--kb-forest)] group-hover:text-white text-[var(--kb-ink-muted)] flex items-center justify-center transition-all duration-300 shrink-0"
            >
              <motion.span
                className="flex items-center justify-center"
                whileHover={{ x: 1, y: -1 }}
                transition={{ duration: 0.2, ease: KB_EASE }}
              >
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </motion.span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ListingCard;
