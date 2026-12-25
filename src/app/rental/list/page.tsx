'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

/* ─── Types ──────────────────────────────────────────────── */
type Step = { num: string; icon: string; title: string; desc: string };
type Benefit = { icon: string; title: string; desc: string; highlight: string };
type FAQ = { q: string; a: string };

type FormState = {
    equipName: string;
    category: string;
    brand: string;
    model: string;
    year: string;
    hp: string;
    condition: string;
    priceHour: string;
    priceDay: string;
    district: string;
    pincode: string;
    availability: string;
    delivery: boolean;
    name: string;
    phone: string;
    aadhaar: string;
    agreeTerms: boolean;
};

/* ─── Constants ──────────────────────────────────────────── */
const STEPS: Step[] = [
    { num: '01', icon: '📋', title: 'Fill the Form', desc: 'Add equipment details, pricing and your contact info.' },
    { num: '02', icon: '✅', title: 'Get Verified', desc: 'Our team verifies your equipment & Aadhaar within 24 hrs.' },
    { num: '03', icon: '📢', title: 'Go Live', desc: 'Your listing appears to thousands of farmers instantly.' },
    { num: '04', icon: '💰', title: 'Earn Every Rental', desc: 'Receive payment directly. No hidden commission fees.' },
];

const BENEFITS: Benefit[] = [
    { icon: '💸', title: 'Earn Extra Income', desc: 'Your idle tractor or implement earns money while not in use.', highlight: '₹8,000+/month avg.' },
    { icon: '🛡️', title: 'Damage Insurance', desc: 'Optional cover protects your equipment against accidental damage.', highlight: 'Up to ₹50,000 cover' },
    { icon: '⭐', title: 'Build Your Reputation', desc: 'Get ratings & reviews from renters. Top hosts earn premium rates.', highlight: 'Verified badge' },
    { icon: '📞', title: 'Dedicated Support', desc: 'Our team handles disputes & booking issues on your behalf.', highlight: '24/7 helpline' },
];

const CATEGORIES = ['Tractor', 'Harvester', 'Rotavator', 'Cultivator', 'Sprayer', 'Plough', 'Thresher', 'Pump Set', 'Other'];
const BRANDS = ['Mahindra', 'Sonalika', 'John Deere', 'New Holland', 'TAFE', 'Eicher', 'Indo Farm', 'Other'];
const CONDITIONS = ['Excellent (like new)', 'Good (well maintained)', 'Fair (functional, minor wear)', 'Needs minor repairs'];
const DISTRICTS = ['Ambala', 'Hisar', 'Kaithal', 'Karnal', 'Kurukshetra', 'Panipat', 'Rohtak', 'Sirsa', 'Sonipat', 'Yamunanagar'];
const AVAILS = ['Weekdays only', 'Weekends only', 'All days', 'Custom schedule'];

const FAQS: FAQ[] = [
    { q: 'Is there any fee to list my equipment?', a: 'No — listing is completely free. We only take a small 5% service fee per completed booking, so you only pay when you earn.' },
    { q: 'How do I receive payment?', a: 'Payments are transferred directly to your bank account or UPI within 24 hours of rental completion.' },
    { q: 'What happens if a renter damages my equipment?', a: 'Optional damage protection covers accidental damage up to ₹50,000. We also collect a refundable security deposit from renters.' },
    { q: 'Can I set my own rental price?', a: 'Yes — you set both hourly and daily rates. Our smart pricing tool can suggest competitive rates based on your area.' },
    { q: 'How long does verification take?', a: 'Our team reviews your listing and Aadhaar details within 24 hours. Most listings go live on the same day.' },
];

/* ─── Helpers ────────────────────────────────────────────── */
function useInView(ref: React.RefObject<HTMLElement>) {
    const [v, setV] = useState(false);
    useEffect(() => {
        const el = ref.current; if (!el) return;
        const ob = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); ob.disconnect(); } }, { threshold: 0.1 });
        ob.observe(el); return () => ob.disconnect();
    }, [ref]);
    return v;
}

