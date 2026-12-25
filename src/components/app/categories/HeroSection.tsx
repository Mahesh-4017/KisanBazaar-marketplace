import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
    totalUnits: number;
}

export default function HeroSection({ totalUnits }: HeroSectionProps) {
    return (
        <header className="pt-28 md:pt-36 px-6 md:px-12 border-b border-border pb-12 md:pb-16">
            <div className="max-w-[120rem] mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                    <motion.span
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-primary font-mono text-xs tracking-[0.3em] uppercase mb-6 block"
                    >
                        System / Inventory / Archive
                    </motion.span>

                    <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[10rem] font-black leading-[0.85] tracking-tighter uppercase">
                        <motion.span
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.3 }}
                            className="block"
                        >
                            All
                        </motion.span>
                        <motion.span
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.45 }}
                            className="block text-primary"
                        >
                            Categories
                        </motion.span>
                    </h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.6 }}
                    className="flex flex-col items-start md:items-end gap-6 md:text-right"
                >
                    <div>
                        <p className="text-muted-foreground max-w-sm text-base md:text-lg font-medium leading-relaxed">
                            Access the most comprehensive heavy machinery database in the sector.
                        </p>
                        <div className="mt-4 font-mono text-xs text-muted-foreground">
                            TOTAL INVENTORY: <span className="text-primary font-bold text-sm">{totalUnits}</span> UNITS LIVE
                        </div>
                    </div>

                    <Link
                        href="/buy"
                        className="group relative flex items-center gap-3 bg-foreground text-background px-8 py-4 rounded-full font-bold text-sm tracking-wide overflow-hidden hover:gap-5 transition-all duration-300"
                    >
                        <span>BROWSE ALL EQUIPMENT</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                </motion.div>
            </div>
        </header>
    );
}