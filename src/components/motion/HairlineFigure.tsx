'use client';

import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

type HairlineVariant = 'terrain' | 'exploded' | 'cart' | 'gear';

interface HairlineFigureProps {
  variant: HairlineVariant;
  intensity?: number;
  play?: boolean;
  dark?: boolean;
  label?: string;
  className?: string;
}

/**
 * Lightweight pointer-reactive isometric SVG hairline figures.
 * Mirrors the calm, monochrome 5:4 aesthetic of @lucasmarkes/hairline
 * with `play: true` phone animation and `prefers-reduced-motion` support.
 * Once `@lucasmarkes/hairline` is installed locally, these slots can be swapped
 * directly for `Terrain`, `Exploded`, `Riffle`, etc. from `@lucasmarkes/hairline/react`.
 */
export function HairlineFigure({
  variant,
  intensity = 0.55,
  play = true,
  dark = false,
  label = 'Interactive isometric technical illustration',
  className,
}: HairlineFigureProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const clamped = Math.max(0, Math.min(1, intensity));
  const stroke = dark ? '#E7EFE9' : '#1F5C3A';
  const strokeMuted = dark ? 'rgba(231,239,233,0.32)' : 'rgba(28,31,26,0.22)';
  const accent = '#56B87F';

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: nx * 12 * clamped, y: ny * 10 * clamped });
  };

  const handleLeave = () => {
    setHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  const animateAuto = play && !prefersReduced && !hovered;

  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn(
        'relative aspect-[5/4] w-full select-none flex items-center justify-center',
        className
      )}
    >
      <motion.svg
        viewBox="0 0 320 256"
        fill="none"
        className="w-full h-full overflow-visible"
        animate={
          animateAuto
            ? { y: [0, -6, 0] }
            : { x: tilt.x, y: tilt.y }
        }
        transition={
          animateAuto
            ? { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }
            : { type: 'spring', stiffness: 220, damping: 24 }
        }
      >
        {variant === 'terrain' && (
          <g>
            {/* Isometric field grid base */}
            {[0, 1, 2, 3, 4].map((r) => (
              <line
                key={`r-${r}`}
                x1={56 + r * 26}
                y1={154 + r * 14}
                x2={160 + r * 26}
                y2={98 + r * 14}
                stroke={strokeMuted}
                strokeWidth="1"
              />
            ))}
            {[0, 1, 2, 3, 4].map((c) => (
              <line
                key={`c-${c}`}
                x1={56 + c * 26}
                y1={154 - c * 14}
                x2={160 + c * 26}
                y2={210 - c * 14}
                stroke={strokeMuted}
                strokeWidth="1"
              />
            ))}

            {/* Rising isometric pillars */}
            {[
              { x: 108, y: 126, h: 36, delay: 0 },
              { x: 134, y: 140, h: 52, delay: 0.4, hi: true },
              { x: 160, y: 126, h: 68, delay: 0.8 },
              { x: 186, y: 140, h: 42, delay: 1.2 },
              { x: 160, y: 154, h: 30, delay: 1.6, hi: true },
            ].map((p, idx) => (
              <motion.g
                key={idx}
                animate={
                  animateAuto
                    ? { y: [0, -8 - (idx % 3) * 4, 0] }
                    : { y: hovered ? -tilt.y * 0.4 - idx * 1.5 : 0 }
                }
                transition={
                  animateAuto
                    ? { duration: 3.2, delay: p.delay, repeat: Infinity, ease: 'easeInOut' }
                    : { type: 'spring', stiffness: 200, damping: 20 }
                }
              >
                <polygon
                  points={`${p.x},${p.y - p.h} ${p.x + 18},${p.y - p.h - 10} ${p.x + 36},${p.y - p.h} ${p.x + 18},${p.y - p.h + 10}`}
                  fill={p.hi ? accent : dark ? '#1D2720' : '#F7F5EF'}
                  stroke={p.hi ? stroke : stroke}
                  strokeWidth="1.25"
                />
                <polygon
                  points={`${p.x},${p.y - p.h} ${p.x + 18},${p.y - p.h + 10} ${p.x + 18},${p.y + 10} ${p.x},${p.y}`}
                  fill={dark ? '#151C17' : '#ECE8DC'}
                  stroke={stroke}
                  strokeWidth="1.15"
                />
                <polygon
                  points={`${p.x + 18},${p.y - p.h + 10} ${p.x + 36},${p.y - p.h} ${p.x + 36},${p.y} ${p.x + 18},${p.y + 10}`}
                  fill={dark ? '#1D2720' : '#FFFFFF'}
                  stroke={stroke}
                  strokeWidth="1.15"
                />
              </motion.g>
            ))}
          </g>
        )}

        {variant === 'exploded' && (
          <g>
            {/* Three exploded technical spec layers */}
            {[
              { y: 170, fill: dark ? '#1D2720' : '#ECE8DC', s: strokeMuted, dy: 0 },
              { y: 126, fill: dark ? '#151C17' : '#FFFFFF', s: stroke, dy: -6 },
              { y: 82, fill: dark ? '#1D2720' : '#F7F5EF', s: stroke, dy: -12, top: true },
            ].map((layer, idx) => (
              <motion.g
                key={idx}
                animate={
                  animateAuto
                    ? { y: [0, layer.dy, 0] }
                    : { y: hovered ? layer.dy * 1.4 : 0 }
                }
                transition={
                  animateAuto
                    ? { duration: 3.8, repeat: Infinity, ease: 'easeInOut' }
                    : { type: 'spring', stiffness: 180, damping: 20 }
                }
              >
                <polygon
                  points={`64,${layer.y} 160,${layer.y - 44} 256,${layer.y} 160,${layer.y + 44}`}
                  fill={layer.fill}
                  stroke={layer.s}
                  strokeWidth="1.35"
                />
                {layer.top && (
                  <>
                    <circle cx="160" cy={layer.y} r="14" stroke={accent} strokeWidth="1.75" />
                    <line x1="126" y1={layer.y} x2="140" y2={layer.y} stroke={stroke} strokeWidth="1.25" />
                    <line x1="180" y1={layer.y} x2="194" y2={layer.y} stroke={stroke} strokeWidth="1.25" />
                  </>
                )}
              </motion.g>
            ))}
            <line x1="160" y1="36" x2="160" y2="218" stroke={strokeMuted} strokeDasharray="4 4" strokeWidth="1" />
          </g>
        )}

        {variant === 'cart' && (
          <g>
            {/* Minimal isometric empty crate / tray */}
            <motion.g
              animate={animateAuto ? { y: [0, -5, 0] } : { y: 0 }}
              transition={animateAuto ? { duration: 4, repeat: Infinity, ease: 'easeInOut' } : undefined}
            >
              {/* Back left wall */}
              <polygon
                points="82,124 160,84 238,124 160,164"
                fill="none"
                stroke={strokeMuted}
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              {/* Bottom base */}
              <polygon
                points="82,162 160,202 238,162 160,122"
                fill={dark ? '#1D2720' : '#ECE8DC'}
                stroke={stroke}
                strokeWidth="1.4"
              />
              {/* Left front wall */}
              <polygon
                points="82,124 160,164 160,202 82,162"
                fill={dark ? '#151C17' : '#FFFFFF'}
                stroke={stroke}
                strokeWidth="1.4"
              />
              {/* Right front wall */}
              <polygon
                points="160,164 238,124 238,162 160,202"
                fill={dark ? '#1D2720' : '#F7F5EF'}
                stroke={stroke}
                strokeWidth="1.4"
              />
              {/* Harvest yellow corner marker */}
              <circle cx="160" cy="104" r="5" fill={accent} stroke={stroke} strokeWidth="1.25" />
              <line x1="160" y1="68" x2="160" y2="96" stroke={strokeMuted} strokeDasharray="3 3" />
            </motion.g>
          </g>
        )}

        {variant === 'gear' && (
          <g>
            {/* Isometric inspection rings */}
            <motion.g
              style={{ transformOrigin: '160px 128px' }}
              animate={animateAuto ? { rotate: [0, 360] } : { rotate: tilt.x * 2 }}
              transition={
                animateAuto
                  ? { duration: 24, repeat: Infinity, ease: 'linear' }
                  : { type: 'spring', stiffness: 120, damping: 20 }
              }
            >
              <circle cx="160" cy="128" r="68" stroke={strokeMuted} strokeWidth="1" strokeDasharray="6 6" />
              <circle cx="160" cy="128" r="46" stroke={stroke} strokeWidth="1.4" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <line
                  key={deg}
                  x1={160 + Math.cos((deg * Math.PI) / 180) * 46}
                  y1={128 + Math.sin((deg * Math.PI) / 180) * 46}
                  x2={160 + Math.cos((deg * Math.PI) / 180) * 58}
                  y2={128 + Math.sin((deg * Math.PI) / 180) * 58}
                  stroke={stroke}
                  strokeWidth="3"
                />
              ))}
              <circle cx="160" cy="128" r="14" fill={accent} stroke={stroke} strokeWidth="1.5" />
            </motion.g>
            <line x1="56" y1="128" x2="84" y2="128" stroke={strokeMuted} strokeWidth="1" />
            <line x1="236" y1="128" x2="264" y2="128" stroke={strokeMuted} strokeWidth="1" />
          </g>
        )}
      </motion.svg>
    </div>
  );
}
