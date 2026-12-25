'use client';

import React, { useState } from 'react';
import { categories, Category } from '@/data/data';
import * as LucideIcons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CategoriesBentoGrid = () => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Define grid spans for bento layout
  const gridLayouts = [
    'col-span-2 row-span-2', // Large
    'col-span-1 row-span-1', // Small
    'col-span-1 row-span-2', // Tall
    'col-span-2 row-span-1', // Wide
    'col-span-1 row-span-1', // Small
    'col-span-1 row-span-1', // Small
    'col-span-2 row-span-1', // Wide
    'col-span-1 row-span-2', // Tall
    'col-span-1 row-span-1', // Small
    'col-span-2 row-span-2', // Large
    'col-span-1 row-span-1', // Small
    'col-span-1 row-span-1', // Small
  ];

  return (
    <section className="min-h-screen bg-slate-950 text-white py-20 px-6 relative overflow-hidden">

      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(to right, #334155 1px, transparent 1px),
                             linear-gradient(to bottom, #334155 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center"
            >
              <LucideIcons.Grid3x3 className="w-6 h-6 text-slate-950" strokeWidth={2.5} />
            </motion.div>
            <div>
              <h2 className="text-5xl sm:text-6xl font-black tracking-tight">
                Category <span className="text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text">Matrix</span>
              </h2>
              <p className="text-slate-400 mt-1">Explore in style • श्रेणियों का चयन करें</p>
            </div>
          </div>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[200px] gap-4 mb-12">
          {categories.map((category, idx) => {
            const IconComponent =
              (LucideIcons as any)[
              category.icon.charAt(0).toUpperCase() + category.icon.slice(1)
              ] || LucideIcons.Package;

            const isActive = activeId === category.id;
            const isHovered = hoveredId === category.id;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.03, duration: 0.4 }}
                className={`${gridLayouts[idx] || 'col-span-1 row-span-1'} group cursor-pointer`}
                onClick={() => setActiveId(isActive ? null : category.id)}
                onMouseEnter={() => setHoveredId(category.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <motion.div
                  className={`relative h-full rounded-3xl overflow-hidden ${isActive ? 'ring-4 ring-emerald-400' : ''
                    }`}
                  whileHover={{ scale: 1.02, y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Background with gradient */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-10 group-hover:opacity-20 transition-opacity`}
                  />

                  {/* Glass effect */}
                  <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm border border-slate-800 group-hover:border-slate-700 transition-colors" />

                  {/* Content */}
                  <div className="relative h-full p-6 flex flex-col justify-between">

                    {/* Top: Icon & Count */}
                    <div className="flex items-start justify-between">
                      <motion.div
                        animate={
                          isActive || isHovered
                            ? { rotate: [0, -10, 10, -10, 0], scale: 1.1 }
                            : { rotate: 0, scale: 1 }
                        }
                        transition={{ duration: 0.5 }}
                        className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center shadow-lg`}
                      >
                        <IconComponent className="w-7 h-7 text-white" strokeWidth={2.5} />
                      </motion.div>

                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-xs font-bold px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20"
                      >
                        {category.count}+
                      </motion.span>
                    </div>

                    {/* Bottom: Name & Description */}
                    <div>
                      <h3 className="text-xl sm:text-2xl font-black mb-2 text-white group-hover:text-emerald-400 transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-sm text-slate-400 line-clamp-2">
                        {category.description}
                      </p>
                    </div>

                    {/* Active Badge */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          exit={{ scale: 0, rotate: 180 }}
                          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center shadow-xl"
                        >
                          <LucideIcons.Check className="w-5 h-5 text-slate-950" strokeWidth={3} />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Hover Arrow */}
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={
                        isHovered ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }
                      }
                      className="absolute bottom-6 right-6"
                    >
                      <LucideIcons.ArrowRight className="w-6 h-6 text-emerald-400" />
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Active Category Bar */}
        <AnimatePresence>
          {activeId && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-xl"
            >
              <div className="bg-gradient-to-r from-emerald-500 to-cyan-500 p-[2px] rounded-2xl shadow-2xl">
                <div className="bg-slate-900 rounded-2xl px-6 py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center">
                      {React.createElement(
                        (LucideIcons as any)[
                        categories
                          .find((c) => c.id === activeId)
                          ?.icon.charAt(0)
                          .toUpperCase() +
                        (categories.find((c) => c.id === activeId)?.icon.slice(1) || '')
                        ] || LucideIcons.Package,
                        { className: 'w-6 h-6 text-slate-950', strokeWidth: 2.5 }
                      )}
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg">
                        {categories.find((c) => c.id === activeId)?.name}
                      </h4>
                      <p className="text-xs text-slate-400">Click to explore products</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 font-bold text-sm"
                    >
                      View All
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setActiveId(null)}
                      className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
                    >
                      <LucideIcons.X className="w-5 h-5 text-white" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default CategoriesBentoGrid;