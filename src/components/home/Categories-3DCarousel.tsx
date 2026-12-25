'use client';

import React, { useState, useEffect } from 'react';
import { categories, Category } from '@/data/data';
import * as LucideIcons from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';

const seeded = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

const STARS = Array.from({ length: 50 }, (_, i) => ({
  left: `${(seeded(i * 3 + 1) * 100).toFixed(4)}%`,
  top: `${(seeded(i * 3 + 2) * 100).toFixed(4)}%`,
  delay: Number((seeded(i * 3 + 3) * 3).toFixed(2)),
}));

const Categories3DCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const currentCategory = categories[currentIndex];

  const next = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % categories.length);
  };

  const prev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + categories.length) % categories.length);
  };

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Auto-rotate
  useEffect(() => {
    const interval = setInterval(() => {
      next();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.5,
      rotateY: direction > 0 ? 45 : -45,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.5,
      rotateY: direction < 0 ? 45 : -45,
    }),
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden py-20">

      {/* Animated Stars Background */}
      <div className="absolute inset-0">
        {STARS.map((star, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: star.left,
              top: star.top,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: star.delay,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <motion.h1
            className="text-6xl sm:text-7xl font-black text-white mb-4"
            animate={{ textShadow: ['0 0 20px #8B5CF6', '0 0 40px #8B5CF6', '0 0 20px #8B5CF6'] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Explore <span className="text-transparent bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text">Universe</span>
          </motion.h1>
          <p className="text-xl text-purple-300">of Categories • श्रेणियों की दुनिया</p>
        </motion.div>

        {/* 3D Carousel Container */}
        <div className="relative h-[500px] flex items-center justify-center perspective-1000">

          {/* Main Card */}
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: 'spring', stiffness: 300, damping: 30 },
                opacity: { duration: 0.4 },
                scale: { duration: 0.4 },
                rotateY: { duration: 0.6 },
              }}
              className="absolute w-full max-w-2xl"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div
                className={`relative rounded-[3rem] overflow-hidden shadow-2xl bg-gradient-to-br ${currentCategory.gradient} p-1`}
              >
                <div className="bg-slate-900/90 backdrop-blur-xl rounded-[2.8rem] p-12">

                  {/* Floating Icon */}
                  <motion.div
                    animate={{
                      y: [0, -20, 0],
                      rotate: [0, 360],
                    }}
                    transition={{
                      y: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
                      rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
                    }}
                    className={`w-32 h-32 mx-auto mb-8 rounded-3xl bg-gradient-to-br ${currentCategory.gradient} flex items-center justify-center shadow-2xl`}
                    style={{
                      boxShadow: `0 30px 60px ${currentCategory.color}60`,
                    }}
                  >
                    {React.createElement(
                      (LucideIcons as any)[
                      currentCategory.icon.charAt(0).toUpperCase() +
                      currentCategory.icon.slice(1)
                      ] || LucideIcons.Package,
                      { className: 'w-16 h-16 text-white', strokeWidth: 2 }
                    )}
                  </motion.div>

                  {/* Content */}
                  <div className="text-center">
                    <motion.h2
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-5xl font-black text-white mb-4"
                    >
                      {currentCategory.name}
                    </motion.h2>

                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="text-xl text-purple-200 mb-6"
                    >
                      {currentCategory.description}
                    </motion.p>

                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 }}
                      className="flex items-center justify-center gap-6 mb-8"
                    >
                      <div className="px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
                        <p className="text-3xl font-black text-white">
                          {currentCategory.count.toLocaleString()}
                        </p>
                        <p className="text-sm text-purple-300">Products</p>
                      </div>
                    </motion.div>

                    <motion.button
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`px-10 py-4 rounded-2xl bg-gradient-to-r ${currentCategory.gradient} text-white font-bold text-lg shadow-xl hover:shadow-2xl transition-shadow`}
                    >
                      Explore Now →
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button
            onClick={prev}
            className="absolute left-4 z-20 w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors group"
          >
            <LucideIcons.ChevronLeft className="w-7 h-7 text-white group-hover:scale-110 transition-transform" />
          </button>

          <button
            onClick={next}
            className="absolute right-4 z-20 w-14 h-14 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors group"
          >
            <LucideIcons.ChevronRight className="w-7 h-7 text-white group-hover:scale-110 transition-transform" />
          </button>
        </div>

        {/* Thumbnail Navigation */}
        <div className="mt-16 flex items-center justify-center gap-3 flex-wrap max-w-4xl mx-auto">
          {categories.map((category, idx) => {
            const isActive = idx === currentIndex;
            const IconComponent =
              (LucideIcons as any)[
              category.icon.charAt(0).toUpperCase() + category.icon.slice(1)
              ] || LucideIcons.Package;

            return (
              <motion.button
                key={category.id}
                onClick={() => goToSlide(idx)}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className={`relative w-16 h-16 rounded-2xl transition-all ${isActive
                  ? 'ring-4 ring-white shadow-xl scale-110'
                  : 'ring-2 ring-white/20 hover:ring-white/40'
                  }`}
                style={{
                  background: `linear-gradient(135deg, ${category.color}80, ${category.color}40)`,
                }}
              >
                <IconComponent
                  className={`w-8 h-8 mx-auto ${isActive ? 'text-white' : 'text-white/70'
                    }`}
                />

                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white"
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Progress Bar */}
        <div className="mt-12 max-w-md mx-auto">
          <div className="h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"
              animate={{ width: `${((currentIndex + 1) / categories.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <p className="text-center text-white/60 text-sm mt-3">
            {currentIndex + 1} / {categories.length}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Categories3DCarousel;