'use client';

import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { KB_EASE } from '@/components/motion/MotionPrimitives';
import { ScrollExperience } from '@/components/motion/ScrollExperience';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  const isChromeless =
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/admin') ||
    pathname.startsWith('/login') ||
    pathname.startsWith('/signup') ||
    pathname.startsWith('/register') ||
    pathname.startsWith('/forgot-password');

  return (
    <>
      <ScrollExperience />
      {!isChromeless && <Navbar />}
      <main className="min-h-screen">
        {prefersReduced ? (
          children
        ) : (
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: KB_EASE }}
          >
            {children}
          </motion.div>
        )}
      </main>
      {!isChromeless && <Footer />}
    </>
  );
}
