'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Exploded, Loupe, Relay, Sieve, Padlock } from '@lucasmarkes/hairline/react';
import {
  Cog,
  Wrench,
  Gauge,
  Droplets,
  Zap,
  ClipboardCheck,
  ArrowRight,
  Clock,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react';
import { SectionHeader, KB_EASE } from '@/components/motion/MotionPrimitives';

type ServiceGroup = 'all' | 'powertrain' | 'hydraulics' | 'electrical';

const services = [
  {
    id: 'engine',
    group: 'powertrain' as const,
    icon: Cog,
    title: 'Engine Overhaul',
    desc: 'Complete strip-down, compression check, and OEM-spec diesel engine rebuild.',
    time: '2–4 days',
    includes: ['Compression Test', 'Injector Check', 'Gasket Kit'],
  },
  {
    id: 'transmission',
    group: 'powertrain' as const,
    icon: Wrench,
    title: 'Transmission & PTO',
    desc: 'Gearbox, clutch plate, differential, and PTO shaft repairs across major brands.',
    time: '1–3 days',
    includes: ['Clutch Plate', 'Gear Sync', 'PTO Alignment'],
  },
  {
    id: 'tyres',
    group: 'hydraulics' as const,
    icon: Gauge,
    title: 'Tyre & Wheel Service',
    desc: 'Replacement, ballast checks, alignment, and on-farm puncture repair.',
    time: 'Same day',
    includes: ['Bead Sealing', 'Tread Check', 'Wheel Torque'],
  },
  {
    id: 'hydraulics',
    group: 'hydraulics' as const,
    icon: Droplets,
    title: 'Hydraulics & Lift',
    desc: 'Pump rebuilds, cylinder seals, pressure testing, and hydraulic hose replacement.',
    time: '1–2 days',
    includes: ['Pressure Test', 'Seal Kit', 'Fluid Flush'],
  },
  {
    id: 'electrical',
    group: 'electrical' as const,
    icon: Zap,
    title: 'Electrical & Wiring',
    desc: 'Alternator, starter motor, battery diagnostics, and lighting harness repairs.',
    time: '4–8 hrs',
    includes: ['Alternator Check', 'Battery Load', 'Harness Trace'],
  },
  {
    id: 'maintenance',
    group: 'electrical' as const,
    icon: ClipboardCheck,
    title: 'Annual Maintenance',
    desc: 'Oil & filter change, belt tensioning, full greasing, and multi-point safety check.',
    time: '1 day',
    includes: ['Oil & Filters', 'Belt Check', 'Full Greasing'],
  },
];

const steps = [
  {
    num: '01',
    title: 'Book Online',
    desc: 'Pick the service type, tractor model, and preferred workshop or field visit date.',
    figure: 'loupe' as const,
  },
  {
    num: '02',
    title: 'Dispatch or Drop-Off',
    desc: 'Bring your tractor to a workshop or request an on-farm mechanic visit.',
    figure: 'relay' as const,
  },
  {
    num: '03',
    title: 'Clear Estimate',
    desc: 'Review parts and labor estimate clearly before any repair work starts.',
    figure: 'sieve' as const,
  },
  {
    num: '04',
    title: 'Tested Handover',
    desc: 'Verify load testing and review completed work items before sign-off.',
    figure: 'padlock' as const,
  },
];

const hairlineDarkVars = {
  '--hairline-plate': '#151C17',
  '--hairline-hi': '#56B87F',
  '--hairline-edge': 'rgba(231, 239, 233, 0.72)',
  '--hairline-mid': 'rgba(86, 184, 127, 0.32)',
  '--hairline-lo': 'rgba(86, 184, 127, 0.14)',
  '--hairline-stroke': '0.95',
} as React.CSSProperties;

const hairlineLightVars = {
  '--hairline-plate': '#F7F5EF',
  '--hairline-hi': '#1F5C3A',
  '--hairline-edge': 'rgba(28, 31, 26, 0.5)',
  '--hairline-mid': 'rgba(31, 92, 58, 0.25)',
  '--hairline-lo': 'rgba(28, 31, 26, 0.1)',
  '--hairline-stroke': '0.95',
} as React.CSSProperties;

export default function RepairPage() {
  const prefersReduced = useReducedMotion();
  const [group, setGroup] = useState<ServiceGroup>('all');

  const visibleServices = services.filter(
    (s) => group === 'all' || s.group === group
  );

  const tabs: { id: ServiceGroup; label: string }[] = [
    { id: 'all', label: 'All Services' },
    { id: 'powertrain', label: 'Engine & PTO' },
    { id: 'hydraulics', label: 'Hydraulics & Tyres' },
    { id: 'electrical', label: 'Electrical & Annual' },
  ];

  return (
    <div className="min-h-screen">
      {/* Dark Header Stage with Live Hairline Exploded Diagram */}
      <section className="relative bg-[#151C17] text-white pt-28 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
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
              Workshop &amp; On-Farm Support
            </motion.span>

            <motion.h1
              initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: KB_EASE }}
              className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl uppercase tracking-[-0.025em] leading-[0.9] text-white mb-5"
            >
              Field Repair <span className="text-[#56B87F]">&amp; Service.</span>
            </motion.h1>

            <p className="text-sm sm:text-base text-[#C7D3CC] max-w-xl leading-relaxed mb-8">
              Keep your machinery ready for sowing and harvest with structured engine, hydraulic, electrical, and annual maintenance service requests.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/repair/book"
                className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-md bg-white hover:bg-[#56B87F] text-[#151C17] hover:text-[#0E1612] text-xs font-bold uppercase tracking-[0.14em] transition-colors"
              >
                <span>Book Field Service</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/dashboard/messages?listing=repair-desk&item=Field%20Repair%20Support"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-md bg-[#1F5C3A]/35 hover:bg-[#1F5C3A] border border-[#56B87F]/45 text-white text-xs font-bold uppercase tracking-[0.12em] transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-[#56B87F]" /> Private Chat
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center">
            <div
              style={hairlineDarkVars}
              className="w-full max-w-[340px] rounded-2xl border border-white/12 bg-[#151C17]/90 p-3 shadow-2xl shadow-black/40"
            >
              <Exploded
                theme="dark"
                play
                intensity={0.76}
                label="Interactive exploded chassis diagram for repair diagnostics"
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 w-full max-w-[340px]">
              {[
                { val: 'On-Farm', label: 'Or Workshop' },
                { val: '₹ Quote', label: 'Upfront' },
                { val: '6 Types', label: 'Core Jobs' },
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

      {/* Services Catalog */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-[1440px] mx-auto">
        <SectionHeader
          index="01"
          eyebrow="Workshop Capabilities"
          title="Repair"
          accent="Services."
          subtitle="Select a service category to inspect typical turnaround times and request a booking."
        />

        {/* Animated Filter Tabs */}
        <div className="mb-8 inline-flex flex-wrap items-center gap-1 bg-white border border-[var(--kb-line-strong)] p-1 rounded-lg">
          {tabs.map((tab) => {
            const active = group === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setGroup(tab.id)}
                className={`relative px-4 py-2 rounded-md text-xs font-bold uppercase tracking-[0.08em] transition-colors overflow-hidden ${
                  active ? 'text-white' : 'text-[var(--kb-ink-muted)] hover:text-[#1C1F1A]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="repairFilterPill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 bg-[#1F5C3A] rounded-md z-0"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {visibleServices.map((s, idx) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.2), ease: KB_EASE }}
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                  className="group relative bg-white border border-[var(--kb-line-strong)] hover:border-[#1F5C3A] rounded-xl p-6 sm:p-7 flex flex-col hover:shadow-xl hover:shadow-[#1F5C3A]/10 transition-all overflow-hidden"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-3 h-3 border-t border-r border-[#1F5C3A] opacity-0 group-hover:opacity-100 transition-opacity"
                  />

                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-lg border border-[var(--kb-line)] bg-[#F7F5EF] group-hover:bg-[#1F5C3A] group-hover:border-[#1F5C3A] group-hover:text-white text-[#1F5C3A] flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.12em] text-[#4B5247] bg-[#F7F5EF] border border-[var(--kb-line)] px-2.5 py-1 rounded-full">
                      <Clock className="w-3 h-3 text-[#1F5C3A]" /> {s.time}
                    </span>
                  </div>

                  <h3 className="font-display font-extrabold text-2xl uppercase tracking-tight text-[#1C1F1A] mb-2">
                    {s.title}
                  </h3>
                  <p className="text-sm text-[var(--kb-ink-muted)] leading-relaxed mb-5">
                    {s.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {s.includes.map((inc) => (
                      <span
                        key={inc}
                        className="inline-flex items-center gap-1 font-mono-tech text-[10px] bg-[#F7F5EF] border border-[var(--kb-line)] text-[#1C1F1A] px-2 py-0.5 rounded"
                      >
                        <CheckCircle2 className="w-3 h-3 text-[#1F5C3A]" /> {inc}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/repair/book?service=${encodeURIComponent(s.title)}`}
                    className="mt-auto inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#1F5C3A] hover:text-[#16442A] self-start"
                  >
                    <span>Schedule Service</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>

                  <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#1F5C3A] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Dispatch Workflow with Live Hairline Figures */}
        <div className="mt-20">
          <SectionHeader
            index="02"
            eyebrow="Service Workflow"
            title="How Dispatch"
            accent="Works."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: KB_EASE }}
                style={hairlineLightVars}
                className="bg-white border border-[var(--kb-line-strong)] hover:border-[#1F5C3A] rounded-xl p-5 flex flex-col transition-colors"
              >
                <span className="font-mono-tech text-[11px] font-bold text-[#1F5C3A] tracking-[0.18em] mb-3">
                  STEP {step.num}
                </span>
                <div className="rounded-lg border border-[var(--kb-line)] bg-[#F7F5EF] overflow-hidden mb-4">
                  {step.figure === 'loupe' && (
                    <Loupe theme="light" play intensity={0.7} label={step.title} />
                  )}
                  {step.figure === 'relay' && (
                    <Relay theme="light" play intensity={0.7} label={step.title} />
                  )}
                  {step.figure === 'sieve' && (
                    <Sieve theme="light" play intensity={0.7} label={step.title} />
                  )}
                  {step.figure === 'padlock' && (
                    <Padlock theme="light" play intensity={0.7} label={step.title} />
                  )}
                </div>
                <h4 className="font-display font-extrabold text-2xl uppercase text-[#1C1F1A] mb-1.5">
                  {step.title}
                </h4>
                <p className="text-xs text-[var(--kb-ink-muted)] leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-14 bg-[#151C17] border border-[#2D3B31] rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 text-white">
          <div>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#56B87F] block mb-1.5">
              Ready When You Need Us
            </span>
            <h3 className="font-display font-extrabold text-3xl uppercase leading-none">
              Need Urgent Tractor Diagnostics?
            </h3>
            <p className="text-sm text-[#C7D3CC] mt-2">
              Submit a repair booking with your tractor model and issue details.
            </p>
          </div>
          <Link
            href="/repair/book"
            className="shrink-0 inline-flex items-center justify-center gap-2 bg-white hover:bg-[#56B87F] text-[#151C17] hover:text-[#0E1612] text-xs font-bold uppercase tracking-[0.12em] px-6 py-3.5 rounded-md transition-colors"
          >
            Book Service Now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
