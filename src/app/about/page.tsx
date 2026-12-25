'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Terrain, Hub } from '@lucasmarkes/hairline/react';
import {
  ArrowRight,
  ArrowUpRight,
  Tractor,
  Wrench,
  Package,
  CalendarClock,
  ShieldCheck,
  Smartphone,
  MessageSquareLock,
  CheckCircle2,
  MapPin,
  Mail,
  MessageSquare,
} from 'lucide-react';
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
  HairlineRule,
  SectionHeader,
  MagneticWrap,
  KB_EASE,
} from '@/components/motion/MotionPrimitives';

const offerings = [
  {
    icon: Tractor,
    title: 'Tractors & Machinery',
    desc: 'Browse new and used tractors with specs, horsepower filters, quote requests, and test drive booking.',
    href: '/buy?tab=tractors',
    cta: 'Browse Tractors',
  },
  {
    icon: Package,
    title: 'Spare Parts & Accessories',
    desc: 'Filters, clutch kits, hydraulic pumps, lights, tyres, and canopies with model compatibility and cart checkout.',
    href: '/buy?tab=parts',
    cta: 'Shop Parts',
  },
  {
    icon: Wrench,
    title: 'Field Repair & Service',
    desc: 'Book engine, hydraulic, electrical, tyre, or annual maintenance visits with clear turnaround estimates.',
    href: '/repair/book',
    cta: 'Book Repair',
  },
  {
    icon: CalendarClock,
    title: 'Equipment Rentals',
    desc: 'Compare sample hourly and daily rental rates for tractors, harvesters, and implements during busy seasons.',
    href: '/rental',
    cta: 'View Rentals',
  },
];

const principles = [
  {
    icon: CheckCircle2,
    title: 'Honest Product Info',
    desc: 'Every price is shown in ₹ with clear condition, stock, and sample tags where demo data is used.',
  },
  {
    icon: ShieldCheck,
    title: 'Compatibility First',
    desc: 'Spare parts display SKU numbers and compatible tractor models so buyers can verify fit before ordering.',
  },
  {
    icon: MessageSquareLock,
    title: 'Private In-Site Chat',
    desc: 'Buyers and sellers chat directly inside KisanBazaar — phone numbers stay private until selling or purchasing.',
  },
  {
    icon: Smartphone,
    title: 'Built For Phones',
    desc: 'Multi-language labels (EN, हिं, ਪੰ, म), large tap targets, smooth layouts, and reduced-motion support.',
  },
];

const hairlineLightVars = {
  '--hairline-plate': '#FFFFFF',
  '--hairline-hi': '#1F5C3A',
  '--hairline-edge': 'rgba(28, 31, 26, 0.5)',
  '--hairline-mid': 'rgba(31, 92, 58, 0.25)',
  '--hairline-lo': 'rgba(28, 31, 26, 0.1)',
  '--hairline-stroke': '0.95',
} as React.CSSProperties;

const hairlineDarkVars = {
  '--hairline-plate': '#151C17',
  '--hairline-hi': '#56B87F',
  '--hairline-edge': 'rgba(231, 239, 233, 0.65)',
  '--hairline-mid': 'rgba(86, 184, 127, 0.3)',
  '--hairline-lo': 'rgba(86, 184, 127, 0.14)',
  '--hairline-stroke': '0.95',
} as React.CSSProperties;

