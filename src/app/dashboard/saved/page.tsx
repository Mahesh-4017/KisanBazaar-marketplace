'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart, MapPin, Tractor, Trash2, ArrowRight } from 'lucide-react';
import { doc, getDoc, updateDoc, arrayRemove } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/hooks/useAuth';
import { formatPrice } from '@/lib/utils';

interface SavedListing {
  id: string;
  title?: string;
  price?: number;
  location?: string;
  image?: string;
}

export default function SavedItemsPage() {
  const { user } = useAuth();
  const [saved, setSaved] = useState<SavedListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    getDoc(doc(db, 'users', user.uid))
      .then(async (snap) => {
        const ids: string[] = Array.isArray(snap.data()?.savedListings)
          ? snap.data()!.savedListings
          : [];
        const items = await Promise.all(
          ids.map((id) =>
            getDoc(doc(db, 'listings', id)).then((d) =>
              d.exists() ? ({ id: d.id, ...(d.data() as Omit<SavedListing, 'id'>) } as SavedListing) : null
            )
          )
        );
        setSaved(items.filter((x): x is SavedListing => x !== null));
      })
      .catch(() => setSaved([]))
      .finally(() => setLoading(false));
  }, [user]);

  const remove = async (listingId: string) => {
    if (!user) return;
    await updateDoc(doc(db, 'users', user.uid), {
      savedListings: arrayRemove(listingId),
    });
    setSaved((prev) => prev.filter((s) => s.id !== listingId));
  };

  return (
    <div className="space-y-5">
      <p className="text-sm text-[var(--kb-ink-muted)]">
        Tractors and machinery you bookmarked for later.
      </p>

      {loading ? (
        <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg p-12 text-center text-sm text-[var(--kb-ink-muted)]">
          Loading saved items...
        </div>
      ) : saved.length === 0 ? (
        <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg p-14 text-center">
          <div className="w-14 h-14 rounded-md bg-[#F7F5EF] border border-[var(--kb-line)] text-[#1F5C3A] flex items-center justify-center mx-auto mb-4">
            <Heart className="w-6 h-6" />
          </div>
          <h2 className="font-display font-bold text-3xl uppercase text-[#1C1F1A] mb-2">
            Nothing Saved Yet
          </h2>
          <p className="text-sm text-[var(--kb-ink-muted)] max-w-sm mx-auto mb-6">
            Browse the shop and tap the heart icon on any tractor or implement to shortlist it here.
          </p>
          <Link
            href="/buy"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-wider"
          >
            Browse Marketplace <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {saved.map((item) => (
            <div
              key={item.id}
              className="kb-hairline-card bg-white border border-[var(--kb-line-strong)] rounded-lg overflow-hidden flex flex-col"
            >
              <Link
                href={`/listing/${item.id}`}
                className="aspect-[16/10] bg-[#ECE8DC] flex items-center justify-center overflow-hidden"
              >
                {item.image ? (
                  <img src={item.image} alt={item.title ?? ''} className="w-full h-full object-cover" />
                ) : (
                  <Tractor className="w-8 h-8 text-[var(--kb-ink-subtle)]" />
                )}
              </Link>
              <div className="p-4 flex flex-col flex-1">
                <Link href={`/listing/${item.id}`}>
                  <h3 className="font-bold text-base text-[#1C1F1A] truncate hover:text-[#1F5C3A]">
                    {item.title}
                  </h3>
                </Link>
                <p className="font-mono-tech text-sm font-bold text-[#1F5C3A] mt-1">
                  {item.price ? formatPrice(item.price) : 'Price on request'}
                </p>
                {item.location && (
                  <p className="text-xs text-[var(--kb-ink-muted)] mt-1.5 inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {item.location}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => remove(item.id)}
                  className="mt-4 w-full h-10 rounded-md border border-red-200 bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold uppercase inline-flex items-center justify-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
