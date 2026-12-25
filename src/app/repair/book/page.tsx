'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Cog,
  Wrench,
  Gauge,
  Droplets,
  Zap,
  ClipboardCheck,
  MapPin,
  Calendar,
  Phone,
  ShieldCheck,
  Truck,
  AlertCircle,
  MessageCircle,
  Copy,
  CheckCircle2,
  Siren,
} from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';
import { HairlineRule, KB_EASE } from '@/components/motion/MotionPrimitives';
import { HairlineFigure } from '@/components/motion/HairlineFigure';

/* ─── Types ──────────────────────────────────────────────── */
type Urgency = 'standard' | 'urgent';

type FormData = {
  serviceType: string;
  urgency: Urgency;
  tractorBrand: string;
  tractorModel: string;
  tractorYear: string;
  issueTags: string[];
  issueDesc: string;
  district: string;
  village: string;
  pincode: string;
  preferPickup: boolean;
  date: string;
  timeSlot: string;
  name: string;
  phone: string;
  altPhone: string;
};

/* ─── Constants ──────────────────────────────────────────── */
const SERVICES = [
  {
    id: 'engine',
    label: 'Engine Overhaul',
    hindi: 'इंजन ओवरहॉल',
    icon: Cog,
    time: '2–4 days',
    estimate: 850,
    desc: 'Compression check, gaskets, injectors & full rebuild.',
  },
  {
    id: 'transmission',
    label: 'Transmission & PTO',
    hindi: 'गियरबॉक्स और पीटीओ',
    icon: Wrench,
    time: '1–3 days',
    estimate: 650,
    desc: 'Clutch plate, gearbox noise, differential & PTO shaft.',
  },
  {
    id: 'tyre',
    label: 'Tyre & Wheel Service',
    hindi: 'टायर और व्हील सर्विस',
    icon: Gauge,
    time: 'Same day',
    estimate: 350,
    desc: 'Puncture, tyre swap, ballast check & wheel alignment.',
  },
  {
    id: 'hydraulics',
    label: 'Hydraulics & Lift',
    hindi: 'हाइड्रोलिक्स और लिफ्ट',
    icon: Droplets,
    time: '1–2 days',
    estimate: 550,
    desc: 'Pump pressure, lift cylinders, valves & hose leaks.',
  },
  {
    id: 'electrical',
    label: 'Electrical & Wiring',
    hindi: 'इलेक्ट्रिकल और वायरिंग',
    icon: Zap,
    time: '4–8 hrs',
    estimate: 400,
    desc: 'Battery, starter motor, alternator & field lights.',
  },
  {
    id: 'maintenance',
    label: 'Annual Maintenance',
    hindi: 'वार्षिक सर्विस',
    icon: ClipboardCheck,
    time: '1 day',
    estimate: 500,
    desc: 'Oil, filters, belts, coolant, greasing & safety check.',
  },
];

const ISSUE_TAGS = [
  'Hard starting',
  'Overheating',
  'Oil / hydraulic leak',
  'Clutch slipping',
  'Low lift power',
  'Smoke from exhaust',
  'Gear noise',
  'Battery / lighting issue',
  'Brakes weak',
];

const BRANDS = [
  'Mahindra',
  'Swaraj',
  'John Deere',
  'Sonalika',
  'New Holland',
  'Kubota',
  'Eicher',
  'Farmtrac',
  'TAFE / Massey Ferguson',
  'Other',
];

const DISTRICTS = [
  'Ambala',
  'Hisar',
  'Kaithal',
  'Karnal',
  'Kurukshetra',
  'Ludhiana',
  'Patiala',
  'Panipat',
  'Rohtak',
  'Sirsa',
  'Sonipat',
  'Yamunanagar',
  'Other District',
];

const TIME_SLOTS = [
  '8:00 AM – 10:00 AM',
  '10:00 AM – 12:00 PM',
  '12:00 PM – 2:00 PM',
  '2:00 PM – 4:00 PM',
  '4:00 PM – 6:00 PM',
];

const STEPS = [
  { num: 1, label: 'Service', subtitle: 'Machine & issue' },
  { num: 2, label: 'Schedule', subtitle: 'Location & slot' },
  { num: 3, label: 'Confirm', subtitle: 'Contact details' },
];

