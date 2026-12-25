'use client';

import React, { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Calendar,
  Clock,
  MessageSquare,
  Share2,
  Heart,
  ChevronRight,
  CheckCircle2,
  ShieldCheck,
  GitCompare,
  Calculator,
  Check,
  Star,
} from 'lucide-react';
import {
  addDoc,
  collection,
  onSnapshot,
  query,
  where,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/hooks/useAuth';
import { DbRating } from '@/lib/firebase/types';
import { featuredListings } from '@/data';
import ListingCard from '@/components/ui/ListingCard';
import { formatPrice } from '@/lib/utils';
import { KB_EASE, HairlineRule } from '@/components/motion/MotionPrimitives';

export default function ListingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const listing = featuredListings.find((l) => l.id === id) ?? featuredListings[0];

  const { user } = useAuth();
  const [activeImage, setActiveImage] = useState(0);
  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [downPaymentPct, setDownPaymentPct] = useState(25);
  const [tenureYears, setTenureYears] = useState(5);
  const [inquiryType, setInquiryType] = useState<'quote' | 'test-drive' | null>(null);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryDate, setInquiryDate] = useState('');

  // Real Firestore ratings
  const [ratings, setRatings] = useState<DbRating[]>([]);
  const [myStars, setMyStars] = useState(5);
  const [myComment, setMyComment] = useState('');
  const [ratingSaved, setRatingSaved] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'ratings'), where('productId', '==', listing.id));
    return onSnapshot(
      q,
      (snap) => {
        setRatings(
          snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<DbRating, 'id'>) }))
        );
      },
      () => setRatings([])
    );
  }, [listing.id]);

  const submitRating = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    await addDoc(collection(db, 'ratings'), {
      productId: listing.id,
      productName: listing.title,
      userId: user.uid,
      userName: user.displayName || user.email?.split('@')[0] || 'Buyer',
      rating: myStars,
      comment: myComment.trim(),
      created_at: new Date().toISOString(),
    });
    setMyComment('');
    setRatingSaved(true);
    setTimeout(() => setRatingSaved(false), 2500);
  };

  const avgRating =
    ratings.length > 0
      ? (ratings.reduce((sum, r) => sum + Number(r.rating), 0) / ratings.length).toFixed(1)
      : null;

  const images = [
    listing.image,
    '/Images/cat-tractors-field.jpg',
    '/Images/about-showroom-care.jpg',
    '/Images/about-open-field.jpg',
  ];

  // EMI calculation (11.5% illustrative agri-loan rate)
  const principal = listing.price * (1 - downPaymentPct / 100);
  const monthlyRate = 0.115 / 12;
  const months = tenureYears * 12;
  const emi = Math.round(
    (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1)
  );

  const handleShare = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const brand = listing.title.split(' ')[0];
  const similar = featuredListings
    .filter((l) => l.id !== listing.id && l.category === listing.category)
    .slice(0, 4);

  return (
    <div className="pt-24 pb-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto min-h-screen">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--kb-ink-subtle)] mb-6 overflow-x-auto whitespace-nowrap">
        <Link href="/" className="hover:text-[var(--kb-forest)] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <Link href="/buy" className="hover:text-[var(--kb-forest)] transition-colors">
          Marketplace
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <Link
          href={`/category/${listing.category.toLowerCase()}`}
          className="hover:text-[var(--kb-forest)] transition-colors"
        >
          {listing.category}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <span className="text-[var(--kb-ink)] font-semibold truncate">{listing.title}</span>
      </nav>

      <HairlineRule className="mb-8" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-20">
        {/* Left: Gallery & Specs */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-6">
          {/* Primary Photo */}
          <div className="relative bg-[var(--kb-obsidian)] border border-[var(--kb-line-strong)] rounded-lg overflow-hidden aspect-[16/10]">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage}
                src={images[activeImage]}
                alt={`${listing.title} view ${activeImage + 1}`}
                initial={{ opacity: 0.4, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.35, ease: KB_EASE }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>

            <div className="absolute top-4 left-4 flex items-center gap-2">
              <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] bg-[var(--kb-forest)] text-white px-2.5 py-1 rounded-[4px]">
                {listing.condition}
              </span>
              <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-[0.12em] bg-black/55 backdrop-blur-sm text-[#6EE7B7] px-2.5 py-1 rounded-[4px] border border-white/15">
                <ShieldCheck className="w-3 h-3" /> Inspected
              </span>
            </div>

            <button
              type="button"
              onClick={() => setLiked((p) => !p)}
              aria-label="Save listing"
              className={`absolute top-4 right-4 w-10 h-10 rounded-md flex items-center justify-center backdrop-blur-sm border transition-colors ${
                liked
                  ? 'bg-[var(--kb-amber)] border-[var(--kb-amber)] text-white'
                  : 'bg-white/90 border-black/10 text-[var(--kb-ink)] hover:text-[var(--kb-amber)]'
              }`}
            >
              <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Thumbnails */}
          <div className="grid grid-cols-4 gap-3">
            {images.map((img, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveImage(idx)}
                className={`relative aspect-[4/3] rounded-md overflow-hidden border-2 transition-all ${
                  activeImage === idx
                    ? 'border-[var(--kb-amber)] opacity-100'
                    : 'border-[var(--kb-line)] opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`Angle ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>

          {/* Technical Spec Sheet */}
          <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-[var(--kb-line)] flex items-center justify-between">
              <h2 className="font-display font-bold text-2xl uppercase tracking-tight text-[var(--kb-ink)]">
                Technical Specifications
              </h2>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)]">
                Unit ID · KB-{listing.id.padStart(4, '0')}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-[var(--kb-line)]">
              {[
                { label: 'Brand', value: brand },
                { label: 'Category', value: listing.category },
                { label: 'Model Year', value: String(listing.year) },
                { label: 'Hours Run', value: listing.hoursUsed ? `${listing.hoursUsed} hrs` : 'New' },
                { label: 'Condition', value: listing.condition },
                { label: 'Location', value: listing.location },
                { label: 'Power Class', value: listing.category === 'Harvesters' ? '110–170 HP' : '45–60 HP' },
                { label: 'Transmission', value: '8F + 2R Constant Mesh' },
                { label: 'RC & Docs', value: 'Verified Clear' },
              ].map((spec) => (
                <div key={spec.label} className="bg-white p-4 sm:p-5">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-1">
                    {spec.label}
                  </p>
                  <p className="text-sm font-bold text-[var(--kb-ink)]">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg p-6 sm:p-8">
            <h2 className="font-display font-bold text-2xl uppercase tracking-tight text-[var(--kb-ink)] mb-4">
              Condition Notes
            </h2>
            <p className="text-sm sm:text-base text-[var(--kb-ink-muted)] leading-relaxed mb-5">
              Well-maintained {listing.year} {listing.title} available for direct inspection in{' '}
              {listing.location}. Regularly serviced at an authorized workshop with original paint,
              strong hydraulic lift, and clean ownership paperwork ready for transfer.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[var(--kb-ink)]">
              {[
                'Single owner · original RC book',
                'Valid comprehensive insurance',
                'Engine & PTO checked on field load',
                'Price negotiable during physical trial',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[var(--kb-meadow)] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Illustrative EMI Estimator */}
          <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-5">
              <Calculator className="w-5 h-5 text-[var(--kb-forest)]" />
              <h2 className="font-display font-bold text-2xl uppercase tracking-tight text-[var(--kb-ink)]">
                Finance Estimator
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
              <div>
                <label className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-2">
                  Down Payment ({downPaymentPct}%)
                </label>
                <input
                  type="range"
                  min={10}
                  max={60}
                  step={5}
                  value={downPaymentPct}
                  onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                  className="w-full accent-[#0D3B2E]"
                />
                <p className="font-mono-tech text-xs text-[var(--kb-ink-muted)] mt-1">
                  {formatPrice(Math.round(listing.price * (downPaymentPct / 100)))}
                </p>
              </div>

              <div>
                <label className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-2">
                  Tenure ({tenureYears} Years)
                </label>
                <div className="flex gap-1.5">
                  {[3, 4, 5, 7].map((yr) => (
                    <button
                      key={yr}
                      type="button"
                      onClick={() => setTenureYears(yr)}
                      className={`flex-1 py-2 rounded-[4px] font-mono-tech text-xs font-semibold border transition-colors ${
                        tenureYears === yr
                          ? 'bg-[var(--kb-forest)] border-[var(--kb-forest)] text-white'
                          : 'border-[var(--kb-line-strong)] text-[var(--kb-ink-muted)]'
                      }`}
                    >
                      {yr}y
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-[var(--kb-paper)] border border-[var(--kb-line)] rounded-md p-4">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)]">
                  Est. Monthly EMI
                </p>
                <p className="font-mono-tech text-2xl font-bold text-[var(--kb-forest)] mt-1">
                  {formatPrice(emi)}
                  <span className="text-xs font-medium text-[var(--kb-ink-subtle)]">/mo</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Sticky Purchase Panel */}
        <div className="lg:col-span-5 xl:col-span-4">
          <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg p-6 sm:p-7 lg:sticky lg:top-24 shadow-[0_18px_40px_rgba(17,26,22,0.06)]">
            <span className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--kb-forest)] block mb-2">
              {listing.category} · {brand}
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-[-0.02em] leading-[0.95] text-[var(--kb-ink)]">
              {listing.title}
            </h1>
            <p className="font-hindi text-sm text-[var(--kb-ink-subtle)] mt-1.5">
              {listing.titleHindi}
            </p>

            <div className="my-6 py-5 border-y border-[var(--kb-line)] flex items-end justify-between gap-4">
              <div>
                {listing.discount && (
                  <p className="font-mono-tech text-xs text-[var(--kb-ink-subtle)] line-through">
                    {formatPrice(Math.round(listing.price / (1 - listing.discount / 100)))}
                  </p>
                )}
                <p className="font-mono-tech text-3xl font-bold text-[var(--kb-ink)] leading-none">
                  {formatPrice(listing.price)}
                </p>
              </div>
              {listing.discount && (
                <span className="font-mono-tech text-[10px] font-bold uppercase tracking-wider bg-[var(--kb-amber)] text-white px-2.5 py-1 rounded-[4px]">
                  Save {listing.discount}%
                </span>
              )}
            </div>

            {/* Quick facts */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="p-3 rounded-md bg-[var(--kb-paper)] border border-[var(--kb-line)]">
                <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase text-[var(--kb-ink-subtle)]">
                  <Calendar className="w-3 h-3" /> Year
                </div>
                <p className="font-mono-tech font-bold text-sm text-[var(--kb-ink)] mt-1">
                  {listing.year}
                </p>
              </div>
              <div className="p-3 rounded-md bg-[var(--kb-paper)] border border-[var(--kb-line)]">
                <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase text-[var(--kb-ink-subtle)]">
                  <Clock className="w-3 h-3" /> Hours
                </div>
                <p className="font-mono-tech font-bold text-sm text-[var(--kb-ink)] mt-1">
                  {listing.hoursUsed ?? 0} hrs
                </p>
              </div>
              <div className="col-span-2 p-3 rounded-md bg-[var(--kb-paper)] border border-[var(--kb-line)]">
                <div className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase text-[var(--kb-ink-subtle)]">
                  <MapPin className="w-3 h-3" /> Inspection Location
                </div>
                <p className="font-bold text-sm text-[var(--kb-ink)] mt-1">{listing.location}</p>
              </div>
            </div>

            {/* Seller card */}
            <div className="flex items-center gap-3.5 pb-6 mb-6 border-b border-[var(--kb-line)]">
              <div className="w-11 h-11 rounded-md bg-[var(--kb-forest)] text-white font-display font-bold text-lg flex items-center justify-center shrink-0">
                RS
              </div>
              <div>
                <p className="font-bold text-sm text-[var(--kb-ink)] flex items-center gap-1.5">
                  Ram Singh <CheckCircle2 className="w-4 h-4 text-[var(--kb-meadow)]" />
                </p>
                <p className="text-xs text-[var(--kb-ink-subtle)]">
                  Verified seller · Responds within 1 hr
                </p>
              </div>
            </div>

            {/* Actions — Quote, Book Test Drive & WhatsApp (no direct tractor checkout) */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setInquiryType('quote');
                  setInquirySubmitted(false);
                }}
                className="w-full h-13 px-5 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-colors"
              >
                Get Quote
              </button>

              <button
                type="button"
                onClick={() => {
                  setInquiryType('test-drive');
                  setInquirySubmitted(false);
                }}
                className="w-full h-12 px-5 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-colors"
              >
                <Calendar className="w-4 h-4" />
                Book Test Drive
              </button>

              <Link
                href={`/dashboard/messages?listing=${encodeURIComponent(listing.id)}&item=${encodeURIComponent(listing.title)}`}
                className="w-full h-12 px-5 rounded-md border border-[#1F5C3A] text-[#1F5C3A] hover:bg-[#1F5C3A] hover:text-white text-xs font-bold uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                Chat on KisanBazaar
              </Link>

              <p className="text-[11px] text-[var(--kb-ink-subtle)] text-center py-1">
                Private in-site chat protects seller phone numbers.
              </p>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <Link
                  href={`/compare?add=${listing.id}`}
                  className="py-2.5 px-3 rounded-md border border-[var(--kb-line-strong)] hover:border-[#1F5C3A] text-[#1C1F1A] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <GitCompare className="w-3.5 h-3.5" /> Compare
                </Link>
                <button
                  type="button"
                  onClick={handleShare}
                  className="py-2.5 px-3 rounded-md border border-[var(--kb-line-strong)] hover:border-[#1F5C3A] text-[#1C1F1A] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1F5C3A]" /> Copied
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" /> Share
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Inline Quote / Test Drive Request Drawer */}
            <AnimatePresence>
              {inquiryType && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-5 pt-5 border-t border-[var(--kb-line)]">
                    {inquirySubmitted ? (
                      <div className="bg-[#F7F5EF] border border-[#1F5C3A] rounded-md p-4 text-xs text-[#1C1F1A]">
                        <p className="font-bold text-[#1F5C3A] mb-1">
                          {inquiryType === 'quote' ? 'Quote Request Sent (Sample)' : 'Test Drive Requested (Sample)'}
                        </p>
                        <p>
                          We recorded your demo request for <strong>{listing.title}</strong>. No live message was sent.
                        </p>
                        <button
                          type="button"
                          onClick={() => setInquiryType(null)}
                          className="mt-2 font-bold underline"
                        >
                          Close
                        </button>
                      </div>
                    ) : (
                      <form
                        onSubmit={async (e) => {
                          e.preventDefault();
                          try {
                            await fetch('/api/enquiries', {
                              method: 'POST',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({
                                type: inquiryType === 'test-drive' ? 'test_drive' : 'quote',
                                product_id: listing.id,
                                product_name: listing.title,
                                customer_name: inquiryName,
                                phone: inquiryPhone,
                                preferred_date: inquiryDate || null,
                                message: '',
                              }),
                            });
                          } finally {
                            setInquirySubmitted(true);
                          }
                        }}
                        className="space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.14em] text-[#1F5C3A]">
                            {inquiryType === 'quote' ? 'Request Price Quote' : 'Schedule Test Drive'}
                          </span>
                          <button
                            type="button"
                            onClick={() => setInquiryType(null)}
                            className="text-xs text-[var(--kb-ink-subtle)] hover:text-[#1C1F1A]"
                          >
                            Cancel
                          </button>
                        </div>
                        <input
                          required
                          value={inquiryName}
                          onChange={(e) => setInquiryName(e.target.value)}
                          placeholder="Your name"
                          className="w-full px-3 py-2.5 bg-[#F7F5EF] border border-[var(--kb-line-strong)] rounded-md text-xs outline-none focus:border-[#1F5C3A]"
                        />
                        <input
                          required
                          type="tel"
                          value={inquiryPhone}
                          onChange={(e) => setInquiryPhone(e.target.value)}
                          placeholder="Mobile number"
                          className="w-full px-3 py-2.5 bg-[#F7F5EF] border border-[var(--kb-line-strong)] rounded-md text-xs outline-none focus:border-[#1F5C3A]"
                        />
                        {inquiryType === 'test-drive' && (
                          <input
                            required
                            type="date"
                            value={inquiryDate}
                            onChange={(e) => setInquiryDate(e.target.value)}
                            className="w-full px-3 py-2.5 bg-[#F7F5EF] border border-[var(--kb-line-strong)] rounded-md text-xs outline-none focus:border-[#1F5C3A]"
                          />
                        )}
                        <button
                          type="submit"
                          className="w-full py-2.5 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-wider"
                        >
                          Submit Request (Demo)
                        </button>
                      </form>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Ratings & Reviews (real Firestore data only) */}
      <section className="mb-16 bg-white border border-[var(--kb-line-strong)] rounded-lg p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-5 mb-6 border-b border-[var(--kb-line)]">
          <div>
            <h2 className="font-display font-extrabold text-3xl uppercase text-[#1C1F1A]">
              Ratings &amp; Reviews
            </h2>
            <p className="text-xs text-[var(--kb-ink-muted)] mt-1">
              {avgRating
                ? `${avgRating} average from ${ratings.length} user review${ratings.length === 1 ? '' : 's'}`
                : 'No ratings yet — be the first signed-in buyer to rate this item.'}
            </p>
          </div>
          {avgRating && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#1F5C3A] text-white font-mono-tech text-sm font-bold">
              <Star className="w-4 h-4 fill-white" /> {avgRating}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5">
            {user ? (
              <form onSubmit={submitRating} className="space-y-3 bg-[#F7F5EF] border border-[var(--kb-line)] rounded-md p-5">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#1F5C3A] font-bold">
                  Rate This Item
                </p>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setMyStars(n)}
                      aria-label={`Rate ${n} stars`}
                      className="p-1"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          n <= myStars ? 'fill-[#1F5C3A] text-[#1F5C3A]' : 'text-[#C8C1B1]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <textarea
                  rows={2}
                  value={myComment}
                  onChange={(e) => setMyComment(e.target.value)}
                  placeholder="Share a short honest note (optional)..."
                  className="w-full p-3 bg-white border border-[var(--kb-line-strong)] rounded-md text-xs outline-none focus:border-[#1F5C3A] resize-none"
                />
                <button
                  type="submit"
                  className="h-10 px-5 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-wider"
                >
                  {ratingSaved ? 'Rating Saved' : 'Submit Rating'}
                </button>
              </form>
            ) : (
              <div className="bg-[#F7F5EF] border border-[var(--kb-line)] rounded-md p-5 text-xs text-[var(--kb-ink-muted)] space-y-3">
                <p>Sign in to rate this tractor and share your feedback.</p>
                <Link
                  href="/login"
                  className="inline-flex h-10 px-4 items-center rounded-md bg-[#1F5C3A] text-white font-bold uppercase tracking-wider"
                >
                  Sign In to Rate
                </Link>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 space-y-3">
            {ratings.length === 0 ? (
              <p className="text-sm text-[var(--kb-ink-subtle)] py-4">No reviews posted yet.</p>
            ) : (
              ratings.map((r) => (
                <div key={r.id} className="p-4 rounded-md border border-[var(--kb-line)] bg-[#F7F5EF]/50">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-bold text-sm text-[#1C1F1A]">{r.userName}</span>
                    <span className="inline-flex items-center gap-1 font-mono-tech text-xs font-bold text-[#1F5C3A]">
                      <Star className="w-3.5 h-3.5 fill-[#1F5C3A]" /> {r.rating}/5
                    </span>
                  </div>
                  {r.comment && <p className="text-xs text-[var(--kb-ink-muted)]">{r.comment}</p>}
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Similar Equipment */}
      {similar.length > 0 && (
        <section>
          <div className="flex items-end justify-between gap-4 pb-5 mb-8 border-b border-[var(--kb-line)]">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-[-0.02em] text-[var(--kb-ink)]">
              Similar {listing.category}
            </h2>
            <Link
              href="/buy"
              className="kb-underline text-xs font-bold uppercase tracking-[0.12em] text-[var(--kb-forest)] inline-flex items-center gap-1"
            >
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {similar.map((item) => (
              <ListingCard key={item.id} listing={item} compact />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
