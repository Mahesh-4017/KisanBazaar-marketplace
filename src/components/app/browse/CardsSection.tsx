'use client';

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  Search, SlidersHorizontal, TrendingUp, Star, ArrowRight, X, Flame, Zap
} from 'lucide-react';

const tractors = [
  { id: 1, name: 'Mahindra 475', category: 'Utility', hp: 42, price: 485000, year: 2024, hours: 0, condition: 'New', tags: ['4WD', 'Loader Ready'], badge: 'Best Seller', image: '🚜' },
  { id: 2, name: 'Swaraj 744 FE', category: 'Row Crop', hp: 48, price: 620000, year: 2023, hours: 340, condition: 'Used', tags: ['GPS Ready', 'Cab A/C'], badge: null, image: '🚜' },
  { id: 3, name: 'John Deere 5050D', category: 'Compact', hp: 50, price: 780000, year: 2024, hours: 0, condition: 'New', tags: ['Hydrostatic'], badge: 'Featured', image: '🚜' },
  { id: 4, name: 'Sonalika 750', category: 'Row Crop', hp: 75, price: 920000, year: 2022, hours: 1200, condition: 'Used', tags: ['Turbo', 'Duals'], badge: null, image: '🚜' },
  { id: 5, name: 'New Holland 3630', category: 'Utility', hp: 55, price: 710000, year: 2024, hours: 0, condition: 'New', tags: ['Synchro Trans'], badge: null, image: '🚜' },
  { id: 6, name: 'TAFE 45 DI', category: 'Mini', hp: 45, price: 540000, year: 2023, hours: 580, condition: 'Used', tags: ['CVT'], badge: null, image: '🚜' },
  { id: 7, name: 'Eicher 380', category: 'Mini', hp: 38, price: 420000, year: 2024, hours: 0, condition: 'New', tags: ['4WD'], badge: 'New Arrival', image: '🚜' },
  { id: 8, name: 'Farmtrac 60', category: 'Utility', hp: 60, price: 830000, year: 2023, hours: 210, condition: 'Used', tags: ['Turbo'], badge: null, image: '🚜' },
];

const categories = ['All', 'Utility', 'Row Crop', 'Compact', 'Mini'];
const conditions = ['All', 'New', 'Used'];

const BrowseSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCondition, setSelectedCondition] = useState('All');
  const [sortBy, setSortBy] = useState('price-asc');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const filtered = tractors
    .filter(t => selectedCategory === 'All' || t.category === selectedCategory)
    .filter(t => selectedCondition === 'All' || t.condition === selectedCondition)
    .filter(t => searchQuery === '' ||
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())))
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'hp-desc') return b.hp - a.hp;
      if (sortBy === 'year-desc') return b.year - a.year;
      return 0;
    });

  return (
    <div ref={ref} className="bg-slate-50 py-16 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto">

        {/* ══════════════════════════════════════════════
            HEADER
        ══════════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-8">
            <div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.1 }}
                className="text-xs font-black uppercase tracking-[0.2em] text-emerald-600 mb-2"
              >
                Browse Inventory
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.15 }}
                className="text-4xl sm:text-5xl font-black text-slate-900 leading-none"
                style={{ fontFamily: "'Oswald','Barlow Condensed',sans-serif" }}
              >
                FIND YOUR
                <br />
                <span className="text-emerald-600">TRACTOR</span>
              </motion.h2>
            </div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-3 px-6 py-4 bg-white rounded-2xl shadow-sm border border-slate-200"
            >
              <TrendingUp className="w-5 h-5 text-emerald-600" />
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Results</p>
                <p className="text-2xl font-black text-slate-900">{filtered.length}</p>
              </div>
            </motion.div>
          </div>

          {/* CONTROLS */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.25 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            {/* Search bar */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by model or features…"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-slate-200 text-slate-900 placeholder-slate-400 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="bg-white border border-slate-200 text-slate-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-semibold cursor-pointer"
            >
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="hp-desc">Power: Most</option>
              <option value="year-desc">Newest First</option>
            </select>

            {/* Filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                'flex items-center gap-2 px-5 py-3 rounded-xl font-bold uppercase tracking-wider transition-all',
                showFilters
                  ? 'bg-emerald-600 text-white shadow-lg'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-emerald-300'
              )}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="hidden sm:inline">Filters</span>
            </button>
          </motion.div>

          {/* Filter panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden mt-4"
              >
                <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-6">
                  {/* Category filter */}
                  <div>
                    <p className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3">Type</p>
                    <div className="flex flex-wrap gap-2">
                      {categories.map(c => (
                        <button
                          key={c}
                          onClick={() => setSelectedCategory(c)}
                          className={cn(
                            'px-4 py-2 rounded-lg font-bold uppercase text-xs tracking-wider transition',
                            selectedCategory === c
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          )}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Condition filter */}
                  <div>
                    <p className="text-xs font-black uppercase tracking-wider text-slate-400 mb-3">Condition</p>
                    <div className="flex gap-2">
                      {conditions.map(c => (
                        <button
                          key={c}
                          onClick={() => setSelectedCondition(c)}
                          className={cn(
                            'px-4 py-2 rounded-lg font-bold uppercase text-xs tracking-wider transition',
                            selectedCondition === c
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          )}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ══════════════════════════════════════════════
            GRID
        ══════════════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4 }}
        >
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-slate-400 text-lg font-semibold">No tractors match your search</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((tractor, idx) => (
                <motion.div
                  key={tractor.id}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ delay: idx * 0.05, duration: 0.4 }}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className="group relative bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all duration-300 flex flex-col"
                >
                  {/* Accent bar */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-500" />

                  {/* Image area */}
                  <div className="relative h-40 bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center overflow-hidden">
                    <span className="text-6xl group-hover:scale-110 transition-transform duration-500">
                      {tractor.image}
                    </span>

                    {/* Badges */}
                    <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5 z-10">
                      {tractor.badge && (
                        <motion.span
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ type: 'spring', delay: idx * 0.05 + 0.2 }}
                          className={cn(
                            'flex items-center gap-1 text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded-full shadow',
                            tractor.badge === 'Best Seller'
                              ? 'bg-orange-500 text-white'
                              : 'bg-emerald-500 text-white'
                          )}
                        >
                          {tractor.badge === 'Best Seller' && <Flame className="w-2.5 h-2.5" />}
                          {tractor.badge === 'Featured' && <Zap className="w-2.5 h-2.5" />}
                          {tractor.badge}
                        </motion.span>
                      )}
                      <span className={cn(
                        'text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded-full',
                        tractor.condition === 'New'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-700'
                      )}>
                        {tractor.condition}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col p-5">
                    <p className="text-[10px] font-black uppercase tracking-widest text-emerald-600 mb-1">
                      {tractor.category}
                    </p>

                    <h3 className="text-lg font-black text-slate-900 leading-snug mb-3 group-hover:text-emerald-700 transition-colors">
                      {tractor.name}
                    </h3>

                    {/* Specs */}
                    <div className="grid grid-cols-3 gap-2 mb-4 py-3 border-y border-slate-100">
                      <div>
                        <p className="text-xs font-black text-slate-400 uppercase tracking-wider">HP</p>
                        <p className="text-lg font-black text-slate-900">{tractor.hp}</p>
                      </div>
                      <div>
                        <p className="text-xs font-black text-slate-400 uppercase tracking-wider">Year</p>
                        <p className="text-lg font-black text-slate-900">{tractor.year}</p>
                      </div>
                      <div>
                        <p className="text-xs font-black text-slate-400 uppercase tracking-wider">Hours</p>
                        <p className="text-lg font-black text-slate-900">{tractor.hours > 0 ? tractor.hours.toLocaleString() : 'New'}</p>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {tractor.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Price + CTA */}
                    <div className="mt-auto flex items-end justify-between pt-3 border-t border-slate-100">
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Price</p>
                        <p className="text-xl font-black text-emerald-700">
                          ₹{(tractor.price / 100000).toFixed(1)}L
                        </p>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-700 hover:text-white flex items-center justify-center transition-all shadow-sm"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Load more */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="px-12 py-4 bg-white border-2 border-emerald-600 text-emerald-700 font-black uppercase tracking-wider rounded-xl hover:bg-emerald-50 transition-all"
          >
            Load More Tractors →
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}

export default BrowseSection;