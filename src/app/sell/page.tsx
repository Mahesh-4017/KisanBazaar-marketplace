'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Riffle } from '@lucasmarkes/hairline/react';
import {
  UploadCloud,
  Image as ImageIcon,
  MapPin,
  Tag,
  Tractor,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Check,
  ShieldCheck,
  AlertCircle,
  Loader2,
  MessageSquare,
  X,
  Gauge,
} from 'lucide-react';
import { addDoc, collection, doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';
import { cn, formatPrice } from '@/lib/utils';
import { compressImageToDataUrl } from '@/lib/imageUpload';
import { HairlineRule, KB_EASE } from '@/components/motion/MotionPrimitives';

const steps = [
  { icon: Tractor, title: 'Category' },
  { icon: Tag, title: 'Details' },
  { icon: ImageIcon, title: 'Photos' },
  { icon: MapPin, title: 'Price' },
  { icon: CheckCircle2, title: 'Review' },
];

const CATEGORIES = [
  { name: 'Tractor', sub: '2WD, 4WD & Utility' },
  { name: 'Harvester', sub: 'Combine & Reaper' },
  { name: 'Implement', sub: 'Rotavator, Plough' },
  { name: 'Tyres', sub: 'Front & Rear Sets' },
  { name: 'Spare Parts', sub: 'OEM Spec Components' },
  { name: 'Irrigation', sub: 'Pumps & Sprinklers' },
];

const BRANDS = [
  'Mahindra',
  'John Deere',
  'Swaraj',
  'Sonalika',
  'New Holland',
  'Kubota',
  'Eicher',
  'Farmtrac',
];
const STATES = [
  'Punjab',
  'Haryana',
  'Uttar Pradesh',
  'Madhya Pradesh',
  'Maharashtra',
  'Gujarat',
  'Rajasthan',
];

const hairlineVars = {
  '--hairline-plate': '#FFFFFF',
  '--hairline-hi': '#1F5C3A',
  '--hairline-edge': 'rgba(28, 31, 26, 0.5)',
  '--hairline-mid': 'rgba(31, 92, 58, 0.25)',
  '--hairline-lo': 'rgba(28, 31, 26, 0.1)',
  '--hairline-stroke': '0.95',
} as React.CSSProperties;

function normalizeIndianPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10) return digits;
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  return null;
}

