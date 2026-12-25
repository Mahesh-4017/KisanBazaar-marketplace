'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { onAuthStateChanged, signOut, type User } from 'firebase/auth';
import {
  LayoutDashboard,
  List,
  Heart,
  MessageSquare,
  Bell,
  Settings,
  LogOut,
  Tractor,
  Plus,
  Menu,
  X,
  ExternalLink,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { auth } from '@/lib/firebase';
import { cn } from '@/lib/utils';
import { KB_EASE } from '@/components/motion/MotionPrimitives';

const NAV = [
  { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { name: 'My Listings', href: '/dashboard/my-listings', icon: List },
  { name: 'Messages', href: '/dashboard/messages', icon: MessageSquare },
  { name: 'Notifications', href: '/dashboard/notifications', icon: Bell },
  { name: 'Saved Items', href: '/dashboard/saved', icon: Heart },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
] as const;

const SIDEBAR_KEY = 'kb_dash_sidebar_collapsed';

function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F7F5EF]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-md bg-[#1F5C3A] text-white flex items-center justify-center animate-pulse">
          <Tractor className="w-6 h-6" />
        </div>
        <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--kb-ink-muted)]">
          Loading dashboard...
        </p>
      </div>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SIDEBAR_KEY);
      if (saved === '1') setCollapsed(true);
    } catch {
      // ignore
    }
  }, []);

  const toggleSidebar = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SIDEBAR_KEY, next ? '1' : '0');
      } catch {
        // ignore
      }
      return next;
    });
  };

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (!u) {
        router.replace('/login');
      } else {
        setUser(u);
      }
      setLoading(false);
    });
    return () => unsub();
  }, [router]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const handleSignOut = async () => {
    await signOut(auth);
    router.replace('/login');
  };

  if (loading) return <LoadingScreen />;
  if (!user) return null;

  const initial = (user.displayName ?? user.email ?? 'U')[0].toUpperCase();
  const displayName = user.displayName ?? user.email?.split('@')[0] ?? 'Farmer';
  const currentNav = NAV.find((n) =>
    n.href === '/dashboard' ? pathname === '/dashboard' : pathname.startsWith(n.href)
  );
  const pageTitle = currentNav?.name ?? 'Dashboard';

  return (
    <div className="min-h-screen bg-[#F7F5EF] text-[#1C1F1A]">
      {/* Fixed Collapsible Desktop Sidebar */}
      <aside
        className={cn(
          'hidden lg:flex lg:flex-col fixed left-0 top-0 bottom-0 z-40 bg-[#151C17] text-[#F7F5EF] border-r border-[#2D3B31] transition-[width] duration-300 ease-out overflow-hidden',
          collapsed ? 'w-[76px]' : 'w-64'
        )}
      >
        {/* Brand + Collapse Toggle Row */}
        <div
          className={cn(
            'h-16 border-b border-[#2D3B31] shrink-0 flex items-center',
            collapsed ? 'justify-center px-2' : 'justify-between px-4'
          )}
        >
          <Link
            href="/"
            title="KisanBazaar Home"
            className="flex items-center gap-2.5 min-w-0"
          >
            <div className="w-9 h-9 rounded-md bg-[#1F5C3A] text-white flex items-center justify-center shrink-0">
              <Tractor className="w-4 h-4" />
            </div>
            {!collapsed && (
              <span className="font-display font-extrabold text-xl uppercase tracking-tight text-white whitespace-nowrap">
                Kisan<span className="text-[#56B87F]">Bazaar</span>
              </span>
            )}
          </Link>

          {!collapsed && (
            <button
              type="button"
              onClick={toggleSidebar}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              className="w-8 h-8 rounded-md text-[#9BB0A1] hover:text-white hover:bg-[#1D2720] flex items-center justify-center transition-colors shrink-0"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* User Profile Chip */}
        <div
          className={cn(
            'mt-4 mb-2 rounded-md bg-[#1D2720] border border-[#2D3B31] flex items-center',
            collapsed ? 'mx-3 p-2 justify-center' : 'mx-4 p-3 gap-3'
          )}
          title={displayName}
        >
          <div className="w-9 h-9 rounded-md bg-[#1F5C3A] text-white font-display font-bold text-base flex items-center justify-center shrink-0">
            {initial}
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-sm font-bold text-white truncate">{displayName}</p>
              <p className="text-[11px] text-[#9BB0A1] truncate">
                {user.email || user.phoneNumber || 'Member'}
              </p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {NAV.map((item) => {
            const isActive =
              item.href === '/dashboard'
                ? pathname === '/dashboard'
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                title={item.name}
                className={cn(
                  'relative flex items-center rounded-md text-sm font-semibold transition-colors',
                  collapsed ? 'justify-center h-11 w-full' : 'gap-3 px-3.5 py-3',
                  isActive
                    ? 'bg-[#1F5C3A] text-white'
                    : 'text-[#B7C7BC] hover:bg-[#1D2720] hover:text-white'
                )}
              >
                <item.icon className="w-4 h-4 shrink-0" strokeWidth={1.85} />
                {!collapsed && <span className="whitespace-nowrap">{item.name}</span>}
                {isActive && (
                  <motion.span
                    layoutId="kb-dash-active"
                    className="absolute left-0 top-2 bottom-2 w-[3px] bg-[#56B87F] rounded-r"
                    transition={{ duration: 0.25, ease: KB_EASE }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-3 border-t border-[#2D3B31] space-y-1">
          {collapsed && (
            <button
              type="button"
              onClick={toggleSidebar}
              aria-label="Expand sidebar"
              title="Expand sidebar"
              className="w-full h-10 rounded-md text-[#9BB0A1] hover:text-white hover:bg-[#1D2720] flex items-center justify-center transition-colors"
            >
              <PanelLeftOpen className="w-4 h-4" />
            </button>
          )}
          <Link
            href="/"
            title="Browse Marketplace"
            className={cn(
              'flex items-center rounded-md text-xs font-semibold text-[#9BB0A1] hover:bg-[#1D2720] hover:text-white transition-colors',
              collapsed ? 'justify-center h-10' : 'gap-2.5 px-3.5 py-2.5'
            )}
          >
            <ExternalLink className="w-4 h-4 shrink-0" />
            {!collapsed && <span className="whitespace-nowrap">Browse Marketplace</span>}
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            title="Sign Out"
            className={cn(
              'w-full flex items-center rounded-md text-sm font-semibold text-[#F5B7B1] hover:bg-[#1D2720] transition-colors',
              collapsed ? 'justify-center h-10' : 'gap-2.5 px-3.5 py-2.5'
            )}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!collapsed && <span className="whitespace-nowrap">Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area — shifts smoothly with fixed sidebar */}
      <div
        className={cn(
          'min-h-screen flex flex-col transition-[padding-left] duration-300 ease-out',
          collapsed ? 'lg:pl-[76px]' : 'lg:pl-64'
        )}
      >
        {/* Sticky Top Bar */}
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-8 bg-[#F7F5EF]/95 backdrop-blur-md border-b border-[var(--kb-line-strong)] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            {/* Mobile drawer button */}
            <button
              type="button"
              aria-label="Toggle dashboard menu"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden w-10 h-10 rounded-md border border-[var(--kb-line-strong)] bg-white flex items-center justify-center text-[#1C1F1A]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {/* Desktop short/long sidebar toggle */}
            <button
              type="button"
              onClick={toggleSidebar}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={collapsed ? 'Open full sidebar' : 'Shrink sidebar'}
              className="hidden lg:flex w-9 h-9 rounded-md border border-[var(--kb-line-strong)] bg-white hover:border-[#1F5C3A] text-[#1C1F1A] items-center justify-center transition-colors shrink-0"
            >
              {collapsed ? (
                <PanelLeftOpen className="w-4 h-4" />
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </button>

            <div className="min-w-0">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--kb-ink-subtle)] leading-none hidden sm:block">
                Account Dashboard
              </p>
              <h2 className="font-display font-bold text-xl uppercase tracking-tight text-[#1C1F1A] leading-tight truncate">
                {pageTitle}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/sell"
              className="h-10 px-4 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-[0.1em] inline-flex items-center gap-1.5 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Post Ad</span>
            </Link>
            <Link
              href="/dashboard/settings"
              aria-label="Account settings"
              className="w-10 h-10 rounded-md bg-[#151C17] text-white font-display font-bold text-base flex items-center justify-center"
            >
              {initial}
            </Link>
          </div>
        </header>

        {/* Mobile Drawer Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: KB_EASE }}
              className="lg:hidden overflow-hidden bg-[#151C17] text-[#F7F5EF] border-b border-[#2D3B31]"
            >
              <nav className="p-3 space-y-1">
                {NAV.map((item) => {
                  const isActive =
                    item.href === '/dashboard'
                      ? pathname === '/dashboard'
                      : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        'flex items-center gap-3 px-4 py-3 rounded-md text-sm font-semibold',
                        isActive
                          ? 'bg-[#1F5C3A] text-white'
                          : 'text-[#CBD7D0] hover:bg-[#1D2720]'
                      )}
                    >
                      <item.icon className="w-4 h-4" />
                      {item.name}
                    </Link>
                  );
                })}
                <div className="pt-2 mt-2 border-t border-[#2D3B31] grid grid-cols-2 gap-2">
                  <Link
                    href="/"
                    className="py-2.5 px-3 rounded-md bg-[#1D2720] text-center text-xs font-semibold text-[#CBD7D0]"
                  >
                    Marketplace
                  </Link>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="py-2.5 px-3 rounded-md bg-red-950/60 text-center text-xs font-semibold text-[#F5B7B1]"
                  >
                    Sign Out
                  </button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-8 max-w-6xl w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: KB_EASE }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