export default function AboutPage() {
  const prefersReduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImgY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);

  return (
    <div className="pt-24 pb-24 min-h-screen bg-[#F7F5EF] text-[#1C1F1A]">
      {/* 1. Editorial Hero */}
      <section ref={heroRef} className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.22em] text-[#1F5C3A]">
            About KisanBazaar
          </span>
          <span className="font-hindi text-xs font-medium text-[var(--kb-ink-muted)]">
            किसानों के लिए सीधा और पारदर्शी मंच
          </span>
        </div>

        <HairlineRule className="mb-8" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl uppercase tracking-[-0.025em] leading-[0.88] text-[#1C1F1A] mb-6">
              Powering Farmers With The{' '}
              <span className="text-[#1F5C3A]">Right Machine.</span>
            </h1>
            <p className="text-base sm:text-lg text-[var(--kb-ink-muted)] leading-relaxed max-w-xl mb-8">
              KisanBazaar brings tractors, spare parts, farm accessories, rentals, and repair booking into one straightforward storefront. Clear specifications, simple prices in ₹, and private in-site chat whenever you need help.
            </p>
            <div className="flex flex-wrap gap-3">
              <MagneticWrap strength={0.14}>
                <Link
                  href="/buy"
                  className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-[0.12em] transition-colors"
                >
                  Explore Shop
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </MagneticWrap>
              <Link
                href="/repair/book"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-md border border-[#1F5C3A] text-[#1F5C3A] hover:bg-[#1F5C3A] hover:text-white text-xs font-bold uppercase tracking-[0.12em] transition-colors"
              >
                Book Field Repair
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="relative rounded-xl overflow-hidden border border-[var(--kb-line-strong)] bg-[#151C17] aspect-[16/10] shadow-xl shadow-[#151C17]/10">
              <motion.img
                style={prefersReduced ? undefined : { y: heroImgY }}
                src="/Images/about-hero-fleet.jpg"
                alt="Tractors and agricultural machinery lined up in the field"
                className="w-full h-[112%] -mt-[6%] object-cover will-change-transform"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Dark Platform Offerings Band */}
      <section className="bg-[#151C17] text-[#F7F5EF] py-20 px-4 sm:px-6 lg:px-8 border-y border-[#2D3B31]">
        <div className="max-w-[1440px] mx-auto">
          <SectionHeader
            dark
            index="01"
            eyebrow="What We Offer"
            title="One Place For"
            accent="Your Farm Fleet."
            subtitle="Whether you are choosing a tractor, replacing a worn clutch plate, or booking a mechanic before sowing, everything sits under one roof."
          />

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {offerings.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <motion.div
                    whileHover={prefersReduced ? undefined : { y: -4 }}
                    transition={{ duration: 0.25, ease: KB_EASE }}
                    className="h-full"
                  >
                    <Link
                      href={item.href}
                      className="group relative h-full rounded-xl border border-[#2D3B31] hover:border-[#56B87F]/60 bg-[#1D2720] hover:bg-[#233128] p-6 sm:p-7 flex flex-col justify-between transition-colors overflow-hidden"
                    >
                      <div>
                        <div className="w-11 h-11 rounded-lg border border-[#34463A] bg-[#151C17] text-[#56B87F] flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
                          <Icon className="w-5 h-5" strokeWidth={1.75} />
                        </div>
                        <h3 className="font-display font-extrabold text-2xl uppercase tracking-tight text-white mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#B7C7BC] leading-relaxed">{item.desc}</p>
                      </div>
                      <span className="mt-6 inline-flex items-center gap-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.14em] text-[#56B87F]">
                        {item.cta}
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                      <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#56B87F] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                    </Link>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* 3. How We Designed the Buying Experience */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-5">
            <div
              style={hairlineLightVars}
              className="bg-white border border-[var(--kb-line-strong)] rounded-2xl p-8 sm:p-10 shadow-sm"
            >
              <div className="max-w-[290px] mx-auto">
                <Terrain
                  theme="light"
                  play
                  intensity={0.72}
                  label="Interactive isometric field grid representing KisanBazaar catalog"
                />
              </div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#5C6358] text-center mt-4">
                Structured Catalog · Firebase Backed
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 space-y-6">
            <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1F5C3A] block">
              02 · Why Two Buying Flows
            </span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl uppercase tracking-[-0.02em] leading-[0.94] text-[#1C1F1A]">
              Different Rules For Tractors And <span className="text-[#1F5C3A]">Spare Parts.</span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--kb-ink-muted)] leading-relaxed max-w-2xl">
              Buying a tractor is a major farm decision. That is why tractor pages never push you into an instant checkout — instead they give you clear specs, an indicative EMI estimator, and large buttons to <strong>Get a Quote</strong>, <strong>Book a Test Drive</strong>, or start a <strong>Private In-Site Chat</strong>.
            </p>
            <p className="text-sm sm:text-base text-[var(--kb-ink-muted)] leading-relaxed max-w-2xl">
              Smaller spare parts and farm accessories — filters, lights, oils, tyres, and canopy kits — work with a fast cart and test-mode checkout so ordering routine items takes less than a minute on a phone.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/compare"
                className="px-5 py-3 rounded-md bg-white border border-[var(--kb-line-strong)] hover:border-[#1F5C3A] text-xs font-bold uppercase tracking-[0.12em] text-[#1C1F1A] transition-colors"
              >
                Compare Tractors
              </Link>
              <Link
                href="/buy?tab=parts"
                className="px-5 py-3 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-[0.12em] transition-colors"
              >
                Browse Spare Parts
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Core Principles Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <SectionHeader
          index="03"
          eyebrow="Our Standards"
          title="How We"
          accent="Work."
        />

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {principles.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title}>
                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                  transition={{ duration: 0.25, ease: KB_EASE }}
                  className="group relative h-full bg-white border border-[var(--kb-line-strong)] hover:border-[#1F5C3A] rounded-xl p-6 sm:p-7 flex flex-col hover:shadow-lg hover:shadow-[#1F5C3A]/10 transition-all overflow-hidden"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#F7F5EF] border border-[var(--kb-line)] group-hover:bg-[#1F5C3A] group-hover:border-[#1F5C3A] group-hover:text-white text-[#1F5C3A] flex items-center justify-center mb-6 transition-colors">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-display font-bold text-2xl uppercase text-[#1C1F1A] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--kb-ink-muted)] leading-relaxed">
                    {item.desc}
                  </p>
                  <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#1F5C3A] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </section>

      {/* 5. Machinery Photography Split (both crisp real tractor shots — zero purple robot!) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Reveal className="group relative rounded-xl overflow-hidden border border-[var(--kb-line-strong)] aspect-[16/10] bg-[#151C17]">
            <img
              src="/Images/about-showroom-care.jpg"
              alt="Agricultural tractor assembly line"
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1511]/90 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#56B87F]">
                Built For Indian Soil
              </p>
              <p className="font-display font-extrabold text-2xl sm:text-3xl uppercase text-white mt-0.5">
                Heavy-Duty Machinery Focus
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="group relative rounded-xl overflow-hidden border border-[var(--kb-line-strong)] aspect-[16/10] bg-[#151C17]">
            <img
              src="/Images/about-open-field.jpg"
              alt="Modern green tractor in open farmland"
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1511]/90 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#56B87F]">
                Parts &amp; Field Care
              </p>
              <p className="font-display font-extrabold text-2xl sm:text-3xl uppercase text-white mt-0.5">
                Support Beyond The Purchase
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. High-Contrast Obsidian Contact & Next Step CTA */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          style={hairlineDarkVars}
          className="relative overflow-hidden bg-[#151C17] text-white rounded-2xl p-8 sm:p-12 border border-[#2D3B31] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-2xl shadow-[#151C17]/15"
        >
          <div className="lg:col-span-7 relative z-10">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#56B87F] mb-2">
              Questions Or Bulk Enquiries
            </p>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl uppercase leading-[0.95] mb-3">
              Ready To Explore The Catalog?
            </h2>
            <p className="text-sm text-[#C7D3CC] max-w-xl leading-relaxed mb-7">
              Browse sample tractors and spare parts, compare specifications side by side, or schedule a repair inspection.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/buy"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-white hover:bg-[#56B87F] text-[#151C17] hover:text-[#0E1612] text-xs font-bold uppercase tracking-[0.12em] transition-colors"
              >
                Open Shop <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/help"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#1F5C3A]/40 hover:bg-[#1F5C3A] border border-[#56B87F]/45 text-white text-xs font-bold uppercase tracking-[0.12em] transition-colors"
              >
                Help Center
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative z-10 bg-white/5 border border-white/12 rounded-xl p-6 space-y-4">
            <div className="max-w-[170px] mx-auto -mt-2 mb-1">
              <Hub
                theme="dark"
                play
                intensity={0.7}
                label="Direct connection hub for KisanBazaar support"
              />
            </div>

            <div className="flex items-start gap-3 text-sm">
              <MapPin className="w-4 h-4 text-[#56B87F] shrink-0 mt-0.5" />
              <span className="text-[#E5F2EA]">
                Sector 45, Agri-Tech Park, Gurugram, Haryana 122003
              </span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-[#56B87F] shrink-0" />
              <span className="text-[#E5F2EA]">support@kisanbazaar.in</span>
            </div>
            <Link
              href="/dashboard/messages?listing=support-desk&item=KisanBazaar%20Support"
              className="w-full h-11 rounded-md bg-[#1F5C3A] hover:bg-[#56B87F] hover:text-[#0E1612] text-white text-xs font-bold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4" /> Start Private Chat
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
