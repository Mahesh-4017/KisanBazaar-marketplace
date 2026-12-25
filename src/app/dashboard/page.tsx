'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  List,
  Heart,
  MessageSquare,
  Bell,
  Plus,
  ArrowUpRight,
  Settings,
  ShoppingBag,
  Wrench,
} from 'lucide-react';
import { collection, doc, getDoc, onSnapshot, query, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/hooks/useAuth';
import { formatPrice } from '@/lib/utils';

interface UserListing {
  id: string;
  title?: string;
  price?: number;
  status?: string;
  image?: string;
  views?: number;
}

export default function DashboardOverview() {
  const { user } = useAuth();
  const [listings, setListings] = useState<UserListing[]>([]);
  const [savedCount, setSavedCount] = useState(0);
  const [unreadNotifs, setUnreadNotifs] = useState(0);

  useEffect(() => {
    if (!user) return;

    const unsubListings = onSnapshot(
      query(collection(db, 'listings'), where('userId', '==', user.uid)),
      (snap) => {
        setListings(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<UserListing, 'id'>) })));
      },
      () => setListings([])
    );

    const unsubNotifs = onSnapshot(
      query(collection(db, 'notifications'), where('userId', '==', user.uid)),
      (snap) => {
        const unread = snap.docs.filter((d) => !d.data().read).length;
        setUnreadNotifs(unread);
      },
      () => setUnreadNotifs(0)
    );

    getDoc(doc(db, 'users', user.uid))
      .then((snap) => {
        const ids = snap.data()?.savedListings;
        setSavedCount(Array.isArray(ids) ? ids.length : 0);
      })
      .catch(() => setSavedCount(0));

    return () => {
      unsubListings();
      unsubNotifs();
    };
  }, [user]);

  const displayName = user?.displayName ?? user?.email?.split('@')[0] ?? 'Farmer';
  const activeCount = listings.filter((l) => l.status === 'active').length;

  return (
    <div className="space-y-6">
      {/* Compact Welcome Line (header already shows title & Post Ad) */}
      <p className="text-sm text-[var(--kb-ink-muted)]">
        Welcome back, <strong className="text-[#1C1F1A]">{displayName}</strong>. Here is a summary of your account activity.
      </p>

      {/* Live Account Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Listings', value: activeCount, sub: `${listings.length} total`, icon: List, href: '/dashboard/my-listings' },
          { label: 'Saved Items', value: savedCount, sub: 'Shortlisted', icon: Heart, href: '/dashboard/saved' },
          { label: 'Notifications', value: unreadNotifs, sub: 'Unread alerts', icon: Bell, href: '/dashboard/notifications' },
          { label: 'Messages', value: 'Open', sub: 'Buyer & seller chat', icon: MessageSquare, href: '/dashboard/messages' },
        ].map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="kb-hairline-card group bg-white border border-[var(--kb-line-strong)] rounded-lg p-5 hover:border-[#1F5C3A] transition-colors flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-md bg-[#F7F5EF] border border-[var(--kb-line)] text-[#1F5C3A] flex items-center justify-center group-hover:bg-[#1F5C3A] group-hover:text-white transition-colors">
                <stat.icon className="w-5 h-5" strokeWidth={1.75} />
              </div>
              <ArrowUpRight className="w-4 h-4 text-[var(--kb-ink-subtle)] group-hover:text-[#1F5C3A]" />
            </div>
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--kb-ink-subtle)]">
                {stat.label}
              </p>
              <p className="font-display font-extrabold text-3xl text-[#1C1F1A] mt-1 leading-none">
                {stat.value}
              </p>
              <p className="text-xs text-[var(--kb-ink-muted)] mt-1">{stat.sub}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: ShoppingBag, title: 'Shop Tractors & Parts', desc: 'Filter sample tractors, parts, and accessories.', href: '/buy' },
          { icon: Wrench, title: 'Book Field Repair', desc: 'Schedule a mechanic visit for your tractor.', href: '/repair/book' },
          { icon: Settings, title: 'Account Settings', desc: 'Update your name, state, and password.', href: '/dashboard/settings' },
        ].map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="bg-white border border-[var(--kb-line-strong)] rounded-lg p-5 hover:border-[#1F5C3A] transition-colors flex items-start gap-3.5"
          >
            <div className="w-10 h-10 rounded-md bg-[#F7F5EF] border border-[var(--kb-line)] text-[#1F5C3A] flex items-center justify-center shrink-0">
              <item.icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-[#1C1F1A]">{item.title}</h3>
              <p className="text-xs text-[var(--kb-ink-muted)] mt-0.5 leading-relaxed">{item.desc}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Listings Panel */}
      <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-[var(--kb-line)] flex items-center justify-between gap-4">
          <h2 className="font-display font-bold text-2xl uppercase text-[#1C1F1A]">
            Your Recent Listings
          </h2>
          <Link
            href="/dashboard/my-listings"
            className="text-xs font-bold uppercase tracking-wider text-[#1F5C3A] hover:underline"
          >
            Manage All →
          </Link>
        </div>

        {listings.length === 0 ? (
          <div className="p-10 text-center">
            <p className="font-display font-bold text-2xl uppercase text-[#1C1F1A] mb-1">
              No Listings Posted Yet
            </p>
            <p className="text-sm text-[var(--kb-ink-muted)] mb-5">
              Post your tractor or implement ad to start receiving buyer enquiries.
            </p>
            <Link
              href="/sell"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-wider"
            >
              <Plus className="w-4 h-4" /> Post First Ad
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-[var(--kb-line)]">
            {listings.slice(0, 4).map((ad) => (
              <div
                key={ad.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:bg-[#F7F5EF]/60 transition-colors"
              >
                <div className="w-24 h-18 rounded-md overflow-hidden bg-[#ECE8DC] border border-[var(--kb-line)] shrink-0">
                  {ad.image && (
                    <img src={ad.image} alt={ad.title || 'Listing'} className="w-full h-full object-cover" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <span className="font-mono-tech text-[10px] font-bold uppercase px-2 py-0.5 rounded-[3px] bg-[#ECE8DC] text-[#1F5C3A]">
                    {ad.status ?? 'active'}
                  </span>
                  <h3 className="font-bold text-base text-[#1C1F1A] truncate mt-1">{ad.title}</h3>
                  <p className="font-mono-tech text-sm font-bold text-[#1F5C3A]">
                    {ad.price ? formatPrice(ad.price) : 'Price on request'}
                  </p>
                </div>
                <Link
                  href={`/dashboard/my-listings/${ad.id}/edit`}
                  className="px-4 py-2 rounded-md border border-[var(--kb-line-strong)] hover:border-[#1F5C3A] text-xs font-bold uppercase text-[#1C1F1A] self-start sm:self-auto"
                >
                  Edit Ad
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
