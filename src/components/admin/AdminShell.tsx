'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  MessageSquare,
  ShoppingBag,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Tractor,
  PanelLeftClose,
  PanelLeftOpen,
  Users,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Overview', href: '/admin', icon: LayoutDashboard },
  { name: 'Users', href: '/admin/users', icon: Users },
  { name: 'Products', href: '/admin/products', icon: Package },
  { name: 'Enquiries', href: '/admin/enquiries', icon: MessageSquare },
  { name: 'Orders', href: '/admin/orders', icon: ShoppingBag },
];

const SIDEBAR_KEY = 'kb_admin_sidebar_collapsed';

export default function AdminShell({
  children,
  adminEmail,
}: {
  children: React.ReactNode;
  adminEmail?: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(SIDEBAR_KEY) === '1') setCollapsed(true);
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

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[#F7F5EF] text-[#1C1F1A]">
      {/* Fixed Collapsible Desktop Sidebar */}
      <aside
        className={cn(
          'hidden lg:flex lg:flex-col fixed left-0 top-0 bottom-0 z-40 bg-[#151C17] text-[#F7F5EF] border-r border-[#2D3B31] transition-[width] duration-300 ease-out overflow-hidden',
          collapsed ? 'w-[76px]' : 'w-64'
        )}
      >
        <div
          className={cn(
            'h-16 border-b border-[#2D3B31] flex items-center shrink-0',
            collapsed ? 'justify-center px-2' : 'justify-between px-4'
          )}
        >
          <Link href="/admin" title="KisanBazaar Admin" className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-md bg-[#1F5C3A] text-white flex items-center justify-center shrink-0">
              <Tractor className="w-5 h-5" />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="font-display font-extrabold text-xl uppercase leading-none whitespace-nowrap">
                  KisanBazaar
                </p>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#9BB0A1] mt-1 whitespace-nowrap">
                  Single Admin
                </p>
              </div>
            )}
          </Link>

          {!collapsed && (
            <button
              type="button"
              onClick={toggleSidebar}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              className="w-8 h-8 rounded-md text-[#9BB0A1] hover:text-white hover:bg-[#1D2720] flex items-center justify-center shrink-0"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          )}
        </div>

        <nav className="p-3 space-y-1.5 flex-1 overflow-y-auto">
          {navItems.map((item) => {
            const active = item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                title={item.name}
                className={cn(
                  'flex items-center rounded-md font-bold text-sm transition-colors',
                  collapsed ? 'justify-center h-11 w-full' : 'gap-3 px-4 py-3.5',
                  active
                    ? 'bg-[#1F5C3A] text-white'
                    : 'text-[#CBD7D0] hover:bg-[#1D2720] hover:text-white'
                )}
              >
                <item.icon className="w-5 h-5 shrink-0" />
                {!collapsed && <span className="whitespace-nowrap">{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-[#2D3B31] space-y-1.5">
          {collapsed && (
            <button
              type="button"
              onClick={toggleSidebar}
              aria-label="Expand sidebar"
              title="Expand sidebar"
              className="w-full h-10 rounded-md text-[#9BB0A1] hover:text-white hover:bg-[#1D2720] flex items-center justify-center"
            >
              <PanelLeftOpen className="w-4 h-4" />
            </button>
          )}
          {!collapsed && adminEmail && (
            <p className="px-3 text-[11px] text-[#9BB0A1] truncate" title={adminEmail}>
              {adminEmail}
            </p>
          )}
          <Link
            href="/"
            target="_blank"
            title="View Live Site"
            className={cn(
              'flex items-center rounded-md text-xs font-semibold text-[#CBD7D0] hover:bg-[#1D2720] hover:text-white',
              collapsed ? 'justify-center h-10' : 'gap-2.5 px-4 py-2.5'
            )}
          >
            <ExternalLink className="w-4 h-4 shrink-0" />
            {!collapsed && <span className="whitespace-nowrap">View Live Site</span>}
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            title="Sign Out"
            className={cn(
              'w-full flex items-center rounded-md text-sm font-bold text-[#F5B7B1] hover:bg-[#1D2720]',
              collapsed ? 'justify-center h-10' : 'gap-2.5 px-4 py-3'
            )}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!collapsed && <span className="whitespace-nowrap">Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content — shifts with fixed sidebar */}
      <div
        className={cn(
          'min-h-screen flex flex-col transition-[padding-left] duration-300 ease-out',
          collapsed ? 'lg:pl-[76px]' : 'lg:pl-64'
        )}
      >
        {/* Top Bar (Mobile menu + Desktop sidebar toggle) */}
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-8 bg-[#F7F5EF]/95 backdrop-blur-md border-b border-[var(--kb-line-strong)] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="lg:hidden w-10 h-10 rounded-md border border-[var(--kb-line-strong)] bg-white flex items-center justify-center"
              aria-label="Toggle admin menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={toggleSidebar}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              title={collapsed ? 'Open full sidebar' : 'Shrink sidebar'}
              className="hidden lg:flex w-9 h-9 rounded-md border border-[var(--kb-line-strong)] bg-white hover:border-[#1F5C3A] items-center justify-center transition-colors"
            >
              {collapsed ? (
                <PanelLeftOpen className="w-4 h-4" />
              ) : (
                <PanelLeftClose className="w-4 h-4" />
              )}
            </button>
            <span className="font-display font-bold text-xl uppercase text-[#1C1F1A]">
              Admin Panel
            </span>
          </div>

          <Link
            href="/"
            target="_blank"
            className="text-xs font-bold uppercase tracking-wider text-[#1F5C3A] hover:underline hidden sm:inline-flex items-center gap-1.5"
          >
            Live Store <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </header>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="lg:hidden bg-[#151C17] text-[#F7F5EF] px-4 py-4 space-y-2 border-b border-[#2D3B31]">
            {navItems.map((item) => {
              const active = item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3.5 rounded-md font-bold text-sm',
                    active ? 'bg-[#1F5C3A] text-white' : 'text-[#CBD7D0] hover:bg-[#1D2720]'
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  {item.name}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3.5 rounded-md font-bold text-sm text-[#E8A0A0] hover:bg-[#1D2720]"
            >
              <LogOut className="w-5 h-5" /> Sign Out
            </button>
          </div>
        )}

        <main className="flex-1 min-w-0 p-4 sm:p-8 lg:p-10">{children}</main>
      </div>
    </div>
  );
}
