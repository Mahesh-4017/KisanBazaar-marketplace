'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Terrain, Exploded, Slow } from '@lucasmarkes/hairline/react';
import { ShieldCheck, Wrench, Truck } from 'lucide-react';
import {
  SectionHeader,
  StaggerGroup,
  StaggerItem,
  KB_EASE,
} from '@/components/motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';

const hairlineVars = {
  '--hairline-plate': '#F7F5EF',
  '--hairline-hi': '#1F5C3A',
  '--hairline-edge': 'rgba(28, 31, 26, 0.5)',
  '--hairline-mid': 'rgba(31, 92, 58, 0.28)',
  '--hairline-lo': 'rgba(28, 31, 26, 0.1)',
  '--hairline-stroke': '0.95',
} as React.CSSProperties;

export default function WhyChooseUs() {
  const { t } = useLanguage();
  const prefersReduced = useReducedMotion();

  const pillars = [
    {
      index: '01',
      figure: 'terrain' as const,
      icon: ShieldCheck,
      title: t.sections.why1Title,
      desc: t.sections.why1Desc,
    },
    {
      index: '02',
      figure: 'exploded' as const,
      icon: Wrench,
      title: t.sections.why2Title,
      desc: t.sections.why2Desc,
    },
    {
      index: '03',
      figure: 'slow' as const,
      icon: Truck,
      title: t.sections.why3Title,
      desc: t.sections.why3Desc,
    },
  ];

  return (
    <section className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F7F5EF] border-y border-[var(--kb-line-strong)]">
      <div className="max-w-[1440px] mx-auto">
        <SectionHeader
          index="05"
          eyebrow={t.sections.whyEyebrow}
          title={t.sections.whyTitle}
          accent={t.sections.whyAccent}
          subtitle={t.sections.whySubtitle}
        />

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title}>
                <motion.div
                  whileHover={prefersReduced ? undefined : { y: -5 }}
                  transition={{ duration: 0.28, ease: KB_EASE }}
                  style={hairlineVars}
                  className="group relative h-full bg-white border border-[var(--kb-line-strong)] hover:border-[#1F5C3A] rounded-xl p-6 flex flex-col hover:shadow-xl hover:shadow-[#1F5C3A]/10 transition-all overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono-tech text-[10px] font-bold uppercase tracking-[0.18em] text-[#1F5C3A]">
                      Pillar {item.index}
                    </span>
                    <div className="w-8 h-8 rounded-md border border-[var(--kb-line)] bg-[#F7F5EF] group-hover:bg-[#1F5C3A] group-hover:border-[#1F5C3A] group-hover:text-white text-[#1F5C3A] flex items-center justify-center transition-colors">
                      <Icon className="w-4 h-4" strokeWidth={1.8} />
                    </div>
                  </div>

                  <div className="bg-[#F7F5EF] border border-[var(--kb-line)] rounded-lg p-3 mb-6 max-w-[270px] w-full mx-auto overflow-hidden">
                    {item.figure === 'terrain' && (
                      <Terrain theme="light" play intensity={0.72} label={item.title} />
                    )}
                    {item.figure === 'exploded' && (
                      <Exploded theme="light" play intensity={0.72} label={item.title} />
                    )}
                    {item.figure === 'slow' && (
                      <Slow theme="light" play intensity={0.72} label={item.title} />
                    )}
                  </div>

                  <h3 className="font-display font-extrabold text-2xl uppercase tracking-tight text-[#1C1F1A] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--kb-ink-muted)] leading-relaxed">
                    {item.desc}
                  </p>

                  <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#1F5C3A] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
