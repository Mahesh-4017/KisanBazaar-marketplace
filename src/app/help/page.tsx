'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Query } from '@lucasmarkes/hairline/react';
import {
  Tractor,
  Tag,
  GitCompare,
  UserCog,
  Wrench,
  ShieldCheck,
  Mail,
  Clock,
  ChevronDown,
  Search,
  X,
  ArrowUpRight,
  MessageSquare,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { HairlineRule, KB_EASE } from '@/components/motion/MotionPrimitives';

type FaqCategory = 'All' | 'Buying' | 'Selling' | 'Privacy' | 'Rentals';

const topics = [
  {
    icon: Tractor,
    title: 'Buying a Tractor',
    desc: 'Shortlist tractors, request quotes or test drives, and verify documents before buying.',
    href: '/buy',
  },
  {
    icon: Tag,
    title: 'Selling Equipment',
    desc: 'List your machine free with private buyer enquiries through in-website Chat.',
    href: '/sell',
  },
  {
    icon: GitCompare,
    title: 'Compare Specs',
    desc: 'Line up to 3 machines side by side across price, hours run, HP, and model year.',
    href: '/compare',
  },
  {
    icon: UserCog,
    title: 'Account & Profile',
    desc: 'Manage saved listings, seller ads, and your optional private phone number.',
    href: '/dashboard/settings',
  },
  {
    icon: Wrench,
    title: 'Service & Rentals',
    desc: 'Book on-farm repairs, annual maintenance, or request hourly/daily machinery rentals.',
    href: '/repair',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy & Safety',
    desc: 'Your real phone number stays hidden on public listings and is never exposed directly.',
    href: '/dashboard/messages',
  },
];

const faqs: { category: Exclude<FaqCategory, 'All'>; q: string; a: string }[] = [
  {
    category: 'Selling',
    q: 'How do I list my tractor for sale on KisanBazaar?',
    a: 'Open the Sell Equipment page, choose your category, add details and price, and complete your private contact details (name and 10-digit mobile number). Listing is free and your phone number is never shown publicly.',
  },
  {
    category: 'Privacy',
    q: 'Will buyers or visitors see my phone number on my listing?',
    a: 'No. Public listing cards never display your phone number or WhatsApp link. Buyers message you privately inside KisanBazaar Messages. Adding a phone number in your profile is optional for browsing and required only when selling or purchasing.',
  },
  {
    category: 'Buying',
    q: 'How do tractor orders differ from spare parts checkout?',
    a: 'Tractors use Quote Request, Test Drive booking, and private in-site Chat instead of direct checkout. Spare parts and accessories can be added to your cart and completed using test-mode checkout.',
  },
  {
    category: 'Buying',
    q: 'What documents should I verify before finalizing a used tractor?',
    a: 'Always verify the original RC book, valid insurance, chassis and engine numbers, seller ID match, and any pending bank hypothecation NOC during physical inspection.',
  },
  {
    category: 'Rentals',
    q: 'How do equipment rentals work?',
    a: 'Visit the Rental page, toggle hourly or daily sample rate estimates, choose your machine, and submit a booking request with preferred dates and location. You can also coordinate via private in-site Chat.',
  },
  {
    category: 'Privacy',
    q: 'How are product ratings and reviews handled?',
    a: 'Signed-in users can submit 1–5 star ratings and comments on listing pages. Only genuine user reviews stored in Firestore are displayed.',
  },
];

const FAQ_TABS: FaqCategory[] = ['All', 'Buying', 'Selling', 'Privacy', 'Rentals'];

const hairlineVars = {
  '--hairline-plate': '#FFFFFF',
  '--hairline-hi': '#1F5C3A',
  '--hairline-edge': 'rgba(28, 31, 26, 0.5)',
  '--hairline-mid': 'rgba(31, 92, 58, 0.25)',
  '--hairline-lo': 'rgba(28, 31, 26, 0.1)',
  '--hairline-stroke': '0.95',
} as React.CSSProperties;

export default function HelpPage() {
  const prefersReduced = useReducedMotion();
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [faqTab, setFaqTab] = useState<FaqCategory>('All');
  const [query, setQuery] = useState('');

  // Quick support form
  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const q = query.trim().toLowerCase();
  const visibleFaqs = faqs.filter((f) => {
    const matchTab = faqTab === 'All' || f.category === faqTab;
    const matchQ =
      !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q);
    return matchTab && matchQ;
  });

  const handleSupportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const digits = senderPhone.replace(/\D/g, '');
    if (senderName.trim().length < 2) {
      setFormError('Please enter your name.');
      return;
    }
    if (!(digits.length === 10 || (digits.length === 12 && digits.startsWith('91')))) {
      setFormError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (message.trim().length < 6) {
      setFormError('Please write a brief message describing how we can help.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'quote',
          product_name: 'Support Enquiry',
          customer_name: senderName.trim(),
          phone: digits.slice(-10),
          message: message.trim(),
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setFormError(data.error || 'Could not send message. Please try again.');
        return;
      }
      setSent(true);
      setSenderName('');
      setSenderPhone('');
      setMessage('');
    } catch {
      setFormError('Network error while sending message.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-24 pb-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto min-h-screen">
      {/* Header Band with Interactive Hairline <Query /> */}
      <div
        style={hairlineVars}
        className="mb-12 bg-white border border-[var(--kb-line-strong)] rounded-2xl p-6 sm:p-10 relative overflow-hidden"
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

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1F5C3A] block mb-3">
              Farmer Support Center · EN / हिं / ਪੰ / म
            </span>
            <HairlineRule className="mb-6" />
            <motion.h1
              initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: KB_EASE }}
              className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl uppercase tracking-[-0.025em] leading-[0.9] text-[#1C1F1A]"
            >
              How Can We <span className="text-[#1F5C3A]">Help You?</span>
            </motion.h1>
            <p className="text-sm sm:text-base text-[var(--kb-ink-muted)] mt-3 max-w-xl">
              Search quick answers about buying tractors, ordering spare parts, keeping your phone private, and managing your account.
            </p>

            {/* Instant Search Bar */}
            <div className="relative max-w-lg mt-6">
              <Search className="w-4 h-4 text-[var(--kb-ink-subtle)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search help topics or questions..."
                className="w-full pl-10 pr-9 py-3.5 bg-[#F7F5EF] border border-[var(--kb-line-strong)] focus:border-[#1F5C3A] rounded-lg text-sm font-medium outline-none transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear help search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--kb-ink-subtle)] hover:text-[#1C1F1A]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center lg:items-end">
            <div className="w-44 sm:w-52 rounded-xl border border-[var(--kb-line)] bg-white overflow-hidden shadow-sm">
              <Query
                theme="light"
                play
                intensity={0.75}
                label="Interactive question mark representing support and help desk"
              />
            </div>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6A7066] mt-2">
              Direct help &amp; answers
            </span>
          </div>
        </div>
      </div>

      {/* Topic Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
        {topics.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: KB_EASE }}
              whileHover={prefersReduced ? undefined : { y: -4 }}
            >
              <Link
                href={item.href}
                className="group relative flex flex-col justify-between h-full bg-white border border-[var(--kb-line-strong)] hover:border-[#1F5C3A] rounded-xl p-6 transition-all hover:shadow-xl hover:shadow-[#1F5C3A]/10 overflow-hidden"
              >
                <div>
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-11 h-11 rounded-lg bg-[#F7F5EF] border border-[var(--kb-line)] group-hover:bg-[#1F5C3A] group-hover:border-[#1F5C3A] group-hover:text-white text-[#1F5C3A] flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[var(--kb-ink-subtle)] group-hover:text-[#1F5C3A] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <h2 className="font-display font-extrabold text-2xl uppercase tracking-tight text-[#1C1F1A] group-hover:text-[#1F5C3A] transition-colors mb-1.5">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[var(--kb-ink-muted)] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#1F5C3A] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </Link>
            </motion.div>
          );
        })}
      </div>

      {/* FAQ + Private Support Desk */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase text-[#1C1F1A]">
              Frequently Asked Questions
            </h2>
          </div>

          {/* Animated Category Filter Pills */}
          <div className="mb-5 inline-flex flex-wrap items-center gap-1 bg-white border border-[var(--kb-line-strong)] p-1 rounded-lg">
            {FAQ_TABS.map((tab) => {
              const active = faqTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setFaqTab(tab);
                    setOpenIdx(0);
                  }}
                  className={`relative px-3.5 py-1.5 rounded-md text-xs font-bold uppercase tracking-[0.08em] transition-colors overflow-hidden ${
                    active
                      ? 'text-white'
                      : 'text-[var(--kb-ink-muted)] hover:text-[#1C1F1A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="helpFaqPill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 bg-[#1F5C3A] rounded-md z-0"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>

          <div className="border border-[var(--kb-line-strong)] rounded-xl bg-white divide-y divide-[var(--kb-line)] overflow-hidden">
            {visibleFaqs.length === 0 ? (
              <div className="p-10 text-center text-sm text-[var(--kb-ink-muted)]">
                No matching questions found. Try another keyword or message us directly.
              </div>
            ) : (
              visibleFaqs.map((faq, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#F7F5EF] transition-colors"
                    >
                      <div>
                        <span className="font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[#1F5C3A] block mb-1">
                          {faq.category}
                        </span>
                        <span className="font-bold text-sm sm:text-base text-[#1C1F1A]">
                          {faq.q}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#1F5C3A] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.26, ease: KB_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-5 text-sm text-[var(--kb-ink-muted)] leading-relaxed">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Dark Support Desk with Private Chat + Live Enquiry Form */}
        <div className="lg:col-span-5 bg-[#151C17] text-white border border-[#2D3B31] rounded-2xl p-6 sm:p-8 shadow-xl shadow-[#151C17]/15 space-y-6">
          <div>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#56B87F] mb-2">
              Private Support Desk
            </p>
            <h3 className="font-display font-extrabold text-3xl uppercase mb-2">
              Need Personal Help?
            </h3>
            <p className="text-sm text-[#C7D3CC] leading-relaxed">
              Reach out via private in-website Chat or send a quick enquiry right here.
            </p>
          </div>

          <Link
            href="/dashboard/messages?listing=support-desk&item=KisanBazaar%20Support"
            className="w-full h-12 rounded-md bg-white hover:bg-[#56B87F] text-[#151C17] hover:text-[#0E1612] text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 transition-colors"
          >
            <MessageSquare className="w-4 h-4" /> Start Private In-Site Chat
          </Link>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 pt-2 border-t border-white/10">
            <div className="p-3.5 rounded-lg bg-white/5 border border-white/10 flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#56B87F] shrink-0" />
              <div>
                <p className="font-mono-tech text-[9px] uppercase text-[#9BB0A1]">Email Desk</p>
                <p className="text-sm font-semibold">support@kisanbazaar.in</p>
              </div>
            </div>
            <div className="p-3.5 rounded-lg bg-white/5 border border-white/10 flex items-center gap-3">
              <Clock className="w-4 h-4 text-[#56B87F] shrink-0" />
              <div>
                <p className="font-mono-tech text-[9px] uppercase text-[#9BB0A1]">Operating Hours</p>
                <p className="text-sm font-semibold">Mon – Sat · 9:00 AM – 7:00 PM IST</p>
              </div>
            </div>
          </div>

          {/* Working Enquiry Form */}
          <div className="pt-4 border-t border-white/10">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#56B87F] mb-3">
              Send a Quick Enquiry
            </p>
            {sent ? (
              <div className="bg-[#1D2B22] border border-[#56B87F]/40 rounded-lg p-5 text-center space-y-2">
                <CheckCircle2 className="w-7 h-7 text-[#56B87F] mx-auto" />
                <p className="font-bold text-sm">Message Sent</p>
                <p className="text-xs text-[#C7D3CC]">
                  Your enquiry has been saved for the store admin desk.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="text-xs font-bold uppercase tracking-wider text-[#56B87F] hover:underline pt-1"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSupportSubmit} className="space-y-3">
                {formError && (
                  <div className="bg-red-500/15 border border-red-400/40 rounded-md p-2.5 flex items-start gap-2 text-xs text-red-200">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{formError}</span>
                  </div>
                )}
                <input
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 rounded-md bg-white/8 border border-white/15 focus:border-[#56B87F] text-sm text-white placeholder:text-white/45 outline-none"
                />
                <input
                  type="tel"
                  value={senderPhone}
                  onChange={(e) => setSenderPhone(e.target.value)}
                  placeholder="10-digit mobile (private)"
                  className="w-full px-3.5 py-2.5 rounded-md bg-white/8 border border-white/15 focus:border-[#56B87F] text-sm font-mono-tech text-white placeholder:text-white/45 outline-none"
                />
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we help you?"
                  className="w-full px-3.5 py-2.5 rounded-md bg-white/8 border border-white/15 focus:border-[#56B87F] text-sm text-white placeholder:text-white/45 outline-none resize-none"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-11 rounded-md bg-[#1F5C3A] hover:bg-[#56B87F] hover:text-[#0E1612] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 transition-colors"
                >
                  {submitting ? (
                    <>
                      Sending <Loader2 className="w-4 h-4 animate-spin" />
                    </>
                  ) : (
                    <>
                      Send Enquiry <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