const EMPTY: FormData = {
  serviceType: 'maintenance',
  urgency: 'standard',
  tractorBrand: '',
  tractorModel: '',
  tractorYear: '',
  issueTags: [],
  issueDesc: '',
  district: '',
  village: '',
  pincode: '',
  preferPickup: true,
  date: '',
  timeSlot: TIME_SLOTS[0],
  name: '',
  phone: '',
  altPhone: '',
};

function getTomorrowDate() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

function getTodayDate() {
  return new Date().toISOString().split('T')[0];
}

function normalizeDigits(v: string) {
  return v.replace(/\D/g, '');
}

/* ─── Reusable Field Styles ──────────────────────────────── */
const labelClass =
  'block font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-1.5';
const inputClass =
  'w-full h-12 px-4 rounded-md border border-[var(--kb-line-strong)] bg-[#F7F5EF] text-sm font-medium text-[#1C1F1A] placeholder:text-[#8A8F84] focus:bg-white focus:border-[#1F5C3A] outline-none transition-colors';

export default function RepairBookPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [data, setData] = useState<FormData>(EMPTY);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [bookingRef, setBookingRef] = useState<string | null>(null);
  const [savedToDb, setSavedToDb] = useState(false);
  const [copied, setCopied] = useState(false);

  const selectedService = SERVICES.find((s) => s.id === data.serviceType);
  const pickupFee = data.preferPickup ? 250 : 0;
  const urgentFee = data.urgency === 'urgent' ? 300 : 0;
  const visitEstimate = (selectedService?.estimate ?? 0) + pickupFee + urgentFee;

  function set<K extends keyof FormData>(k: K, v: FormData[K]) {
    setError('');
    setData((prev) => ({ ...prev, [k]: v }));
  }

  function toggleTag(tag: string) {
    setData((prev) => ({
      ...prev,
      issueTags: prev.issueTags.includes(tag)
        ? prev.issueTags.filter((t) => t !== tag)
        : [...prev.issueTags, tag],
    }));
    setError('');
  }

  function validateStep(current: 1 | 2 | 3): string | null {
    if (current === 1) {
      if (!data.serviceType) return 'Please choose a service type.';
      if (!data.tractorBrand) return 'Please select your tractor brand.';
      if (!data.issueDesc.trim() && data.issueTags.length === 0) {
        return 'Select at least one symptom or briefly describe the issue.';
      }
    }
    if (current === 2) {
      if (!data.district) return 'Please select your district.';
      if (data.pincode && normalizeDigits(data.pincode).length !== 6) {
        return 'PIN code must be 6 digits.';
      }
      if (!data.date) return 'Please choose a preferred date.';
      if (!data.timeSlot) return 'Please pick a preferred time slot.';
    }
    if (current === 3) {
      if (!data.name.trim()) return 'Please enter your full name.';
      const digits = normalizeDigits(data.phone);
      if (digits.length < 10) return 'Please enter a valid 10-digit mobile number.';
    }
    return null;
  }

  function handleNext() {
    const err = validateStep(step);
    if (err) {
      setError(err);
      return;
    }
    setError('');
    setStep((s) => (s < 3 ? ((s + 1) as 1 | 2 | 3) : s));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const err = validateStep(3);
    if (err) {
      setError(err);
      return;
    }

    setSubmitting(true);
    setError('');
    const ref = `KB-REP-${Date.now().toString().slice(-6)}`;

    const details = [
      `Ref: ${ref}`,
      `Service: ${selectedService?.label ?? data.serviceType} (${data.urgency.toUpperCase()})`,
      `Machine: ${data.tractorBrand} ${data.tractorModel} ${data.tractorYear}`.trim(),
      data.issueTags.length ? `Symptoms: ${data.issueTags.join(', ')}` : '',
      data.issueDesc.trim() ? `Notes: ${data.issueDesc.trim()}` : '',
      `Location: ${[data.village, data.district, data.pincode].filter(Boolean).join(', ')}`,
      `Slot: ${data.date} · ${data.timeSlot}`,
      `Pickup: ${data.preferPickup ? 'Doorstep / Field Pickup' : 'Workshop Drop-off'}`,
      data.altPhone ? `Alt phone: ${data.altPhone}` : '',
      `Indicative Inspection Est.: ${formatPrice(visitEstimate)} (Sample)`,
    ]
      .filter(Boolean)
      .join(' | ');

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'quote',
          product_name: `Repair: ${selectedService?.label ?? 'Service'} — ${data.tractorBrand}${
            data.tractorModel ? ` ${data.tractorModel}` : ''
          }`,
          customer_name: data.name.trim(),
          phone: data.phone.trim(),
          preferred_date: data.date,
          message: details,
        }),
      });
      const json = (await res.json()) as { saved?: boolean };
      setSavedToDb(Boolean(res.ok && json.saved));
    } catch {
      setSavedToDb(false);
    } finally {
      setBookingRef(ref);
      setSubmitting(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function copyReference() {
    if (!bookingRef || typeof navigator === 'undefined') return;
    navigator.clipboard?.writeText(bookingRef).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  const whatsappText = encodeURIComponent(
    `Hello KisanBazaar Service Desk, I booked repair ${bookingRef ?? ''} for ${data.tractorBrand} ${
      data.tractorModel
    } (${selectedService?.label ?? ''}) on ${data.date} (${data.timeSlot}) in ${data.district}.`
  );

  /* ─── Confirmation Receipt View ─────────────────────────── */
  if (bookingRef) {
    return (
      <div className="pt-24 pb-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto min-h-screen">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: KB_EASE }}
          className="bg-white border border-[var(--kb-line-strong)] rounded-lg overflow-hidden"
        >
          <div className="bg-[#1F5C3A] text-white p-7 sm:p-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-md bg-[#1F5C3A] text-white flex items-center justify-center shrink-0">
                <Check className="w-6 h-6" strokeWidth={2.8} />
              </div>
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#C6E4D2]">
                  {savedToDb ? 'Saved to Service Queue' : 'Booking Request Received'}
                </p>
                <h1 className="font-display font-extrabold text-3xl sm:text-4xl uppercase leading-none">
                  Repair Request Confirmed
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/15">
              <span className="font-mono-tech text-sm text-[#E5F2EA]">
                Reference: <strong className="text-[#56B87F]">{bookingRef}</strong>
              </span>
              <button
                type="button"
                onClick={copyReference}
                className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-[4px] transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy Ref'}
              </button>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <p className="text-sm text-[var(--kb-ink-muted)] leading-relaxed">
              Thank you, <strong className="text-[#1C1F1A]">{data.name}</strong>. Our service desk will reach you on{' '}
              <strong className="font-mono-tech text-[#1C1F1A]">{data.phone}</strong> to confirm mechanic dispatch and share the exact repair estimate before work starts.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[var(--kb-line)] border border-[var(--kb-line)] rounded-md overflow-hidden">
              {[
                ['Service', selectedService?.label ?? '—'],
                ['Priority', data.urgency === 'urgent' ? 'Harvest Urgent' : 'Standard'],
                ['Tractor', `${data.tractorBrand} ${data.tractorModel} ${data.tractorYear}`.trim()],
                ['Date & Slot', `${data.date} · ${data.timeSlot}`],
                ['Location', [data.village, data.district, data.pincode].filter(Boolean).join(', ')],
                ['Handling', data.preferPickup ? 'Doorstep / Field Pickup' : 'Workshop Drop-off'],
                ['Symptoms', data.issueTags.join(', ') || 'See description'],
                ['Est. Visit Fee (Sample)', formatPrice(visitEstimate)],
              ].map(([label, value]) => (
                <div key={label} className="bg-[#F7F5EF] p-4">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--kb-ink-subtle)]">
                    {label}
                  </p>
                  <p className="text-sm font-bold text-[#1C1F1A] mt-0.5">{value}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={`https://wa.me/919876543210?text=${whatsappText}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 h-12 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> Send on WhatsApp
              </a>
              <Link
                href="/repair"
                className="flex-1 h-12 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-[0.12em] flex items-center justify-center transition-colors"
              >
                Back to Repair Hub
              </Link>
              <button
                type="button"
                onClick={() => {
                  setData(EMPTY);
                  setStep(1);
                  setBookingRef(null);
                }}
                className="h-12 px-5 rounded-md border border-[var(--kb-line-strong)] text-xs font-bold uppercase tracking-wider hover:border-[#1F5C3A] transition-colors"
              >
                New Booking
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  /* ─── Main Two-Column Booking Experience ──────────────────── */
  return (
    <div className="pt-24 pb-24 px-4 sm:px-6 lg:px-8 max-w-[1320px] mx-auto min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <Link
            href="/repair"
            className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#1F5C3A] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Repair Services
          </Link>
          <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)]">
            No upfront payment · Pay after service
          </span>
        </div>

        <HairlineRule className="mb-6" />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl uppercase tracking-[-0.025em] leading-[0.9] text-[#1C1F1A]">
              Book Field <span className="text-[#1F5C3A]">Repair.</span>
            </h1>
            <p className="font-hindi text-sm text-[var(--kb-ink-muted)] mt-2">
              अपने खेत या नज़दीकी वर्कशॉप के लिए मैकेनिक बुक करें
            </p>
          </div>
          <p className="font-mono-tech text-xs text-[var(--kb-ink-muted)]">
            Step <strong className="text-[#1C1F1A]">{step}</strong> of 3
          </p>
        </div>
      </div>

      {/* Interactive Stepper Bar */}
      <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg p-4 mb-8">
        <div className="grid grid-cols-3 gap-2">
          {STEPS.map((s) => {
            const isActive = step === s.num;
            const isDone = step > s.num;
            return (
              <button
                key={s.num}
                type="button"
                onClick={() => {
                  if (s.num < step) {
                    setError('');
                    setStep(s.num as 1 | 2 | 3);
                  }
                }}
                className={cn(
                  'flex items-center gap-3 p-2.5 sm:p-3 rounded-md text-left transition-colors',
                  isActive
                    ? 'bg-[#1F5C3A] text-white'
                    : isDone
                      ? 'bg-[#F7F5EF] text-[#1F5C3A] hover:bg-[#ECE8DC] cursor-pointer'
                      : 'text-[var(--kb-ink-subtle)] cursor-default'
                )}
              >
                <span
                  className={cn(
                    'w-8 h-8 rounded-[4px] font-mono-tech text-xs font-bold flex items-center justify-center shrink-0',
                    isActive
                      ? 'bg-[#1F5C3A] text-white'
                      : isDone
                        ? 'bg-[#1F5C3A] text-white'
                        : 'bg-[#ECE8DC] text-[var(--kb-ink-muted)]'
                  )}
                >
                  {isDone ? <Check className="w-4 h-4" strokeWidth={2.5} /> : `0${s.num}`}
                </span>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold leading-none truncate">{s.label}</p>
                  <p
                    className={cn(
                      'text-[10px] mt-1 hidden sm:block truncate',
                      isActive ? 'text-[#CBE3D4]' : 'text-[var(--kb-ink-subtle)]'
                    )}
                  >
                    {s.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
        <div className="mt-3 h-[2px] w-full bg-[var(--kb-line)] overflow-hidden">
          <motion.div
            animate={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%` }}
            transition={{ duration: 0.35, ease: KB_EASE }}
            className="h-full bg-[#1F5C3A]"
          />
        </div>
      </div>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Form Flow */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 xl:col-span-8 bg-white border border-[var(--kb-line-strong)] rounded-lg overflow-hidden"
        >
          <div className="p-6 sm:p-8">
            {error && (
              <div className="mb-6 p-3.5 rounded-md bg-red-50 border border-red-200 text-red-800 text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <AnimatePresence mode="wait">
              {/* ── STEP 1: SERVICE DETAILS ── */}
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.25, ease: KB_EASE }}
                  className="space-y-7"
                >
                  <div>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase text-[#1C1F1A] mb-1">
                      What Service Do You Need?
                    </h2>
                    <p className="text-xs text-[var(--kb-ink-muted)] mb-4">
                      Select one job category. Sample inspection fee is shown on each card.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {SERVICES.map((s) => {
                        const Icon = s.icon;
                        const active = data.serviceType === s.id;
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => set('serviceType', s.id)}
                            className={cn(
                              'relative text-left p-4 rounded-md border transition-all flex items-start gap-3.5',
                              active
                                ? 'border-[#1F5C3A] bg-[#F7F5EF] ring-1 ring-[#1F5C3A]'
                                : 'border-[var(--kb-line-strong)] bg-white hover:border-[#1F5C3A]'
                            )}
                          >
                            <div
                              className={cn(
                                'w-10 h-10 rounded-md flex items-center justify-center shrink-0 border transition-colors',
                                active
                                  ? 'bg-[#1F5C3A] border-[#1F5C3A] text-white'
                                  : 'bg-[#F7F5EF] border-[var(--kb-line)] text-[#1F5C3A]'
                              )}
                            >
                              <Icon className="w-5 h-5" strokeWidth={1.75} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <span className="font-bold text-sm text-[#1C1F1A] leading-snug">
                                  {s.label}
                                </span>
                                {active && (
                                  <CheckCircle2 className="w-4 h-4 text-[#1F5C3A] shrink-0 mt-0.5" />
                                )}
                              </div>
                              <p className="font-hindi text-[11px] text-[#1F5C3A] mt-0.5">
                                {s.hindi}
                              </p>
                              <p className="text-[11px] text-[var(--kb-ink-muted)] mt-1 leading-snug">
                                {s.desc}
                              </p>
                              <div className="flex items-center justify-between gap-2 mt-2.5 pt-2 border-t border-[var(--kb-line)] font-mono-tech text-[10px]">
                                <span className="inline-flex items-center gap-1 text-[var(--kb-ink-subtle)]">
                                  <Clock className="w-3 h-3" /> {s.time}
                                </span>
                                <span className="font-bold text-[#1C1F1A]">
                                  Est. {formatPrice(s.estimate)}
                                </span>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Priority Selector */}
                  <div>
                    <p className={labelClass}>Service Priority</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => set('urgency', 'standard')}
                        className={cn(
                          'p-4 rounded-md border text-left transition-colors',
                          data.urgency === 'standard'
                            ? 'border-[#1F5C3A] bg-[#F7F5EF] ring-1 ring-[#1F5C3A]'
                            : 'border-[var(--kb-line-strong)] bg-white'
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm text-[#1C1F1A]">Standard Visit</span>
                          <span className="font-mono-tech text-[11px] font-bold text-[#1F5C3A]">
                            No extra fee
                          </span>
                        </div>
                        <p className="text-xs text-[var(--kb-ink-muted)] mt-1">
                          Scheduled on your chosen date and time slot.
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => set('urgency', 'urgent')}
                        className={cn(
                          'p-4 rounded-md border text-left transition-colors',
                          data.urgency === 'urgent'
                            ? 'border-[#1F5C3A] bg-[#1F5C3A]/10 ring-1 ring-[#1F5C3A]'
                            : 'border-[var(--kb-line-strong)] bg-white'
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm text-[#1C1F1A] inline-flex items-center gap-1.5">
                            <Siren className="w-4 h-4 text-[#1C1F1A]" /> Harvest Urgent
                          </span>
                          <span className="font-mono-tech text-[11px] font-bold text-[#1C1F1A]">
                            +₹300 est.
                          </span>
                        </div>
                        <p className="text-xs text-[var(--kb-ink-muted)] mt-1">
                          Priority callback for breakdown during active field work.
                        </p>
                      </button>
                    </div>
                  </div>

                  {/* Machine Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="brand" className={labelClass}>
                        Tractor Brand *
                      </label>
                      <select
                        id="brand"
                        value={data.tractorBrand}
                        onChange={(e) => set('tractorBrand', e.target.value)}
                        className={inputClass}
                      >
                        <option value="">Select brand...</option>
                        {BRANDS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="model" className={labelClass}>
                        Model
                      </label>
                      <input
                        id="model"
                        value={data.tractorModel}
                        onChange={(e) => set('tractorModel', e.target.value)}
                        placeholder="Ex: 575 DI XP Plus"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="year" className={labelClass}>
                        Model Year
                      </label>
                      <input
                        id="year"
                        type="number"
                        min="1990"
                        max="2026"
                        value={data.tractorYear}
                        onChange={(e) => set('tractorYear', e.target.value)}
                        placeholder="2021"
                        className={cn(inputClass, 'font-mono-tech')}
                      />
                    </div>
                  </div>

                  {/* Quick Symptom Chips */}
                  <div>
                    <p className={labelClass}>Quick Symptoms (Tap all that apply)</p>
                    <div className="flex flex-wrap gap-2">
                      {ISSUE_TAGS.map((tag) => {
                        const active = data.issueTags.includes(tag);
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => toggleTag(tag)}
                            className={cn(
                              'px-3.5 py-2 rounded-md text-xs font-semibold border transition-colors',
                              active
                                ? 'bg-[#1F5C3A] border-[#1F5C3A] text-white'
                                : 'bg-[#F7F5EF] border-[var(--kb-line-strong)] text-[#1C1F1A] hover:border-[#1F5C3A]'
                            )}
                          >
                            {active ? '✓ ' : ''}
                            {tag}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="issue" className={labelClass}>
                      Describe the Problem *
                    </label>
                    <textarea
                      id="issue"
                      rows={3}
                      value={data.issueDesc}
                      onChange={(e) => set('issueDesc', e.target.value)}
                      placeholder="Ex: Tractor heats up after 15 minutes of rotavator work and loses hydraulic lift speed..."
                      className="w-full p-4 rounded-md border border-[var(--kb-line-strong)] bg-[#F7F5EF] focus:bg-white focus:border-[#1F5C3A] text-sm outline-none resize-none transition-colors"
                    />
                  </div>
                </motion.div>
              )}

              {/* ── STEP 2: LOCATION & SCHEDULE ── */}
              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.25, ease: KB_EASE }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase text-[#1C1F1A] mb-1">
                      Where &amp; When Should We Come?
                    </h2>
                    <p className="text-xs text-[var(--kb-ink-muted)]">
                      Choose doorstep / field pickup or drop off at our partner workshop.
                    </p>
                  </div>

                  {/* Handling Choice Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => set('preferPickup', true)}
                      className={cn(
                        'p-4 rounded-md border text-left transition-colors flex items-start gap-3',
                        data.preferPickup
                          ? 'border-[#1F5C3A] bg-[#F7F5EF] ring-1 ring-[#1F5C3A]'
                          : 'border-[var(--kb-line-strong)] bg-white'
                      )}
                    >
                      <Truck className="w-5 h-5 text-[#1F5C3A] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-sm text-[#1C1F1A]">Field / Doorstep Pickup</p>
                        <p className="text-xs text-[var(--kb-ink-muted)] mt-0.5">
                          Mobile mechanic or carrier visits your farm (+₹250 est.).
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => set('preferPickup', false)}
                      className={cn(
                        'p-4 rounded-md border text-left transition-colors flex items-start gap-3',
                        !data.preferPickup
                          ? 'border-[#1F5C3A] bg-[#F7F5EF] ring-1 ring-[#1F5C3A]'
                          : 'border-[var(--kb-line-strong)] bg-white'
                      )}
                    >
                      <MapPin className="w-5 h-5 text-[#1F5C3A] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-sm text-[#1C1F1A]">Workshop Drop-Off</p>
                        <p className="text-xs text-[var(--kb-ink-muted)] mt-0.5">
                          Bring your tractor directly to the district center (₹0 pickup).
                        </p>
                      </div>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="district" className={labelClass}>
                        District *
                      </label>
                      <select
                        id="district"
                        value={data.district}
                        onChange={(e) => set('district', e.target.value)}
                        className={inputClass}
                      >
                        <option value="">Select district...</option>
                        {DISTRICTS.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="village" className={labelClass}>
                        Village / Landmark
                      </label>
                      <input
                        id="village"
                        value={data.village}
                        onChange={(e) => set('village', e.target.value)}
                        placeholder="Near Mandi / Road"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="pincode" className={labelClass}>
                        PIN Code
                      </label>
                      <input
                        id="pincode"
                        inputMode="numeric"
                        maxLength={6}
                        value={data.pincode}
                        onChange={(e) => set('pincode', normalizeDigits(e.target.value))}
                        placeholder="136027"
                        className={cn(inputClass, 'font-mono-tech')}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="date" className={labelClass}>
                      Preferred Date *
                    </label>
                    <input
                      id="date"
                      type="date"
                      min={data.urgency === 'urgent' ? getTodayDate() : getTomorrowDate()}
                      value={data.date}
                      onChange={(e) => set('date', e.target.value)}
                      className={cn(inputClass, 'sm:max-w-xs font-mono-tech')}
                    />
                  </div>

                  <div>
                    <p className={labelClass}>Preferred Time Slot *</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                      {TIME_SLOTS.map((slot) => {
                        const active = data.timeSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => set('timeSlot', slot)}
                            className={cn(
                              'h-12 px-3 rounded-md border font-mono-tech text-xs font-semibold transition-colors',
                              active
                                ? 'bg-[#1F5C3A] border-[#1F5C3A] text-white'
                                : 'bg-[#F7F5EF] border-[var(--kb-line-strong)] text-[#1C1F1A] hover:border-[#1F5C3A]'
                            )}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* ── STEP 3: CONTACT & CONFIRM ── */}
              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.25, ease: KB_EASE }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl uppercase text-[#1C1F1A] mb-1">
                      Confirm Your Details
                    </h2>
                    <p className="text-xs text-[var(--kb-ink-muted)]">
                      Our mechanic calls to confirm timing before traveling. No advance payment needed.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="name" className={labelClass}>
                        Full Name *
                      </label>
                      <input
                        id="name"
                        value={data.name}
                        onChange={(e) => set('name', e.target.value)}
                        placeholder="Ex: Ranjit Singh"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className={labelClass}>
                        Mobile Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        inputMode="tel"
                        value={data.phone}
                        onChange={(e) => set('phone', e.target.value)}
                        placeholder="+91 98765 43210"
                        className={cn(inputClass, 'font-mono-tech')}
                      />
                    </div>
                    <div>
                      <label htmlFor="altPhone" className={labelClass}>
                        Alternate Phone (Optional)
                      </label>
                      <input
                        id="altPhone"
                        type="tel"
                        inputMode="tel"
                        value={data.altPhone}
                        onChange={(e) => set('altPhone', e.target.value)}
                        placeholder="+91 ..."
                        className={cn(inputClass, 'font-mono-tech')}
                      />
                    </div>
                  </div>

                  <div className="p-4 rounded-md bg-[#F7F5EF] border border-[var(--kb-line-strong)] flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#1F5C3A] shrink-0 mt-0.5" />
                    <p className="text-xs text-[var(--kb-ink-muted)] leading-relaxed">
                      Booking sends your request to our private admin enquiry queue (protected by Firebase Firestore Rules). No live charges happen on this page.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sticky-Feel Footer Nav */}
          <div className="px-6 sm:px-8 py-5 bg-[#F7F5EF] border-t border-[var(--kb-line)] flex items-center justify-between gap-3">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => {
                  setError('');
                  setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : s));
                }}
                className="h-12 px-5 rounded-md border border-[var(--kb-line-strong)] bg-white text-[#1C1F1A] font-bold text-xs uppercase tracking-[0.1em] inline-flex items-center gap-2 hover:border-[#1F5C3A] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
            ) : (
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--kb-ink-subtle)]">
                Step 1 of 3
              </span>
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                className="h-12 sm:h-13 px-7 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white font-bold text-xs sm:text-sm uppercase tracking-[0.1em] inline-flex items-center gap-2 transition-colors"
              >
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={submitting}
                className="h-12 sm:h-13 px-8 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white font-bold text-xs sm:text-sm uppercase tracking-[0.1em] inline-flex items-center gap-2 transition-colors disabled:opacity-60"
              >
                <Check className="w-4 h-4" strokeWidth={2.5} />
                {submitting ? 'Confirming...' : 'Confirm Booking'}
              </button>
            )}
          </div>
        </form>

        {/* Right: Live Summary & Estimate Sidebar */}
        <aside className="lg:col-span-5 xl:col-span-4 space-y-5 lg:sticky lg:top-24">
          <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg overflow-hidden">
            <div className="px-5 py-4 bg-[#151C17] text-[#F7F5EF] flex items-center justify-between">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C6E4D2]">
                Live Summary
              </span>
              <span className="font-mono-tech text-[10px] uppercase text-[#56B87F]">
                {data.urgency === 'urgent' ? 'Priority' : 'Standard'}
              </span>
            </div>

            <div className="p-5 space-y-4">
              {/* Hairline decoration */}
              <div className="bg-[#F7F5EF] border border-[var(--kb-line)] rounded-md p-3 max-w-[180px] mx-auto">
                <HairlineFigure
                  variant="gear"
                  play
                  intensity={0.5}
                  label="Service inspection illustration"
                />
              </div>

              <div className="space-y-2.5 text-sm pb-4 border-b border-[var(--kb-line)]">
                {[
                  { label: 'Service', value: selectedService?.label ?? '—' },
                  { label: 'Turnaround', value: selectedService?.time ?? '—' },
                  {
                    label: 'Tractor',
                    value: data.tractorBrand
                      ? `${data.tractorBrand}${data.tractorModel ? ` ${data.tractorModel}` : ''}`
                      : 'Not selected',
                  },
                  {
                    label: 'District',
                    value: data.district || 'Not selected',
                  },
                  {
                    label: 'Date',
                    value: data.date || 'Not selected',
                  },
                  {
                    label: 'Slot',
                    value: data.timeSlot || '—',
                  },
                ].map((row) => (
                  <div key={row.label} className="flex items-start justify-between gap-3">
                    <span className="text-xs text-[var(--kb-ink-subtle)]">{row.label}</span>
                    <span className="text-xs font-bold text-[#1C1F1A] text-right">{row.value}</span>
                  </div>
                ))}
              </div>

              {/* Indicative Visit Cost */}
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-[var(--kb-ink-muted)]">Inspection fee (est.)</span>
                  <span className="font-mono-tech font-semibold">
                    {formatPrice(selectedService?.estimate ?? 0)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--kb-ink-muted)]">
                    {data.preferPickup ? 'Field / doorstep pickup' : 'Workshop drop-off'}
                  </span>
                  <span className="font-mono-tech font-semibold">
                    {pickupFee === 0 ? 'Free' : formatPrice(pickupFee)}
                  </span>
                </div>
                {urgentFee > 0 && (
                  <div className="flex justify-between">
                    <span className="text-[var(--kb-ink-muted)]">Urgent priority dispatch</span>
                    <span className="font-mono-tech font-semibold">{formatPrice(urgentFee)}</span>
                  </div>
                )}

                <div className="pt-3 mt-2 border-t border-[var(--kb-line)] flex items-baseline justify-between">
                  <span className="font-bold text-sm text-[#1C1F1A]">Est. Visit Total</span>
                  <span className="font-mono-tech text-xl font-bold text-[#1F5C3A]">
                    {formatPrice(visitEstimate)}
                  </span>
                </div>
                <p className="text-[10px] text-[var(--kb-ink-subtle)] leading-snug pt-1">
                  Sample estimate for inspection only. Final repair &amp; parts quote is approved by you before work begins.
                </p>
              </div>
            </div>
          </div>

          {/* Direct Emergency Help */}
          <div className="bg-[#1F5C3A] text-white rounded-lg p-5 space-y-3">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#C6E4D2]">
              Need Immediate Help?
            </p>
            <p className="text-xs text-[#E5F2EA] leading-relaxed">
              Stuck mid-field during harvest? Call our service desk or message directly on WhatsApp.
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                href="tel:18005472643"
                className="h-10 rounded-md bg-white/10 hover:bg-white/20 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Phone className="w-3.5 h-3.5" /> Call Desk
              </a>
              <a
                href={`https://wa.me/919876543210?text=${encodeURIComponent(
                  'Hello, I need urgent tractor repair help.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="h-10 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
