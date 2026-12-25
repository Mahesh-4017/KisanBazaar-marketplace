'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

interface Category {
    slug: string;
    name: string;
}

interface QuickFilterProps {
    categories: Category[];
    onFilter: (slug: string) => void;
}

export default function QuickFilter({ categories, onFilter }: QuickFilterProps) {
    const [active, setActive] = React.useState('all');

    const handleFilter = (slug: string) => {
        setActive(slug);
        onFilter(slug);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="sticky bottom-0 z-50 border-t border-border bg-background/80 backdrop-blur-xl"
        >
            <div className="max-w-[120rem] mx-auto px-6 md:px-12 py-4">
                <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
                    <div className="flex items-center gap-2 pr-4 border-r border-border flex-shrink-0">
                        <Search className="w-4 h-4 text-muted-foreground" />
                        <span className="font-mono text-xs text-muted-foreground tracking-wider">QUICK FILTER</span>
                    </div>

                    <button
                        onClick={() => handleFilter('all')}
                        className={`flex-shrink-0 font-mono text-xs tracking-wider px-4 py-2 rounded-sm transition-all duration-200 ${active === 'all'
                            ? 'bg-primary text-primary-foreground'
                            : 'text-muted-foreground hover:text-foreground'
                            }`}
                    >
                        ALL
                    </button>

                    {categories.map((cat) => (
                        <button
                            key={cat.slug}
                            onClick={() => handleFilter(cat.slug)}
                            className={`flex-shrink-0 font-mono text-xs tracking-wider px-4 py-2 rounded-sm transition-all duration-200 ${active === cat.slug
                                ? 'bg-primary text-primary-foreground'
                                : 'text-muted-foreground hover:text-foreground'
                                }`}
                        >
                            {cat.name.toUpperCase()}
                        </button>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}