export default function SellPage() {
  const prefersReduced = useReducedMotion();
  const { user } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState(1);
  const [published, setPublished] = useState(false);
  const [publishedId, setPublishedId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [photoPreviews, setPhotoPreviews] = useState<{ name: string; url: string }[]>([]);
  const [processingPhotos, setProcessingPhotos] = useState(false);

  const [form, setForm] = useState({
    category: 'Tractor',
    title: '',
    brand: 'Mahindra',
    year: '2022',
    hours: '',
    description: '',
    price: '',
    state: 'Punjab',
    city: '',
    sellerName: '',
    phone: '',
  });

  useEffect(() => {
    if (!user) return;
    let active = true;
    getDoc(doc(db, 'users', user.uid))
      .then((snap) => {
        if (!active) return;
        const data = snap.exists() ? (snap.data() as Record<string, unknown>) : {};
        setForm((prev) => ({
          ...prev,
          sellerName:
            prev.sellerName ||
            (typeof data.displayName === 'string' && data.displayName.trim()) ||
            user.displayName ||
            '',
          phone: prev.phone || (typeof data.phone === 'string' ? data.phone : ''),
          state:
            prev.state && prev.state !== 'Punjab'
              ? prev.state
              : typeof data.state === 'string' && STATES.includes(data.state)
                ? data.state
                : prev.state,
          city: prev.city || (typeof data.city === 'string' ? data.city : ''),
        }));
      })
      .catch(() => {
        if (!active) return;
        if (user.displayName) {
          setForm((prev) => ({
            ...prev,
            sellerName: prev.sellerName || user.displayName || '',
          }));
        }
      });
    return () => {
      active = false;
    };
  }, [user]);

  const update = (key: keyof typeof form, value: string) => {
    setError(null);
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleFilesSelected = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setError(null);
    setProcessingPhotos(true);
    try {
      const remaining = Math.max(0, 4 - photoPreviews.length);
      const selected = Array.from(files)
        .filter((f) => f.type.startsWith('image/'))
        .slice(0, remaining);

      const results: { name: string; url: string }[] = [];
      for (const file of selected) {
        if (file.size > 10 * 1024 * 1024) {
          setError(`"${file.name}" is larger than 10MB. Please pick a smaller image.`);
          continue;
        }
        const dataUrl = await compressImageToDataUrl(file, 900, 0.78);
        results.push({ name: file.name, url: dataUrl });
      }

      if (results.length > 0) {
        setPhotoPreviews((prev) => [...prev, ...results].slice(0, 4));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not process the selected photo.');
    } finally {
      setProcessingPhotos(false);
    }
  };

  const removePhoto = (idx: number) => {
    setPhotoPreviews((prev) => prev.filter((_, i) => i !== idx));
  };

  const checklist = [
    { label: 'Category selected', done: Boolean(form.category) },
    { label: 'Title & details', done: form.title.trim().length >= 3 },
    { label: 'Expected price (₹)', done: Number(form.price) > 0 },
    { label: 'District / city', done: form.city.trim().length >= 2 },
    { label: 'Real private phone', done: Boolean(normalizeIndianPhone(form.phone)) },
  ];
  const readyPct = Math.round(
    (checklist.filter((c) => c.done).length / checklist.length) * 100
  );

  const handlePublish = async () => {
    setError(null);

    if (!user) {
      setError('Please sign in first to publish your equipment listing.');
      return;
    }

    const numericPrice = Number(form.price);
    if (!form.title.trim()) {
      setError('Please enter a listing title in the Details step.');
      setStep(2);
      return;
    }
    if (!numericPrice || numericPrice <= 0) {
      setError('Please enter a valid expected price in INR.');
      setStep(4);
      return;
    }
    if (!form.city.trim()) {
      setError('Please enter your district or city before publishing.');
      setStep(4);
      return;
    }
    if (form.sellerName.trim().length < 2) {
      setError('Real seller name is required to list equipment for sale.');
      setStep(4);
      return;
    }
    const cleanPhone = normalizeIndianPhone(form.phone);
    if (!cleanPhone) {
      setError(
        'Please enter a valid 10-digit Indian mobile number. It stays private and is never shown publicly.'
      );
      setStep(4);
      return;
    }

    setSubmitting(true);
    try {
      const now = new Date().toISOString();

      // Save real contact details privately on the user's profile (admin & owner only)
      await setDoc(
        doc(db, 'users', user.uid),
        {
          uid: user.uid,
          email: user.email ?? '',
          displayName: form.sellerName.trim(),
          phone: cleanPhone,
          state: form.state,
          city: form.city.trim(),
          lastActiveAt: now,
        },
        { merge: true }
      );

      // Publish listing with compressed uploaded photos (never exposing seller phone)
      const uploadedPhotos = photoPreviews.map((p) => p.url);
      const docRef = await addDoc(collection(db, 'listings'), {
        userId: user.uid,
        status: 'active',
        category: form.category,
        brand: form.brand,
        title: form.title.trim(),
        year: Number(form.year) || null,
        hours: form.hours ? Number(form.hours) : null,
        description: form.description.trim(),
        price: numericPrice,
        state: form.state,
        city: form.city.trim(),
        location: `${form.city.trim()}, ${form.state}`,
        sellerName: form.sellerName.trim(),
        image: uploadedPhotos[0] || '',
        photos: uploadedPhotos,
        views: 0,
        saves: 0,
        created_at: now,
      });

      setPublishedId(docRef.id);
      setPublished(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not publish your listing right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (published) {
    return (
      <div className="pt-32 pb-24 px-4 max-w-2xl mx-auto min-h-screen">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.45, ease: KB_EASE }}
          className="bg-white border border-[var(--kb-line-strong)] rounded-2xl p-10 sm:p-14 text-center shadow-lg"
        >
          <div className="w-16 h-16 rounded-full bg-[#1F5C3A] text-white flex items-center justify-center mx-auto mb-6">
            <Check className="w-8 h-8" strokeWidth={2.5} />
          </div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#1F5C3A] mb-2">
            Listing Published
          </p>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl uppercase text-[#1C1F1A] mb-3">
            Your Ad Is Live
          </h1>
          <p className="text-sm text-[var(--kb-ink-muted)] max-w-md mx-auto mb-4">
            <strong>{form.title || `${form.brand} ${form.category}`}</strong> is saved to your seller dashboard. Buyers can contact you privately via in-website Chat — your phone number stays hidden.
          </p>
          {publishedId && (
            <p className="font-mono-tech text-[11px] text-[var(--kb-ink-subtle)] mb-8">
              Ref ID: {publishedId}
            </p>
          )}
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/dashboard/my-listings"
              className="px-6 py-3.5 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-[0.12em] transition-colors"
            >
              Manage My Listings
            </Link>
            <button
              type="button"
              onClick={() => {
                setPublished(false);
                setPublishedId(null);
                setPhotoPreviews([]);
                setStep(1);
                setForm((prev) => ({
                  ...prev,
                  title: '',
                  hours: '',
                  description: '',
                  price: '',
                }));
              }}
              className="px-6 py-3.5 rounded-md border border-[var(--kb-line-strong)] text-[#1C1F1A] text-xs font-bold uppercase tracking-[0.12em] hover:border-[#1F5C3A] transition-colors"
            >
              List Another
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto min-h-screen">
      {/* Header Band with Interactive Hairline Riffle */}
      <div
        style={hairlineVars}
        className="mb-8 bg-white border border-[var(--kb-line-strong)] rounded-2xl p-6 sm:p-10 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(31,92,58,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(31,92,58,0.045) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1F5C3A] block mb-3">
              Zero Commission · Direct Seller Desk · Private Chat Only
            </span>
            <HairlineRule className="mb-5" />
            <motion.h1
              initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: KB_EASE }}
              className="font-display font-extrabold text-5xl sm:text-6xl uppercase tracking-[-0.025em] leading-[0.9] text-[#1C1F1A]"
            >
              Sell Your <span className="text-[#1F5C3A]">Equipment.</span>
            </motion.h1>
            <p className="font-hindi text-sm text-[var(--kb-ink-muted)] mt-2">
              अपना ट्रैक्टर या कृषि उपकरण सीधे किसानों को बेचें — आपका नंबर सुरक्षित रहता है।
            </p>
          </div>
          <div className="hidden lg:flex lg:col-span-4 justify-end">
            <div className="w-48 rounded-xl border border-[var(--kb-line)] bg-white overflow-hidden shadow-sm">
              <Riffle
                theme="light"
                play
                intensity={0.72}
                label="Interactive card stack representing seller listings"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Split: Wizard + Live Listing Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-5">
          {/* Stepper Bar */}
          <div className="bg-white border border-[var(--kb-line-strong)] rounded-xl p-4">
            <div className="grid grid-cols-5 gap-2">
              {steps.map((s, idx) => {
                const num = idx + 1;
                const isActive = step === num;
                const isDone = step > num;
                const Icon = s.icon;
                return (
                  <button
                    key={s.title}
                    type="button"
                    onClick={() => setStep(num)}
                    className="flex flex-col items-center gap-2 group"
                  >
                    <div
                      className={cn(
                        'w-10 h-10 rounded-lg border flex items-center justify-center transition-all',
                        isActive
                          ? 'bg-[#1F5C3A] border-[#1F5C3A] text-white shadow-md shadow-[#1F5C3A]/20 scale-105'
                          : isDone
                            ? 'bg-[#151C17] border-[#151C17] text-[#56B87F]'
                            : 'bg-[#F7F5EF] border-[var(--kb-line)] text-[var(--kb-ink-subtle)] group-hover:border-[#1F5C3A]'
                      )}
                    >
                      {isDone ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                    </div>
                    <span
                      className={cn(
                        'font-mono-tech text-[10px] uppercase tracking-[0.12em] hidden sm:block',
                        isActive ? 'text-[#1F5C3A] font-bold' : 'text-[var(--kb-ink-subtle)]'
                      )}
                    >
                      {s.title}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-4 h-[3px] w-full bg-[#ECE8DC] rounded-full overflow-hidden">
              <motion.div
                animate={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
                transition={{ duration: 0.35, ease: KB_EASE }}
                className="h-full bg-[#1F5C3A]"
              />
            </div>
          </div>

          {!user && (
            <div className="bg-white border border-[#1F5C3A]/35 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5 text-sm text-[#1C1F1A]">
                <ShieldCheck className="w-5 h-5 text-[#1F5C3A] shrink-0 mt-0.5" />
                <span>
                  Sign in to publish your listing and receive private buyer messages inside KisanBazaar.
                </span>
              </div>
              <Link
                href="/login?redirect=/sell"
                className="shrink-0 px-4 py-2.5 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-[0.1em] text-center"
              >
                Sign In
              </Link>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-2.5 text-sm text-red-800">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Step Content */}
          <div className="bg-white border border-[var(--kb-line-strong)] rounded-xl p-6 sm:p-8 min-h-[370px]">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.26, ease: KB_EASE }}
                >
                  <h2 className="font-display font-extrabold text-3xl uppercase text-[#1C1F1A] mb-6">
                    Select Equipment Category
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {CATEGORIES.map((cat) => {
                      const selected = form.category === cat.name;
                      return (
                        <button
                          key={cat.name}
                          type="button"
                          onClick={() => update('category', cat.name)}
                          className={cn(
                            'p-5 rounded-xl border text-left transition-all',
                            selected
                              ? 'border-[#1F5C3A] bg-[#151C17] text-white shadow-md'
                              : 'border-[var(--kb-line-strong)] bg-[#F7F5EF] text-[#1C1F1A] hover:border-[#1F5C3A]'
                          )}
                        >
                          <span className="font-display font-bold text-xl uppercase block leading-none">
                            {cat.name}
                          </span>
                          <span
                            className={`text-[11px] mt-1.5 block ${
                              selected ? 'text-[#56B87F]' : 'text-[#6A7066]'
                            }`}
                          >
                            {cat.sub}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.26, ease: KB_EASE }}
                  className="space-y-5"
                >
                  <h2 className="font-display font-extrabold text-3xl uppercase text-[#1C1F1A] mb-4">
                    Equipment Details
                  </h2>
                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-2">
                      Listing Title *
                    </label>
                    <input
                      type="text"
                      value={form.title}
                      onChange={(e) => update('title', e.target.value)}
                      placeholder="Ex: Mahindra Arjun Novo 605 DI-i"
                      className="w-full px-4 py-3 bg-[#F7F5EF] border border-[var(--kb-line-strong)] focus:border-[#1F5C3A] rounded-lg text-sm font-semibold outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-2">
                        Brand
                      </label>
                      <select
                        value={form.brand}
                        onChange={(e) => update('brand', e.target.value)}
                        className="w-full px-4 py-3 bg-[#F7F5EF] border border-[var(--kb-line-strong)] focus:border-[#1F5C3A] rounded-lg text-sm font-semibold outline-none"
                      >
                        {BRANDS.map((b) => (
                          <option key={b}>{b}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-2">
                        Model Year
                      </label>
                      <input
                        type="number"
                        value={form.year}
                        onChange={(e) => update('year', e.target.value)}
                        placeholder="2022"
                        className="w-full px-4 py-3 bg-[#F7F5EF] border border-[var(--kb-line-strong)] focus:border-[#1F5C3A] rounded-lg text-sm font-mono-tech font-semibold outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-2">
                        Hours Run
                      </label>
                      <input
                        type="number"
                        value={form.hours}
                        onChange={(e) => update('hours', e.target.value)}
                        placeholder="450"
                        className="w-full px-4 py-3 bg-[#F7F5EF] border border-[var(--kb-line-strong)] focus:border-[#1F5C3A] rounded-lg text-sm font-mono-tech font-semibold outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-2">
                      Condition Notes
                    </label>
                    <textarea
                      rows={4}
                      value={form.description}
                      onChange={(e) => update('description', e.target.value)}
                      placeholder="Share tyre condition, service history, RC/insurance status..."
                      className="w-full px-4 py-3 bg-[#F7F5EF] border border-[var(--kb-line-strong)] focus:border-[#1F5C3A] rounded-lg text-sm outline-none resize-none"
                    />
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.26, ease: KB_EASE }}
                >
                  <h2 className="font-display font-extrabold text-3xl uppercase text-[#1C1F1A] mb-2">
                    Equipment Photos
                  </h2>
                  <p className="text-xs text-[var(--kb-ink-muted)] mb-5">
                    Add up to 4 clear photos (front, rear PTO, tyre tread, hour-meter) to preview how your ad looks.
                  </p>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(e) => handleFilesSelected(e.target.files)}
                  />

                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => {
                      e.preventDefault();
                      handleFilesSelected(e.dataTransfer.files);
                    }}
                    className="w-full border-2 border-dashed border-[var(--kb-line-strong)] hover:border-[#1F5C3A] rounded-xl p-10 text-center bg-[#F7F5EF] transition-colors cursor-pointer"
                  >
                    <UploadCloud className="w-9 h-9 text-[#1F5C3A] mx-auto mb-3" />
                    <p className="font-bold text-sm text-[#1C1F1A]">
                      {processingPhotos ? 'Optimizing & attaching photos...' : 'Click or drag equipment photos here'}
                    </p>
                    <p className="font-mono-tech text-[11px] text-[var(--kb-ink-subtle)] mt-1">
                      JPG, PNG or WEBP · Up to 4 images · Saved directly with your card
                    </p>
                  </button>

                  {photoPreviews.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
                      {photoPreviews.map((p, idx) => (
                        <div
                          key={p.url}
                          className="relative aspect-[4/3] rounded-lg overflow-hidden border border-[var(--kb-line-strong)] bg-[#ECE8DC]"
                        >
                          <img src={p.url} alt={p.name} className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => removePhoto(idx)}
                            aria-label={`Remove ${p.name}`}
                            className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-[#151C17]/85 text-white flex items-center justify-center"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step-4"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.26, ease: KB_EASE }}
                  className="space-y-5"
                >
                  <h2 className="font-display font-extrabold text-3xl uppercase text-[#1C1F1A] mb-4">
                    Price &amp; Private Contact
                  </h2>
                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-2">
                      Expected Price (INR) *
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono-tech font-bold text-[#1F5C3A]">
                        ₹
                      </span>
                      <input
                        type="number"
                        value={form.price}
                        onChange={(e) => update('price', e.target.value)}
                        placeholder="650000"
                        className="w-full pl-9 pr-4 py-3.5 bg-[#F7F5EF] border border-[var(--kb-line-strong)] focus:border-[#1F5C3A] rounded-lg font-mono-tech text-xl font-bold text-[#1C1F1A] outline-none"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-2">
                        State
                      </label>
                      <select
                        value={form.state}
                        onChange={(e) => update('state', e.target.value)}
                        className="w-full px-4 py-3 bg-[#F7F5EF] border border-[var(--kb-line-strong)] focus:border-[#1F5C3A] rounded-lg text-sm font-semibold outline-none"
                      >
                        {STATES.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-2">
                        District / City *
                      </label>
                      <input
                        type="text"
                        value={form.city}
                        onChange={(e) => update('city', e.target.value)}
                        placeholder="Ludhiana"
                        className="w-full px-4 py-3 bg-[#F7F5EF] border border-[var(--kb-line-strong)] focus:border-[#1F5C3A] rounded-lg text-sm font-semibold outline-none"
                      />
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[var(--kb-line)] space-y-4">
                    <div className="flex items-start gap-2.5 bg-[#1F5C3A]/6 border border-[#1F5C3A]/20 rounded-lg p-3.5">
                      <ShieldCheck className="w-4 h-4 text-[#1F5C3A] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#1C1F1A]">
                          Required Seller Contact Details (Kept Private)
                        </p>
                        <p className="text-xs text-[var(--kb-ink-muted)] mt-0.5">
                          Your real phone number is saved privately on your profile and never shown on the public listing — buyers contact you via in-website Chat.
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.sellerName}
                          onChange={(e) => update('sellerName', e.target.value)}
                          placeholder="Your real name"
                          className="w-full px-4 py-3 bg-[#F7F5EF] border border-[var(--kb-line-strong)] focus:border-[#1F5C3A] rounded-lg text-sm font-semibold outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-2">
                          Mobile Number (Private) *
                        </label>
                        <input
                          type="tel"
                          required
                          value={form.phone}
                          onChange={(e) => update('phone', e.target.value)}
                          placeholder="10-digit mobile number"
                          className="w-full px-4 py-3 bg-[#F7F5EF] border border-[var(--kb-line-strong)] focus:border-[#1F5C3A] rounded-lg text-sm font-mono-tech font-semibold outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 5 && (
                <motion.div
                  key="step-5"
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.26, ease: KB_EASE }}
                >
                  <h2 className="font-display font-extrabold text-3xl uppercase text-[#1C1F1A] mb-6">
                    Review Listing Summary
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-[var(--kb-line)] border border-[var(--kb-line)] rounded-xl overflow-hidden">
                    {[
                      ['Category', form.category],
                      ['Brand', form.brand],
                      ['Title', form.title || '—'],
                      ['Year', form.year],
                      ['Hours Run', form.hours ? `${form.hours} hrs` : '—'],
                      ['Asking Price', form.price ? formatPrice(Number(form.price)) : '—'],
                      ['State', form.state],
                      ['District', form.city || '—'],
                      ['Photos Selected', `${photoPreviews.length} preview(s)`],
                      ['Seller Name', form.sellerName || 'Required'],
                      ['Phone (Private)', form.phone ? `${form.phone} (hidden)` : 'Required'],
                      ['Listing Fee', '₹0 (Free)'],
                    ].map(([label, value]) => (
                      <div key={label} className="bg-[#F7F5EF] p-4">
                        <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--kb-ink-subtle)]">
                          {label}
                        </p>
                        <p className="font-bold text-sm text-[#1C1F1A] mt-1">{value}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer Navigation */}
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              disabled={step === 1}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[var(--kb-line-strong)] bg-white text-xs font-bold uppercase tracking-[0.1em] text-[#1C1F1A] disabled:opacity-30 disabled:pointer-events-none hover:border-[#1F5C3A] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" /> Back
            </button>

            {step < steps.length ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(steps.length, s + 1))}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-[0.12em] transition-colors"
              >
                Continue <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={submitting}
                onClick={handlePublish}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg bg-[#1F5C3A] hover:bg-[#16442A] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-[0.12em] transition-colors shadow-md shadow-[#1F5C3A]/20"
              >
                {submitting ? (
                  <>
                    Publishing <Loader2 className="w-4 h-4 animate-spin" />
                  </>
                ) : (
                  <>
                    Publish Listing <CheckCircle2 className="w-4 h-4" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Sticky Live Buyer Preview Card */}
        <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-24">
          <div className="bg-white border border-[var(--kb-line-strong)] rounded-xl overflow-hidden shadow-sm">
            <div className="px-4 py-2.5 bg-[#151C17] text-white flex items-center justify-between">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#56B87F]">
                Live Buyer Preview
              </span>
              <span className="font-mono-tech text-[10px] text-[#9BB0A1]">
                {readyPct}% ready
              </span>
            </div>

            <div className="aspect-[16/10] bg-gradient-to-br from-white via-[#F7F5EF] to-[#ECE8DC] relative flex items-center justify-center overflow-hidden">
              {photoPreviews[0] ? (
                <img
                  src={photoPreviews[0].url}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center p-4">
                  <Tractor className="w-10 h-10 text-[#1F5C3A]/40 mx-auto mb-1.5" />
                  <p className="font-mono-tech text-[10px] uppercase text-[#6A7066]">
                    {form.category} photo preview
                  </p>
                </div>
              )}
              <span className="absolute top-3 left-3 font-mono-tech text-[9px] font-bold uppercase tracking-[0.12em] bg-[#1F5C3A] text-white px-2.5 py-1 rounded-full">
                {form.brand}
              </span>
            </div>

            <div className="p-4 space-y-3">
              <div>
                <p className="font-mono-tech text-[10px] uppercase text-[#6A7066]">
                  {form.category} · {form.year}
                </p>
                <h3 className="font-display font-extrabold text-2xl uppercase text-[#1C1F1A] leading-tight truncate">
                  {form.title || `${form.brand} ${form.category}`}
                </h3>
                <p className="text-xs text-[var(--kb-ink-muted)] mt-1 flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-[#1F5C3A]" />
                  {form.city || 'District'}, {form.state}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[var(--kb-line)]">
                <div>
                  <p className="font-mono-tech text-xl font-bold text-[#1F5C3A] leading-none">
                    {Number(form.price) > 0 ? formatPrice(Number(form.price)) : '₹ —'}
                  </p>
                  <p className="font-mono-tech text-[10px] text-[#6A7066] mt-1 flex items-center gap-1">
                    <Gauge className="w-3 h-3" /> {form.hours ? `${form.hours} hrs` : 'Hours TBD'}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-[#1F5C3A] text-white text-[11px] font-bold uppercase tracking-wider">
                  <MessageSquare className="w-3.5 h-3.5" /> Chat
                </span>
              </div>
            </div>
          </div>

          {/* Completion Checklist */}
          <div className="bg-white border border-[var(--kb-line-strong)] rounded-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.14em] text-[#5C6358]">
                Listing Readiness
              </span>
              <span className="font-mono-tech text-xs font-bold text-[#1F5C3A]">
                {readyPct}%
              </span>
            </div>
            <div className="h-1.5 w-full bg-[#ECE8DC] rounded-full overflow-hidden">
              <motion.div
                animate={{ width: `${readyPct}%` }}
                transition={{ duration: 0.4, ease: KB_EASE }}
                className="h-full bg-[#1F5C3A]"
              />
            </div>
            <ul className="space-y-2 pt-1">
              {checklist.map((c) => (
                <li
                  key={c.label}
                  className="flex items-center gap-2 text-xs text-[#4B5247]"
                >
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      c.done ? 'text-[#1F5C3A]' : 'text-[#C8C1B1]'
                    }`}
                  />
                  <span className={c.done ? 'font-semibold text-[#1C1F1A]' : ''}>
                    {c.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
