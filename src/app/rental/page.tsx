'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Turntable, Padlock, Sieve, Relay } from '@lucasmarkes/hairline/react';
import {
  Search,
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  CalendarClock,
  CheckCircle2,
  MessageSquare,
  X,
  Clock,
  MapPin,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { SectionHeader, HairlineRule, KB_EASE } from '@/components/motion/MotionPrimitives';

type RentalItem = {
  id: string;
  name: string;
  category: 'Tractors' | 'Harvesters' | 'Implements' | 'Irrigation';
  priceHour: number;
  priceDay: number;
  available: boolean;
  badge?: string;
  features: string[];
  image: string;
  blendMultiply?: boolean;
};

const EQUIPMENT: RentalItem[] = [
  {
    id: 'mh-575',
    name: 'Mahindra 575 DI XP Plus',
    category: 'Tractors',
    priceHour: 350,
    priceDay: 2200,
    available: true,
    badge: 'Sample · Utility',
    features: ['47 HP', '2WD', 'PTO Ready'],
    image: '/Images/hero-red-utility.png',
    blendMultiply: true,
  },
  {
    id: 'jd-5050',
    name: 'John Deere 5075E Cab',
    category: 'Tractors',
    priceHour: 450,
    priceDay: 2800,
    available: true,
    badge: 'Sample · AC Cab',
    features: ['75 HP', '4WD', 'Enclosed Cabin'],
    image: '/Images/hp-commercial-4wd.png',
    blendMultiply: true,
  },
  {
    id: 'mh-novo',
    name: 'Mahindra Arjun Novo 605',
    category: 'Tractors',
    priceHour: 420,
    priceDay: 2600,
    available: true,
    badge: 'Sample · Haulage',
    features: ['57 HP', '4WD', 'Heavy PTO'],
    image: '/Images/hp-mini-orchard.png',
    blendMultiply: true,
  },
  {
    id: 'nh-harvest',
    name: 'Combine Harvest Fleet',
    category: 'Harvesters',
    priceHour: 850,
    priceDay: 5500,
    available: true,
    features: ['Wheat & Paddy', 'Seasonal Slot'],
    image: '/Images/cat-harvesters-field.jpg',
  },
  {
    id: 'rotavator',
    name: 'Mahindra 475 + 7ft Rotavator',
    category: 'Implements',
    priceHour: 280,
    priceDay: 1700,
    available: true,
    badge: 'Sample · Combo',
    features: ['42 HP', '7 ft Width'],
    image: '/Images/hp-mid-utility.png',
    blendMultiply: true,
  },
  {
    id: 'jd-field',
    name: 'John Deere 5045D Field Ready',
    category: 'Tractors',
    priceHour: 380,
    priceDay: 2400,
    available: true,
    features: ['45 HP', 'Wet Paddy Ready'],
    image: '/Images/cat-tractors-field.jpg',
  },
];

const TABS = ['All', 'Tractors', 'Harvesters', 'Implements', 'Irrigation'] as const;

const hairlineDarkVars = {
  '--hairline-plate': '#151C17',
  '--hairline-hi': '#56B87F',
  '--hairline-edge': 'rgba(231, 239, 233, 0.7)',
  '--hairline-mid': 'rgba(86, 184, 127, 0.3)',
  '--hairline-lo': 'rgba(86, 184, 127, 0.14)',
  '--hairline-stroke': '0.95',
} as React.CSSProperties;

const hairlineLightVars = {
  '--hairline-plate': '#FFFFFF',
  '--hairline-hi': '#1F5C3A',
  '--hairline-edge': 'rgba(28, 31, 26, 0.5)',
  '--hairline-mid': 'rgba(31, 92, 58, 0.25)',
  '--hairline-lo': 'rgba(28, 31, 26, 0.1)',
  '--hairline-stroke': '0.95',
} as React.CSSProperties;

export default function RentalPage() {
  const prefersReduced = useReducedMotion();
  const [tab, setTab] = useState<(typeof TABS)[number]>('All');
  const [mode, setMode] = useState<'hourly' | 'daily'>('daily');
  const [query, setQuery] = useState('');

  // Booking drawer state
  const [bookingItem, setBookingItem] = useState<RentalItem | null>(null);
  const [duration, setDuration] = useState(2);
  const [date, setDate] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [bookError, setBookError] = useState<string | null>(null);
  const [bookSuccess, setBookSuccess] = useState(false);

  const filtered = EQUIPMENT.filter((e) => {
    const matchTab = tab === 'All' || e.category === tab;
    const matchQ =
      e.name.toLowerCase().includes(query.toLowerCase()) ||
      e.category.toLowerCase().includes(query.toLowerCase());
    return matchTab && matchQ;
  });

  const openBooking = (item: RentalItem) => {
    setBookingItem(item);
    setDuration(mode === 'hourly' ? 4 : 2);
    setBookError(null);
    setBookSuccess(false);
  };

  const handleBookSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingItem) return;
    setBookError(null);

    const digits = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setBookError('Please enter your full name.');
      return;
    }
    if (!(digits.length === 10 || (digits.length === 12 && digits.startsWith('91')))) {
      setBookError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!date) {
      setBookError('Please choose your preferred start date.');
      return;
    }
    if (location.trim().length < 2) {
      setBookError('Please enter your village, tehsil, or district.');
      return;
    }

    const rate = mode === 'hourly' ? bookingItem.priceHour : bookingItem.priceDay;
    const estimate = rate * duration;

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'quote',
          product_name: `Rental: ${bookingItem.name}`,
          customer_name: name.trim(),
          phone: digits.slice(-10),
          location: location.trim(),
          preferred_date: date,
          message: `Rental request (${mode}, ${duration} ${mode === 'hourly' ? 'hrs' : 'days'}, est. ₹${estimate.toLocaleString('en-IN')}). Sample rate estimate.`,
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setBookError(data.error || 'Could not submit rental request.');
        return;
      }
      setBookSuccess(true);
    } catch {
      setBookError('Network error while submitting request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Dark Editorial Rental Hero with Live Hairline Turntable */}
      <section className="relative bg-[#151C17] text-[#F6F5F1] pt-28 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(86,184,127,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(86,184,127,0.07) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 w-[520px] h-[520px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #56B87F 0%, transparent 68%)' }}
        />

        <div className="relative max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <motion.span
              initial={prefersReduced ? undefined : { opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: KB_EASE }}
              className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#56B87F] bg-[#1D2B22] border border-[#56B87F]/35 px-3.5 py-1.5 rounded-full mb-5"
            >
              Sample Fleet · Hourly &amp; Daily Rates (₹)
            </motion.span>

            <motion.h1
              initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: KB_EASE }}
              className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl uppercase tracking-[-0.025em] leading-[0.9] text-white mb-5"
            >
              Rent Machinery <span className="text-[#56B87F]">On Demand.</span>
            </motion.h1>

            <p className="text-sm sm:text-base text-[#C7D3CC] max-w-xl leading-relaxed mb-8">
              Request sample tractors, harvesters, and implements by the hour or day. Ideal for peak sowing and harvest windows without capital lock-in.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="#fleet"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-white hover:bg-[#56B87F] text-[#151C17] hover:text-[#0E1612] text-xs font-bold uppercase tracking-[0.12em] transition-colors"
              >
                Browse Rental Fleet
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <Link
                href="/rental/list"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#1F5C3A]/35 hover:bg-[#1F5C3A] border border-[#56B87F]/45 text-white text-xs font-bold uppercase tracking-[0.12em] transition-colors"
              >
                List Your Equipment <ArrowUpRight className="w-4 h-4 text-[#56B87F]" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center">
            <div
              style={hairlineDarkVars}
              className="w-full max-w-[340px] rounded-2xl border border-white/12 bg-[#151C17]/90 p-3 shadow-2xl shadow-black/40"
            >
              <Turntable
                theme="dark"
                play
                intensity={0.76}
                label="Interactive turntable representing flexible equipment rental"
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 w-full max-w-[340px]">
              {[
                { val: '₹280/hr', label: 'Sample Min' },
                { val: 'Hourly', label: 'Or Daily' },
                { val: '₹ INR', label: 'Estimate' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-lg bg-white/5 border border-white/10 px-3 py-2.5 text-center"
                >
                  <p className="font-display font-bold text-xl text-white leading-none">{s.val}</p>
                  <p className="font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[#9BB0A1] mt-1">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Catalog */}
      <section id="fleet" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto">
        <SectionHeader
          index="01"
          eyebrow="Sample Rental Fleet"
          title="Pick Your"
          accent="Machine."
          subtitle="Toggle hourly or daily estimates, then send a booking request or start a private chat."
        />

        {/* Filters + Mode Toggle */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-[var(--kb-line-strong)]">
          <div className="inline-flex flex-wrap items-center gap-1 bg-white border border-[var(--kb-line-strong)] p-1 rounded-lg">
            {TABS.map((t) => {
              const active = tab === t;
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={`relative px-3.5 py-2 rounded-md text-xs font-bold uppercase tracking-[0.08em] transition-colors overflow-hidden ${
                    active ? 'text-white' : 'text-[var(--kb-ink-muted)] hover:text-[#1C1F1A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="rentalCatPill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 bg-[#1F5C3A] rounded-md z-0"
                    />
                  )}
                  <span className="relative z-10">{t}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[200px] md:w-60">
              <Search className="w-4 h-4 text-[var(--kb-ink-subtle)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search fleet..."
                className="w-full pl-9 pr-3 py-2.5 bg-white border border-[var(--kb-line-strong)] rounded-lg text-sm outline-none focus:border-[#1F5C3A]"
              />
            </div>

            <div className="inline-flex bg-white border border-[var(--kb-line-strong)] rounded-lg p-1 shrink-0">
              {(['hourly', 'daily'] as const).map((m) => {
                const active = mode === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    className={`relative px-3.5 py-1.5 rounded-md font-mono-tech text-[10px] uppercase tracking-[0.12em] font-bold transition-colors overflow-hidden ${
                      active ? 'text-white' : 'text-[var(--kb-ink-muted)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="rentalModePill"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        className="absolute inset-0 bg-[#151C17] rounded-md z-0"
                      />
                    )}
                    <span className="relative z-10">{m}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Fleet Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((eq, idx) => (
              <motion.article
                key={eq.id}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.32, delay: Math.min(idx * 0.04, 0.25), ease: KB_EASE }}
                whileHover={prefersReduced ? undefined : { y: -4 }}
                className="group bg-white border border-[var(--kb-line-strong)] hover:border-[#1F5C3A] rounded-xl overflow-hidden flex flex-col hover:shadow-xl hover:shadow-[#1F5C3A]/10 transition-all"
              >
                <div
                  className={`relative aspect-[16/10] overflow-hidden ${
                    eq.blendMultiply
                      ? 'bg-gradient-to-br from-white via-[#F7F5EF] to-[#ECE8DC] p-3'
                      : 'bg-[#151C17]'
                  }`}
                >
                  <img
                    src={eq.image}
                    alt={eq.name}
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                      eq.blendMultiply
                        ? 'object-contain'
                        : 'object-cover'
                    }`}
                  />
                  {eq.badge && (
                    <span className="absolute top-3 left-3 font-mono-tech text-[9px] font-bold uppercase tracking-[0.14em] bg-[#1F5C3A] text-white px-2.5 py-1 rounded-full">
                      {eq.badge}
                    </span>
                  )}
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#1F5C3A] font-semibold mb-1">
                    {eq.category}
                  </span>

                  <h3 className="font-display font-bold text-2xl uppercase tracking-tight text-[#1C1F1A] mb-3 leading-tight">
                    {eq.name}
                  </h3>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {eq.features.map((f) => (
                      <span
                        key={f}
                        className="font-mono-tech text-[10px] bg-[#F7F5EF] border border-[var(--kb-line)] text-[#4B5247] px-2.5 py-0.5 rounded"
                      >
                        {f}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-4 border-t border-[var(--kb-line)] flex items-end justify-between gap-3">
                    <div>
                      <p className="font-mono-tech text-[10px] uppercase text-[#6A7066]">
                        {mode === 'hourly' ? 'Sample Hourly' : 'Sample Daily'}
                      </p>
                      <p className="font-mono-tech text-2xl font-bold text-[#1C1F1A] leading-none mt-1">
                        ₹
                        {mode === 'hourly'
                          ? eq.priceHour
                          : eq.priceDay.toLocaleString('en-IN')}
                        <span className="text-xs font-normal text-[#6A7066]">
                          /{mode === 'hourly' ? 'hr' : 'day'}
                        </span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        href={`/dashboard/messages?listing=rental-${encodeURIComponent(eq.id)}&item=${encodeURIComponent(eq.name)}`}
                        aria-label={`Chat about ${eq.name}`}
                        className="w-10 h-10 rounded-md border border-[var(--kb-line-strong)] hover:border-[#1F5C3A] bg-[#F7F5EF] flex items-center justify-center text-[#1F5C3A] transition-colors"
                      >
                        <MessageSquare className="w-4 h-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => openBooking(eq)}
                        className="px-4 py-2.5 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                      >
                        Request Slot
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="bg-white border border-[var(--kb-line-strong)] rounded-xl p-12 text-center">
            <p className="font-display font-bold text-2xl uppercase text-[#1C1F1A] mb-2">
              No matching rental items
            </p>
            <button
              type="button"
              onClick={() => {
                setTab('All');
                setQuery('');
              }}
              className="text-xs font-bold uppercase tracking-wider text-[#1F5C3A] hover:underline"
            >
              Reset filters
            </button>
          </div>
        )}

        <HairlineRule className="my-16" />

        {/* Interactive Assurance Row with Live Hairline Figures */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              key: 'id',
              title: 'Owner Verification',
              desc: 'Verify RC and owner details during inspection before confirming a slot.',
              icon: CheckCircle2,
              figure: <Padlock theme="light" play intensity={0.7} label="Owner verification lock" />,
            },
            {
              key: 'cover',
              title: 'Clear Terms',
              desc: 'Confirm fuel, operator, and damage terms directly via private in-site chat.',
              icon: ShieldCheck,
              figure: <Sieve theme="light" play intensity={0.7} label="Clear terms inspection" />,
            },
            {
              key: 'schedule',
              title: 'Flexible Scheduling',
              desc: 'Request hourly or multi-day slots tailored to your sowing and harvest calendar.',
              icon: CalendarClock,
              figure: <Relay theme="light" play intensity={0.7} label="Flexible dispatch relay" />,
            },
          ].map((item) => (
            <div
              key={item.key}
              style={hairlineLightVars}
              className="bg-white border border-[var(--kb-line-strong)] hover:border-[#1F5C3A] rounded-xl p-5 flex items-center gap-4 transition-colors"
            >
              <div className="w-24 shrink-0 rounded-lg border border-[var(--kb-line)] bg-white overflow-hidden">
                {item.figure}
              </div>
              <div>
                <h4 className="font-display font-bold text-xl uppercase text-[#1C1F1A] leading-tight">
                  {item.title}
                </h4>
                <p className="text-xs text-[var(--kb-ink-muted)] mt-1 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Fleet Owner Strip (high contrast buttons on dark #151C17) */}
      <section className="bg-[#151C17] border-t border-[#2D3B31] text-white py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#56B87F] block mb-1.5">
              For Fleet Owners
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase leading-none">
              Idle tractor in your shed? Earn during off-season.
            </h2>
            <p className="text-sm text-[#C7D3CC] mt-2">
              List on KisanBazaar Rentals with full control over dates and pricing.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/rental/list"
              className="px-6 py-3.5 rounded-md bg-white hover:bg-[#56B87F] text-[#151C17] hover:text-[#0E1612] text-xs font-bold uppercase tracking-[0.12em] transition-colors"
            >
              List Equipment
            </Link>
            <Link
              href="/dashboard/messages"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-md bg-[#1F5C3A]/40 hover:bg-[#1F5C3A] border border-[#56B87F]/45 text-white text-xs font-bold uppercase tracking-[0.12em] transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-[#56B87F]" /> Open Private Chat
            </Link>
          </div>
        </div>
      </section>

      {/* Real Rental Booking Request Modal */}
      <AnimatePresence>
        {bookingItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBookingItem(null)}
            className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.28, ease: KB_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-white border border-[var(--kb-line-strong)] rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="bg-[#151C17] text-white px-6 py-4 flex items-center justify-between">
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#56B87F]">
                    Rental Request · Sample Rate
                  </span>
                  <h3 className="font-display font-bold text-2xl uppercase leading-tight">
                    {bookingItem.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setBookingItem(null)}
                  aria-label="Close modal"
                  className="w-8 h-8 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6">
                {bookSuccess ? (
                  <div className="text-center py-6 space-y-4">
                    <div className="w-14 h-14 rounded-full bg-[#1F5C3A] text-white flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h4 className="font-display font-extrabold text-3xl uppercase text-[#1C1F1A]">
                      Request Sent
                    </h4>
                    <p className="text-sm text-[var(--kb-ink-muted)] max-w-sm mx-auto">
                      Your rental request for <strong>{bookingItem.name}</strong> has been logged for review. No payment has been charged.
                    </p>
                    <button
                      type="button"
                      onClick={() => setBookingItem(null)}
                      className="px-6 py-3 rounded-md bg-[#1F5C3A] text-white text-xs font-bold uppercase tracking-[0.12em]"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleBookSubmit} className="space-y-4">
                    {bookError && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-start gap-2 text-xs text-red-800">
                        <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        <span>{bookError}</span>
                      </div>
                    )}

                    {/* Duration Estimator */}
                    <div className="bg-[#F7F5EF] border border-[var(--kb-line-strong)] rounded-xl p-4">
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="font-mono-tech uppercase tracking-[0.12em] text-[#5C6358] flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#1F5C3A]" />
                          Duration ({duration} {mode === 'hourly' ? 'hrs' : 'days'})
                        </span>
                        <span className="font-mono-tech text-base font-bold text-[#1F5C3A]">
                          Est. ₹
                          {(
                            (mode === 'hourly'
                              ? bookingItem.priceHour
                              : bookingItem.priceDay) * duration
                          ).toLocaleString('en-IN')}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={mode === 'hourly' ? 12 : 14}
                        value={duration}
                        onChange={(e) => setDuration(Number(e.target.value))}
                        className="w-full accent-[#1F5C3A]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name *"
                        className="w-full px-3.5 py-2.5 bg-[#F7F5EF] border border-[var(--kb-line-strong)] rounded-md text-sm outline-none focus:border-[#1F5C3A]"
                      />
                      <input
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile (private) *"
                        className="w-full px-3.5 py-2.5 bg-[#F7F5EF] border border-[var(--kb-line-strong)] rounded-md text-sm font-mono-tech outline-none focus:border-[#1F5C3A]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        required
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-[#F7F5EF] border border-[var(--kb-line-strong)] rounded-md text-sm outline-none focus:border-[#1F5C3A]"
                      />
                      <div className="relative">
                        <MapPin className="w-4 h-4 text-[#6A7066] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          required
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="Village / District *"
                          className="w-full pl-9 pr-3.5 py-2.5 bg-[#F7F5EF] border border-[var(--kb-line-strong)] rounded-md text-sm outline-none focus:border-[#1F5C3A]"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full h-12 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      {submitting ? (
                        <>
                          Submitting <Loader2 className="w-4 h-4 animate-spin" />
                        </>
                      ) : (
                        'Submit Rental Request'
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
