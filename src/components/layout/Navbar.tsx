'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Menu,
  X,
  Tractor,
  Globe,
  User,
  Search,
  ChevronDown,
  ArrowUpRight,
  ShoppingBag,
  Tag,
  LayoutGrid,
  GitCompare,
  Wrench,
  CalendarClock,
  HelpCircle,
  ShoppingCart,
  Check,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { KB_EASE } from '@/components/motion/MotionPrimitives';
import { useCart } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';

const Navbar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems } = useCart();
  const { locale, setLocale, t, languages, currentLanguage } = useLanguage();

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'marketplace' | 'services' | 'lang' | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<'marketplace' | 'services' | 'lang' | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const marketplaceLinks = [
    { label: t.nav.buyTitle, desc: t.nav.buyDesc, href: '/buy', icon: ShoppingBag },
    { label: t.nav.sellTitle, desc: t.nav.sellDesc, href: '/sell', icon: Tag },
    { label: t.nav.categoriesTitle, desc: t.nav.categoriesDesc, href: '/categories', icon: LayoutGrid },
    { label: t.nav.compareTitle, desc: t.nav.compareDesc, href: '/compare', icon: GitCompare },
  ];

  const serviceLinks = [
    { label: t.nav.rentalTitle, desc: t.nav.rentalDesc, href: '/rental', icon: CalendarClock },
    { label: t.nav.repairTitle, desc: t.nav.repairDesc, href: '/repair', icon: Wrench },
    { label: t.nav.helpTitle, desc: t.nav.helpDesc, href: '/help', icon: HelpCircle },
  ];

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    setSearchOpen(false);
    router.push(`/buy?q=${encodeURIComponent(q)}`);
  };

  const isActiveRoute = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  const isMarketplaceActive = ['/buy', '/sell', '/categories', '/compare', '/listing', '/parts'].some((p) =>
    pathname.startsWith(p)
  );
  const isServicesActive = ['/rental', '/repair', '/help'].some((p) => pathname.startsWith(p));

  const isHomeTop = false;

  return (
    <header
      ref={navRef}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isHomeTop
          ? 'bg-transparent border-b border-white/10'
          : 'bg-[#F7F5EF]/95 backdrop-blur-md border-b border-[var(--kb-line)]'
      )}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div
            className={cn(
              'w-9 h-9 rounded-md flex items-center justify-center transition-colors duration-300',
              isHomeTop
                ? 'bg-[#1F5C3A] text-white'
                : 'bg-[#1F5C3A] text-white group-hover:bg-[#16442A]'
            )}
          >
            <Tractor className="w-5 h-5" strokeWidth={1.9} />
          </div>
          <div className="flex flex-col leading-none">
            <span
              className={cn(
                'font-display font-extrabold text-[1.45rem] tracking-[-0.02em] uppercase transition-colors',
                isHomeTop ? 'text-white' : 'text-[#1C1F1A]'
              )}
            >
              Kisan<span className="text-[#56B87F]">Bazaar</span>
            </span>
            <span
              className={cn(
                'font-mono-tech text-[9px] tracking-[0.2em] uppercase mt-0.5 hidden sm:block',
                isHomeTop ? 'text-white/60' : 'text-[var(--kb-ink-subtle)]'
              )}
            >
              Agri Machinery Exchange
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
          <Link
            href="/"
            className={cn(
              'relative px-3.5 py-2 text-[13px] font-semibold tracking-wide transition-colors',
              isHomeTop
                ? 'text-white/85 hover:text-white'
                : 'text-[var(--kb-ink-muted)] hover:text-[#1C1F1A]',
              isActiveRoute('/') && (isHomeTop ? 'text-white' : 'text-[#1F5C3A]')
            )}
          >
            {t.nav.home}
            {isActiveRoute('/') && (
              <motion.span
                layoutId="kb-nav-underline"
                className="absolute left-3.5 right-3.5 -bottom-[17px] h-[2px] bg-[#56B87F]"
                transition={{ duration: 0.3, ease: KB_EASE }}
              />
            )}
          </Link>

          {/* Marketplace Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('marketplace')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setActiveDropdown(activeDropdown === 'marketplace' ? null : 'marketplace')
              }
              className={cn(
                'relative flex items-center gap-1 px-3.5 py-2 text-[13px] font-semibold tracking-wide transition-colors',
                isHomeTop
                  ? 'text-white/85 hover:text-white'
                  : 'text-[var(--kb-ink-muted)] hover:text-[#1C1F1A]',
                isMarketplaceActive && (isHomeTop ? 'text-white' : 'text-[#1F5C3A]')
              )}
            >
              {t.nav.marketplace}
              <ChevronDown
                className={cn(
                  'w-3.5 h-3.5 transition-transform duration-200',
                  activeDropdown === 'marketplace' && 'rotate-180'
                )}
              />
              {isMarketplaceActive && (
                <motion.span
                  layoutId="kb-nav-underline"
                  className="absolute left-3.5 right-3.5 -bottom-[17px] h-[2px] bg-[#56B87F]"
                  transition={{ duration: 0.3, ease: KB_EASE }}
                />
              )}
            </button>

            <AnimatePresence>
              {activeDropdown === 'marketplace' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.2, ease: KB_EASE }}
                  className="absolute top-full left-0 pt-2 w-[360px]"
                >
                  <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg shadow-[0_20px_50px_rgba(28,31,26,0.14)] p-2">
                    {marketplaceLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="group flex items-start gap-3 p-2.5 rounded-md hover:bg-[#F7F5EF] transition-colors"
                        >
                          <div className="w-9 h-9 rounded-md border border-[var(--kb-line)] bg-[#F7F5EF] group-hover:bg-[#1F5C3A] group-hover:border-[#1F5C3A] group-hover:text-white text-[#1F5C3A] flex items-center justify-center shrink-0 transition-colors">
                            <Icon className="w-4 h-4" strokeWidth={1.8} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[13px] font-bold text-[#1C1F1A] group-hover:text-[#1F5C3A]">
                                {item.label}
                              </span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[var(--kb-ink-subtle)] opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <p className="text-[11px] text-[var(--kb-ink-muted)] mt-0.5 leading-snug">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown('services')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button
              type="button"
              onClick={() => setActiveDropdown(activeDropdown === 'services' ? null : 'services')}
              className={cn(
                'relative flex items-center gap-1 px-3.5 py-2 text-[13px] font-semibold tracking-wide transition-colors',
                isHomeTop
                  ? 'text-white/85 hover:text-white'
                  : 'text-[var(--kb-ink-muted)] hover:text-[#1C1F1A]',
                isServicesActive && (isHomeTop ? 'text-white' : 'text-[#1F5C3A]')
              )}
            >
              {t.nav.services}
              <ChevronDown
                className={cn(
                  'w-3.5 h-3.5 transition-transform duration-200',
                  activeDropdown === 'services' && 'rotate-180'
                )}
              />
              {isServicesActive && (
                <motion.span
                  layoutId="kb-nav-underline"
                  className="absolute left-3.5 right-3.5 -bottom-[17px] h-[2px] bg-[#56B87F]"
                  transition={{ duration: 0.3, ease: KB_EASE }}
                />
              )}
            </button>

            <AnimatePresence>
              {activeDropdown === 'services' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.2, ease: KB_EASE }}
                  className="absolute top-full left-0 pt-2 w-[320px]"
                >
                  <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg shadow-[0_20px_50px_rgba(28,31,26,0.14)] p-2">
                    {serviceLinks.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="group flex items-start gap-3 p-2.5 rounded-md hover:bg-[#F7F5EF] transition-colors"
                        >
                          <div className="w-9 h-9 rounded-md border border-[var(--kb-line)] bg-[#F7F5EF] group-hover:bg-[#1F5C3A] group-hover:border-[#1F5C3A] group-hover:text-white text-[#1F5C3A] flex items-center justify-center shrink-0 transition-colors">
                            <Icon className="w-4 h-4" strokeWidth={1.8} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[13px] font-bold text-[#1C1F1A] group-hover:text-[#1F5C3A]">
                                {item.label}
                              </span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[var(--kb-ink-subtle)] opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <p className="text-[11px] text-[var(--kb-ink-muted)] mt-0.5 leading-snug">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/compare"
            className={cn(
              'relative px-3.5 py-2 text-[13px] font-semibold tracking-wide transition-colors',
              isHomeTop
                ? 'text-white/85 hover:text-white'
                : 'text-[var(--kb-ink-muted)] hover:text-[#1C1F1A]',
              isActiveRoute('/compare') && (isHomeTop ? 'text-white' : 'text-[#1F5C3A]')
            )}
          >
            {t.nav.compare}
          </Link>

          <Link
            href="/about"
            className={cn(
              'relative px-3.5 py-2 text-[13px] font-semibold tracking-wide transition-colors',
              isHomeTop
                ? 'text-white/85 hover:text-white'
                : 'text-[var(--kb-ink-muted)] hover:text-[#1C1F1A]',
              isActiveRoute('/about') && (isHomeTop ? 'text-white' : 'text-[#1F5C3A]')
            )}
          >
            {t.nav.about}
            {isActiveRoute('/about') && (
              <motion.span
                layoutId="kb-nav-underline"
                className="absolute left-3.5 right-3.5 -bottom-[17px] h-[2px] bg-[#56B87F]"
                transition={{ duration: 0.3, ease: KB_EASE }}
              />
            )}
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <button
            type="button"
            aria-label={t.nav.searchBtn}
            onClick={() => setSearchOpen((prev) => !prev)}
            className={cn(
              'w-10 h-10 rounded-md border flex items-center justify-center transition-colors',
              isHomeTop
                ? 'border-white/25 text-white hover:bg-white/10'
                : 'border-[var(--kb-line-strong)] text-[var(--kb-ink-muted)] hover:border-[#1F5C3A] hover:text-[#1F5C3A]'
            )}
          >
            {searchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
          </button>

          {/* Multi-Language Dropdown Picker */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setActiveDropdown(activeDropdown === 'lang' ? null : 'lang')}
              aria-label={t.nav.language}
              className={cn(
                'h-10 px-3 rounded-md border flex items-center gap-1.5 text-xs font-bold tracking-wide transition-colors',
                isHomeTop
                  ? 'border-white/25 text-white hover:bg-white/10'
                  : 'border-[var(--kb-line-strong)] text-[#1C1F1A] hover:border-[#1F5C3A]'
              )}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{currentLanguage.nativeLabel}</span>
              <ChevronDown
                className={cn(
                  'w-3 h-3 transition-transform',
                  activeDropdown === 'lang' && 'rotate-180'
                )}
              />
            </button>

            <AnimatePresence>
              {activeDropdown === 'lang' && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16, ease: KB_EASE }}
                  className="absolute top-full right-0 pt-2 w-48 z-50"
                >
                  <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg shadow-[0_16px_40px_rgba(28,31,26,0.16)] p-1.5">
                    {languages.map((lang) => {
                      const active = locale === lang.code;
                      return (
                        <button
                          key={lang.code}
                          type="button"
                          onClick={() => {
                            setLocale(lang.code);
                            setActiveDropdown(null);
                          }}
                          className={cn(
                            'w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-md text-left text-xs transition-colors',
                            active
                              ? 'bg-[#1F5C3A] text-white font-bold'
                              : 'text-[#1C1F1A] hover:bg-[#F7F5EF] font-medium'
                          )}
                        >
                          <span>
                            {lang.nativeLabel}{' '}
                            <span className={active ? 'text-white/75' : 'text-[var(--kb-ink-subtle)]'}>
                              ({lang.label})
                            </span>
                          </span>
                          {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="/login"
            className={cn(
              'h-10 px-3 rounded-md flex items-center gap-1.5 text-[13px] font-semibold transition-colors',
              isHomeTop ? 'text-white/90 hover:text-white' : 'text-[#1C1F1A] hover:text-[#1F5C3A]'
            )}
          >
            <User className="w-4 h-4" />
            <span>{t.nav.signIn}</span>
          </Link>

          <Link
            href="/cart"
            aria-label={`${t.nav.cart} (${totalItems})`}
            className={cn(
              'relative h-10 px-3 rounded-md border flex items-center gap-1.5 text-xs font-bold transition-colors',
              isHomeTop
                ? 'border-white/25 text-white hover:bg-white/10'
                : 'border-[var(--kb-line-strong)] text-[#1C1F1A] hover:border-[#1F5C3A] hover:text-[#1F5C3A]'
            )}
          >
            <ShoppingCart className="w-4 h-4" />
            <span>{t.nav.cart}</span>
            {totalItems > 0 && (
              <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#1F5C3A] text-white font-mono-tech text-[10px] font-bold flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          <Link
            href="/sell"
            className="h-10 px-4 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-[12px] font-bold uppercase tracking-[0.08em] flex items-center gap-1.5 transition-colors group"
          >
            <span>{t.nav.sellMachine}</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2">
          <Link
            href="/cart"
            aria-label={`${t.nav.cart} (${totalItems})`}
            className={cn(
              'relative w-10 h-10 rounded-md border flex items-center justify-center',
              isHomeTop ? 'border-white/25 text-white' : 'border-[var(--kb-line-strong)] text-[#1C1F1A]'
            )}
          >
            <ShoppingCart className="w-4 h-4" />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#1F5C3A] text-white font-mono-tech text-[10px] font-bold flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setIsOpen((prev) => !prev)}
            className={cn(
              'w-10 h-10 rounded-md border flex items-center justify-center',
              isHomeTop ? 'border-white/25 text-white' : 'border-[var(--kb-line-strong)] text-[#1C1F1A]'
            )}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Desktop Search Bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: KB_EASE }}
            className="hidden lg:block overflow-hidden bg-white border-t border-[var(--kb-line)]"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="max-w-3xl mx-auto px-6 py-4 flex items-center gap-3"
            >
              <Search className="w-4 h-4 text-[var(--kb-ink-subtle)] shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.nav.searchPlaceholder}
                className="flex-1 bg-transparent text-sm font-medium text-[#1C1F1A] placeholder:text-[var(--kb-ink-subtle)] outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                {t.nav.searchBtn}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: KB_EASE }}
            className="lg:hidden overflow-hidden bg-[#F7F5EF] border-t border-[var(--kb-line)]"
          >
            <div className="px-4 py-4 space-y-1 max-h-[calc(100vh-4rem)] overflow-y-auto">
              {/* Mobile Language Selector Strip */}
              <div className="pb-3 mb-2 border-b border-[var(--kb-line)]">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-2 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5" /> {t.nav.language}
                </p>
                <div className="grid grid-cols-4 gap-1.5">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => setLocale(lang.code)}
                      className={cn(
                        'py-2 rounded-md text-xs font-bold border transition-colors',
                        locale === lang.code
                          ? 'bg-[#1F5C3A] border-[#1F5C3A] text-white'
                          : 'bg-white border-[var(--kb-line-strong)] text-[#1C1F1A]'
                      )}
                    >
                      {lang.nativeLabel}
                    </button>
                  ))}
                </div>
              </div>

              <Link href="/" className="block px-3 py-2.5 text-sm font-bold text-[#1C1F1A] border-b border-[var(--kb-line)]">
                {t.nav.home}
              </Link>

              <button
                type="button"
                onClick={() => setMobileAccordion(mobileAccordion === 'marketplace' ? null : 'marketplace')}
                className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-bold text-[#1C1F1A] border-b border-[var(--kb-line)]"
              >
                <span>{t.nav.marketplace}</span>
                <ChevronDown className={cn('w-4 h-4 transition-transform', mobileAccordion === 'marketplace' && 'rotate-180')} />
              </button>
              <AnimatePresence>
                {mobileAccordion === 'marketplace' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden pl-4 py-1 space-y-1"
                  >
                    {marketplaceLinks.map((item) => (
                      <Link key={item.href} href={item.href} className="flex items-center gap-2.5 px-3 py-2 text-sm text-[var(--kb-ink-muted)] hover:text-[#1F5C3A]">
                        <item.icon className="w-4 h-4 text-[#1F5C3A]" />
                        <span>{item.label}</span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="button"
                onClick={() => setMobileAccordion(mobileAccordion === 'services' ? null : 'services')}
                className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-bold text-[#1C1F1A] border-b border-[var(--kb-line)]"
              >
                <span>{t.nav.services}</span>
                <ChevronDown className={cn('w-4 h-4 transition-transform', mobileAccordion === 'services' && 'rotate-180')} />
              </button>
              <AnimatePresence>
                {mobileAccordion === 'services' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden pl-4 py-1 space-y-1"
                  >
                    {serviceLinks.map((item) => (
                      <Link key={item.href} href={item.href} className="flex items-center gap-2.5 px-3 py-2 text-sm text-[var(--kb-ink-muted)] hover:text-[#1F5C3A]">
                        <item.icon className="w-4 h-4 text-[#1F5C3A]" />
                        <span>{item.label}</span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              <Link href="/about" className="block px-3 py-2.5 text-sm font-bold text-[#1C1F1A] border-b border-[var(--kb-line)]">
                {t.nav.about}
              </Link>

              <div className="pt-4 grid grid-cols-2 gap-2">
                <Link href="/login" className="py-3 rounded-md border border-[#1F5C3A] text-[#1F5C3A] text-center text-xs font-bold uppercase tracking-wider">
                  {t.nav.signIn}
                </Link>
                <Link href="/sell" className="py-3 rounded-md bg-[#1F5C3A] text-white text-center text-xs font-bold uppercase tracking-wider">
                  {t.nav.sellMachine}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