const EMPTY: FormState = {
    equipName: '', category: '', brand: '', model: '', year: '', hp: '', condition: '',
    priceHour: '', priceDay: '', district: '', pincode: '', availability: '', delivery: false,
    name: '', phone: '', aadhaar: '', agreeTerms: false,
};

/* ─── Sub-components ─────────────────────────────────────── */
function Field({ label, id, type = 'text', value, onChange, placeholder, required = false, half = false }: {
    label: string; id: string; type?: string; value: string; onChange: (v: string) => void;
    placeholder?: string; required?: boolean; half?: boolean;
}) {
    return (
        <div className={`flex flex-col gap-1.5 ${half ? '' : ''}`}>
            <label htmlFor={id} className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                {label}{required && <span className="text-[#1F5C3A] ml-0.5">*</span>}
            </label>
            <input id={id} type={type} value={value} placeholder={placeholder}
                onChange={e => onChange(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#fafaf8] text-sm text-slate-800 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-400 transition-all duration-200"
            />
        </div>
    );
}

function Select({ label, id, value, onChange, options, placeholder, required = false }: {
    label: string; id: string; value: string; onChange: (v: string) => void;
    options: string[]; placeholder?: string; required?: boolean;
}) {
    return (
        <div className="flex flex-col gap-1.5">
            <label htmlFor={id} className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                {label}{required && <span className="text-[#1F5C3A] ml-0.5">*</span>}
            </label>
            <select id={id} value={value} onChange={e => onChange(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#fafaf8] text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/25 focus:border-emerald-400 transition-all duration-200 appearance-none"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '14px' }}
            >
                {placeholder && <option value="">{placeholder}</option>}
                {options.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
        </div>
    );
}

function SectionCard({ title, subtitle, icon, children, index }: {
    title: string; subtitle: string; icon: string; children: React.ReactNode; index: number;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const vis = useInView(ref as React.RefObject<HTMLElement>);
    return (
        <div ref={ref}
            className={`bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden transition-all duration-700 ease-out ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
            style={{ transitionDelay: `${index * 80}ms` }}
        >
            <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-3 bg-slate-50/50">
                <div className="w-9 h-9 rounded-xl bg-emerald-900 flex items-center justify-center text-lg">{icon}</div>
                <div>
                    <h3 className="display font-black text-sm text-emerald-950">{title}</h3>
                    <p className="text-[10px] text-slate-400 font-medium">{subtitle}</p>
                </div>
            </div>
            <div className="p-6">{children}</div>
        </div>
    );
}

function FaqItem({ faq, idx }: { faq: FAQ; idx: number }) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const vis = useInView(ref as React.RefObject<HTMLElement>);
    return (
        <div ref={ref}
            className={`border border-slate-200 rounded-2xl overflow-hidden transition-all duration-500 ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{ transitionDelay: `${idx * 70}ms` }}
        >
            <button onClick={() => setOpen(o => !o)}
                className="w-full text-left flex items-center justify-between px-5 py-4 bg-white hover:bg-slate-50 transition-colors"
            >
                <span className="text-sm font-semibold text-slate-800">{faq.q}</span>
                <span className={`shrink-0 w-5 h-5 rounded-full border-2 border-emerald-500 flex items-center justify-center text-emerald-600 transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m-8-8h16" />
                    </svg>
                </span>
            </button>
            {open && (
                <div className="px-5 pb-4 bg-emerald-50/40 border-t border-slate-100">
                    <p className="text-sm text-slate-600 leading-relaxed pt-3">{faq.a}</p>
                </div>
            )}
        </div>
    );
}

/* ─── Success Screen ─────────────────────────────────────── */
function SuccessScreen() {
    return (
        <div className="min-h-screen bg-[#f5f3ee] flex items-center justify-center px-4">
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xl max-w-md w-full p-10 text-center" style={{ animation: 'popIn .5s cubic-bezier(0.175,0.885,0.32,1.275) both' }}>
                <div className="w-20 h-20 rounded-full bg-emerald-100 border-4 border-emerald-400 flex items-center justify-center mx-auto mb-5" style={{ animation: 'popIn .5s cubic-bezier(0.175,0.885,0.32,1.275) both .15s' }}>
                    <svg className="w-9 h-9 text-emerald-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h2 className="display text-2xl font-black text-emerald-900 mb-2">Listing Submitted!</h2>
                <p className="text-slate-500 text-sm max-w-xs mx-auto mb-1">
                    Our team will verify your equipment and Aadhaar details within <strong className="text-slate-700">24 hours</strong>.
                </p>
                <p className="text-xs text-slate-400 mb-8">
                    Reference: <span className="font-mono font-bold text-emerald-700">KBL-{Math.floor(Math.random() * 90000) + 10000}</span>
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Link href="/rental" className="bg-emerald-900 text-white text-sm font-bold px-6 py-3 rounded-xl hover:bg-emerald-800 transition-all hover:scale-105 active:scale-95">
                        Browse Rentals
                    </Link>
                    <Link href="/" className="border border-slate-200 text-slate-700 text-sm font-semibold px-6 py-3 rounded-xl hover:bg-slate-50 transition-all hover:scale-105 active:scale-95">
                        Go Home
                    </Link>
                </div>
            </div>
        </div>
    );
}

/* ─── Page ───────────────────────────────────────────────── */
export default function RentalListPage() {
    const [data, setData] = useState<FormState>(EMPTY);
    const [done, setDone] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

    useEffect(() => { setMounted(true); }, []);

    function set(k: keyof FormState, v: string | boolean) {
        setData(prev => ({ ...prev, [k]: v }));
        setErrors(prev => ({ ...prev, [k]: '' }));
    }

    function validate() {
        const e: typeof errors = {};
        if (!data.category) e.category = 'Required';
        if (!data.brand) e.brand = 'Required';
        if (!data.condition) e.condition = 'Required';
        if (!data.priceDay) e.priceDay = 'Required';
        if (!data.district) e.district = 'Required';
        if (!data.name) e.name = 'Required';
        if (!data.phone) e.phone = 'Required';
        if (!data.agreeTerms) e.agreeTerms = 'You must agree to the terms';
        setErrors(e);
        return Object.keys(e).length === 0;
    }

    function submit() {
        if (validate()) setDone(true);
    }

    if (done) return <SuccessScreen />;

    return (
        <div className="min-h-screen bg-[#f5f3ee]">
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=DM+Sans:wght@400;500;600&display=swap');
        * { font-family: 'DM Sans', sans-serif; }
        .display { font-family: 'Syne', sans-serif; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)} }
        @keyframes popIn  { from{opacity:0;transform:scale(0.5)}to{opacity:1;transform:scale(1)} }
        @keyframes floatY { 0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)} }
        @keyframes spin   { to{transform:rotate(360deg)} }
        .float { animation: floatY 3.5s ease-in-out infinite; }
      `}</style>

            {/* ── TOP BAR ──────────────────────────────────────── */}
            <div className="bg-emerald-900 text-white px-4 py-4 sticky top-0 z-50">
                <div className="max-w-4xl mx-auto flex items-center justify-between">
                    <Link href="/rental" className="flex items-center gap-2 text-emerald-300 hover:text-white text-sm font-medium transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                        </svg>
                        Equipment Rental
                    </Link>
                    <span className="display text-xs font-black uppercase tracking-widest text-[#56B87F]">List Your Equipment</span>
                    <span className="text-xs text-emerald-400 font-semibold hidden sm:block">Free to list</span>
                </div>
            </div>

            {/* ── HERO ─────────────────────────────────────────── */}
            <section className="relative overflow-hidden bg-emerald-950 text-white pt-16 pb-24 px-4">
                <div className="absolute inset-0 opacity-[0.035]"
                    style={{ backgroundImage: 'repeating-linear-gradient(45deg,#fff 0,#fff 1px,transparent 0,transparent 50%)', backgroundSize: '24px 24px' }} />
                <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-emerald-800/30" />
                <svg className="absolute left-10 bottom-10 opacity-[0.05] pointer-events-none hidden lg:block" style={{ animation: 'spin 40s linear infinite' }} width="200" height="200" viewBox="0 0 100 100">
                    <path d="M43 5h14l2 8a30 30 0 0 1 9 4l8-3 10 10-3 8a30 30 0 0 1 4 9l8 2v14l-8 2a30 30 0 0 1-4 9l3 8-10 10-8-3a30 30 0 0 1-9 4l-2 8H43l-2-8a30 30 0 0 1-9-4l-8 3-10-10 3-8a30 30 0 0 1-4-9l-8-2V43l8-2a30 30 0 0 1 4-9l-3-8 10-10 8 3a30 30 0 0 1 9-4l2-8z" fill="white" />
                    <circle cx="50" cy="50" r="18" fill="white" />
                </svg>

                <div className={`relative max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-10 transition-opacity duration-700 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
                    <div className="flex-1 text-center md:text-left">
                        <div className="inline-flex items-center gap-2 bg-emerald-900 border border-emerald-800 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest text-emerald-300 mb-5"
                            style={{ animation: 'fadeUp .5s ease both .1s' }}>
                            💰 Earn From Your Equipment
                        </div>
                        <h1 className="display text-4xl sm:text-5xl font-black leading-[1.08] mb-4"
                            style={{ animation: 'fadeUp .6s ease both .2s' }}>
                            Turn Idle Gear<br />Into <span className="text-[#56B87F]">Income</span>
                        </h1>
                        <p className="text-emerald-200 text-base leading-relaxed max-w-md mx-auto md:mx-0 mb-6"
                            style={{ animation: 'fadeUp .6s ease both .35s' }}>
                            List your tractor, harvester or implements on KisanBazaar and start earning from farmers in your district.
                        </p>
                        <div className="flex flex-wrap gap-3 justify-center md:justify-start" style={{ animation: 'fadeUp .6s ease both .5s' }}>
                            {['Free to list', 'Verified renters', 'Earn ₹8,000+/mo'].map(t => (
                                <span key={t} className="flex items-center gap-1.5 bg-emerald-900/60 border border-emerald-800 text-emerald-300 text-xs font-semibold px-3 py-1.5 rounded-full">
                                    <svg className="w-3 h-3 text-[#56B87F]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                                    {t}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* floating emoji */}
                    <div className="float shrink-0 text-[100px] sm:text-[130px] select-none leading-none drop-shadow-2xl">
                        🚜
                    </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 60 C360 0 1080 0 1440 60 V60 H0 Z" fill="#f5f3ee" />
                    </svg>
                </div>
            </section>

            {/* ── BENEFITS ─────────────────────────────────────── */}
            <section className="py-14 px-4">
                <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {BENEFITS.map((b, i) => {
                        const ref = useRef<HTMLDivElement>(null);
                        const vis = useInView(ref as React.RefObject<HTMLElement>);
                        return (
                            <div key={b.title} ref={ref}
                                className={`bg-white rounded-2xl border border-slate-100 shadow-sm p-5 transition-all duration-600 ease-out ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                                style={{ transitionDelay: `${i * 80}ms` }}>
                                <div className="text-3xl mb-3">{b.icon}</div>
                                <div className="inline-block text-[9px] font-black uppercase tracking-widest bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full mb-2">{b.highlight}</div>
                                <h4 className="font-bold text-slate-800 text-sm mb-1">{b.title}</h4>
                                <p className="text-slate-500 text-xs leading-relaxed">{b.desc}</p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* ── HOW IT WORKS ─────────────────────────────────── */}
            <section className="py-12 px-4 bg-emerald-950 relative overflow-hidden">
                <div className="absolute inset-0 opacity-[0.03]"
                    style={{ backgroundImage: 'repeating-linear-gradient(-45deg,#fff 0,#fff 1px,transparent 0,transparent 50%)', backgroundSize: '20px 20px' }} />
                <div className="relative max-w-4xl mx-auto">
                    <div className="text-center mb-10">
                        <h2 className="display text-2xl sm:text-3xl font-black text-white">
                            List in <span className="text-[#56B87F]">4 Simple Steps</span>
                        </h2>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                        {STEPS.map((s, i) => {
                            const ref = useRef<HTMLDivElement>(null);
                            const vis = useInView(ref as React.RefObject<HTMLElement>);
                            return (
                                <div key={s.num} ref={ref}
                                    className={`text-center transition-all duration-700 ease-out ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
                                    style={{ transitionDelay: `${i * 100}ms` }}>
                                    <div className="w-12 h-12 rounded-2xl bg-emerald-900/60 border border-emerald-800 flex items-center justify-center text-2xl mx-auto mb-2">{s.icon}</div>
                                    <div className="text-[#56B87F] font-black text-xs mb-1">{s.num}</div>
                                    <h4 className="font-bold text-white text-xs mb-1">{s.title}</h4>
                                    <p className="text-emerald-400 text-[10px] leading-relaxed">{s.desc}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── FORM ─────────────────────────────────────────── */}
            <section className="py-14 px-4">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-10">
                        <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-3">
                            Listing Form
                        </span>
                        <h2 className="display text-3xl sm:text-4xl font-black text-emerald-950">
                            List Your Equipment
                        </h2>
                        <p className="text-slate-500 text-sm mt-2">Takes less than 5 minutes. Fields marked <span className="text-[#1F5C3A] font-bold">*</span> are required.</p>
                    </div>

                    <div className="space-y-5">

                        {/* Section 1: Equipment Details */}
                        <SectionCard title="Equipment Details" subtitle="Tell us about what you're listing" icon="🚜" index={0}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Select label="Equipment Category" id="category" value={data.category} onChange={v => set('category', v)} options={CATEGORIES} placeholder="Select category…" required />
                                <Select label="Brand" id="brand" value={data.brand} onChange={v => set('brand', v)} options={BRANDS} placeholder="Select brand…" required />
                                <Field label="Model Name" id="model" value={data.model} onChange={v => set('model', v)} placeholder="e.g. 575 DI, TC5.30" />
                                <Field label="Year of Manufacture" id="year" type="number" value={data.year} onChange={v => set('year', v)} placeholder="e.g. 2019" />
                                <Field label="Engine Power (HP)" id="hp" value={data.hp} onChange={v => set('hp', v)} placeholder="e.g. 45" />
                                <Select label="Equipment Condition" id="condition" value={data.condition} onChange={v => set('condition', v)} options={CONDITIONS} placeholder="Select condition…" required />
                            </div>
                            <div className="mt-4">
                                <Field label="Equipment Name / Title" id="equipName" value={data.equipName} onChange={v => set('equipName', v)} placeholder="e.g. Mahindra 575 DI — 45HP Tractor" />
                            </div>
                            {(errors.category || errors.brand || errors.condition) && (
                                <p className="text-xs text-rose-500 mt-2">Please fill all required fields above.</p>
                            )}
                        </SectionCard>

                        {/* Section 2: Pricing */}
                        <SectionCard title="Rental Pricing" subtitle="Set your own rates" icon="💰" index={1}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Field label="Price per Hour (₹)" id="priceHour" type="number" value={data.priceHour} onChange={v => set('priceHour', v)} placeholder="e.g. 350" />
                                <Field label="Price per Day (₹)" id="priceDay" type="number" value={data.priceDay} onChange={v => set('priceDay', v)} placeholder="e.g. 2200" required />
                            </div>
                            <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 flex gap-2">
                                <span className="shrink-0">💡</span>
                                <span>Similar equipment in your area rents for <strong>₹250–₹500/hr</strong> and <strong>₹1,500–₹3,000/day</strong>. Competitive pricing gets more bookings.</span>
                            </div>
                            {errors.priceDay && <p className="text-xs text-rose-500 mt-2">Daily price is required.</p>}
                        </SectionCard>

                        {/* Section 3: Location & Availability */}
                        <SectionCard title="Location & Availability" subtitle="Where is your equipment located?" icon="📍" index={2}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Select label="District" id="district" value={data.district} onChange={v => set('district', v)} options={DISTRICTS} placeholder="Select district…" required />
                                <Field label="Pincode" id="pincode" value={data.pincode} onChange={v => set('pincode', v)} placeholder="e.g. 136027" />
                                <Select label="Availability" id="avail" value={data.availability} onChange={v => set('availability', v)} options={AVAILS} placeholder="Select schedule…" />
                            </div>
                            <div className="mt-4 flex items-start gap-3 p-4 rounded-xl bg-sky-50 border border-sky-200">
                                <button type="button" onClick={() => set('delivery', !data.delivery)}
                                    className={`mt-0.5 shrink-0 w-11 h-6 rounded-full transition-all duration-300 relative ${data.delivery ? 'bg-emerald-500' : 'bg-slate-200'}`}>
                                    <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-300 ${data.delivery ? 'translate-x-5' : 'translate-x-0'}`} />
                                </button>
                                <div>
                                    <p className="text-sm font-semibold text-slate-700">Offer Doorstep Delivery</p>
                                    <p className="text-xs text-slate-500 mt-0.5">Deliver your equipment to the renter's location (you set extra delivery charges).</p>
                                </div>
                            </div>
                            {errors.district && <p className="text-xs text-rose-500 mt-2">District is required.</p>}
                        </SectionCard>

                        {/* Section 4: Owner Details */}
                        <SectionCard title="Your Details" subtitle="Verified owners earn more trust" icon="👤" index={3}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Field label="Full Name" id="name" value={data.name} onChange={v => set('name', v)} placeholder="Ranjit Singh" required />
                                <Field label="Mobile Number" id="phone" type="tel" value={data.phone} onChange={v => set('phone', v)} placeholder="+91 98765 43210" required />
                                <div className="sm:col-span-2">
                                    <Field label="Aadhaar Number (for verification)" id="aadhaar" value={data.aadhaar} onChange={v => set('aadhaar', v)} placeholder="XXXX XXXX XXXX" />
                                    <p className="text-[10px] text-slate-400 mt-1 ml-1">🔒 Aadhaar is encrypted & used only for identity verification. Not shared publicly.</p>
                                </div>
                            </div>
                            {(errors.name || errors.phone) && <p className="text-xs text-rose-500 mt-2">Name and phone are required.</p>}
                        </SectionCard>

                        {/* Terms + Submit */}
                        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                            <label className="flex items-start gap-3 cursor-pointer">
                                <button type="button" onClick={() => set('agreeTerms', !data.agreeTerms)}
                                    className={`mt-0.5 shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200 ${data.agreeTerms ? 'bg-emerald-600 border-emerald-600' : 'border-slate-300 bg-white'}`}>
                                    {data.agreeTerms && <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>}
                                </button>
                                <span className="text-xs text-slate-600 leading-relaxed">
                                    I agree to the <Link href="/terms" className="text-emerald-700 font-semibold underline">Terms & Conditions</Link> and <Link href="/privacy" className="text-emerald-700 font-semibold underline">Privacy Policy</Link>. I confirm that the information provided is accurate and the equipment is available for rental.
                                </span>
                            </label>
                            {errors.agreeTerms && <p className="text-xs text-rose-500 mt-2">{errors.agreeTerms}</p>}

                            <button type="button" onClick={submit}
                                className="w-full mt-5 bg-[#1F5C3A] hover:bg-[#16442A] text-emerald-950 font-black text-sm py-4 rounded-xl transition-all duration-200 hover:scale-[1.01] active:scale-95 shadow-lg shadow-amber-400/20">
                                🚜 Submit Listing for Verification →
                            </button>
                            <p className="text-center text-xs text-slate-400 mt-3">
                                🔒 Free to list · Verification within 24 hrs · No upfront payment
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── FAQs ─────────────────────────────────────────── */}
            <section className="py-14 px-4 bg-[#eeecea]">
                <div className="max-w-2xl mx-auto">
                    <div className="text-center mb-8">
                        <h2 className="display text-2xl sm:text-3xl font-black text-emerald-950">
                            Common Questions
                        </h2>
                    </div>
                    <div className="space-y-3">
                        {FAQS.map((f, i) => <FaqItem key={i} faq={f} idx={i} />)}
                    </div>
                </div>
            </section>
        </div>
    );
}