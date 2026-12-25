'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Eye,
  Heart,
  Edit2,
  Trash2,
  Search,
  Plus,
  AlertTriangle,
  Tractor,
} from 'lucide-react';
import {
  collection,
  query,
  where,
  onSnapshot,
  deleteDoc,
  doc,
  updateDoc,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/hooks/useAuth';
import { formatPrice, cn } from '@/lib/utils';

type Tab = 'active' | 'pending' | 'sold';

interface ListingItem {
  id: string;
  title?: string;
  price?: number;
  status?: Tab;
  image?: string;
  photos?: string[];
  views?: number;
  saves?: number;
  location?: string;
}

export default function MyListingsPage() {
  const { user } = useAuth();
  const [tab, setTab] = useState<Tab>('active');
  const [listings, setListings] = useState<ListingItem[]>([]);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<ListingItem | null>(null);

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, 'listings'), where('userId', '==', user.uid));
    const unsub = onSnapshot(
      q,
      (snap) => {
        setListings(
          snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ListingItem, 'id'>) }))
        );
      },
      () => setListings([])
    );
    return () => unsub();
  }, [user]);

  const filtered = listings
    .filter((l) => (l.status ?? 'active') === tab)
    .filter((l) => (l.title ?? '').toLowerCase().includes(search.toLowerCase()));

  const markSold = async (id: string) => {
    await updateDoc(doc(db, 'listings', id), { status: 'sold' });
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    await deleteDoc(doc(db, 'listings', deleteTarget.id));
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-5">
      {/* Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex bg-white border border-[var(--kb-line-strong)] p-1 rounded-md overflow-x-auto">
          {(['active', 'pending', 'sold'] as Tab[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={cn(
                'px-4 py-2 rounded-[4px] text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap',
                tab === t
                  ? 'bg-[#1F5C3A] text-white'
                  : 'text-[var(--kb-ink-muted)] hover:text-[#1C1F1A]'
              )}
            >
              {t} ({listings.filter((l) => (l.status ?? 'active') === t).length})
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--kb-ink-subtle)]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search listings..."
            className="w-full h-11 pl-9 pr-4 bg-white border border-[var(--kb-line-strong)] focus:border-[#1F5C3A] rounded-md text-sm outline-none"
          />
        </div>
      </div>

      {/* Listings */}
      <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg overflow-hidden divide-y divide-[var(--kb-line)]">
        {filtered.length === 0 ? (
          <div className="p-12 text-center">
            <Tractor className="w-8 h-8 text-[var(--kb-ink-subtle)] mx-auto mb-3" />
            <h2 className="font-display font-bold text-2xl uppercase text-[#1C1F1A] mb-1">
              No {tab} listings
            </h2>
            <p className="text-sm text-[var(--kb-ink-muted)] mb-5">
              Items matching this tab will appear here.
            </p>
            {tab === 'active' && (
              <Link
                href="/sell"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#1F5C3A] text-white text-xs font-bold uppercase"
              >
                <Plus className="w-4 h-4" /> Post Equipment
              </Link>
            )}
          </div>
        ) : (
          filtered.map((ad) => (
            <div
              key={ad.id}
              className="p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:bg-[#F7F5EF]/60 transition-colors"
            >
              <div className="w-24 h-18 rounded-md bg-[#ECE8DC] border border-[var(--kb-line)] overflow-hidden shrink-0 flex items-center justify-center">
                {ad.image || ad.photos?.[0] ? (
                  <img
                    src={ad.image || ad.photos?.[0]}
                    alt={ad.title ?? ''}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Tractor className="w-5 h-5 text-[var(--kb-ink-subtle)]" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <span className="font-mono-tech text-[10px] font-bold uppercase px-2 py-0.5 rounded-[3px] bg-[#ECE8DC] text-[#1F5C3A]">
                  {tab}
                </span>
                <h3 className="font-bold text-base text-[#1C1F1A] truncate mt-1">
                  {ad.title || 'Untitled Listing'}
                </h3>
                <p className="font-mono-tech text-sm font-bold text-[#1F5C3A]">
                  {ad.price ? formatPrice(ad.price) : '—'}
                </p>
                <div className="flex items-center gap-4 text-xs text-[var(--kb-ink-muted)] mt-1">
                  <span className="inline-flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" /> {ad.views ?? 0}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5" /> {ad.saves ?? 0}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {tab === 'active' && (
                  <button
                    type="button"
                    onClick={() => markSold(ad.id)}
                    className="h-10 px-3.5 rounded-md border border-[var(--kb-line-strong)] bg-white hover:border-[#1F5C3A] text-xs font-bold uppercase"
                  >
                    Mark Sold
                  </button>
                )}
                <Link
                  href={`/dashboard/my-listings/${ad.id}/edit`}
                  className="h-10 px-3.5 rounded-md border border-[var(--kb-line-strong)] bg-[#F7F5EF] hover:border-[#1F5C3A] text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Edit2 className="w-3.5 h-3.5" /> Edit
                </Link>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(ad)}
                  aria-label="Delete listing"
                  className="h-10 w-10 rounded-md border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 flex items-center justify-center"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Confirm Delete */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg max-w-md w-full p-6 space-y-4">
            <div className="flex items-center gap-2 text-red-700">
              <AlertTriangle className="w-5 h-5" />
              <h3 className="font-display font-bold text-2xl uppercase">Are you sure?</h3>
            </div>
            <p className="text-sm text-[var(--kb-ink-muted)]">
              Permanently delete <strong>{deleteTarget.title}</strong>?
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="h-11 rounded-md border border-[var(--kb-line-strong)] text-xs font-bold uppercase"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="h-11 rounded-md bg-red-600 text-white text-xs font-bold uppercase"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
