'use client';

import React, { useEffect, useState } from 'react';
import {
  MessageSquare,
  Eye,
  TrendingDown,
  Bell,
  CheckCheck,
} from 'lucide-react';
import {
  collection,
  query,
  where,
  onSnapshot,
  updateDoc,
  doc,
  writeBatch,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';

interface NotificationItem {
  id: string;
  type?: 'message' | 'view' | 'price' | 'system';
  title?: string;
  body?: string;
  read?: boolean;
  timeAgo?: string;
}

const iconMap = {
  message: MessageSquare,
  view: Eye,
  price: TrendingDown,
  system: Bell,
};

export default function NotificationsPage() {
  const { user } = useAuth();
  const [notifs, setNotifs] = useState<NotificationItem[]>([]);

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, 'notifications'), where('userId', '==', user.uid));
    return onSnapshot(
      q,
      (snap) => {
        setNotifs(
          snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<NotificationItem, 'id'>) }))
        );
      },
      () => setNotifs([])
    );
  }, [user]);

  const unreadCount = notifs.filter((n) => !n.read).length;

  const markAllRead = async () => {
    if (unreadCount === 0) return;
    const batch = writeBatch(db);
    notifs
      .filter((n) => !n.read)
      .forEach((n) => batch.update(doc(db, 'notifications', n.id), { read: true }));
    await batch.commit();
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-[var(--kb-ink-muted)]">
          {unreadCount} unread alert{unreadCount === 1 ? '' : 's'}.
        </p>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={markAllRead}
            className="h-10 px-4 rounded-md border border-[var(--kb-line-strong)] bg-white hover:border-[#1F5C3A] text-xs font-bold uppercase inline-flex items-center gap-2"
          >
            <CheckCheck className="w-4 h-4 text-[#1F5C3A]" /> Mark All Read
          </button>
        )}
      </div>

      <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg overflow-hidden divide-y divide-[var(--kb-line)]">
        {notifs.length === 0 ? (
          <div className="p-14 text-center">
            <div className="w-12 h-12 rounded-md bg-[#F7F5EF] border border-[var(--kb-line)] text-[#1F5C3A] flex items-center justify-center mx-auto mb-3">
              <Bell className="w-5 h-5" />
            </div>
            <h2 className="font-display font-bold text-2xl uppercase text-[#1C1F1A] mb-1">
              All Caught Up
            </h2>
            <p className="text-sm text-[var(--kb-ink-muted)]">
              New enquiries, price drops, and listing updates will appear here.
            </p>
          </div>
        ) : (
          notifs.map((n) => {
            const Icon = iconMap[n.type ?? 'system'] ?? Bell;
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => updateDoc(doc(db, 'notifications', n.id), { read: true })}
                className={cn(
                  'w-full text-left p-5 flex items-start gap-3.5 transition-colors',
                  !n.read ? 'bg-[#F7F5EF]' : 'bg-white hover:bg-[#F7F5EF]/60'
                )}
              >
                <div className="w-10 h-10 rounded-md bg-white border border-[var(--kb-line-strong)] text-[#1F5C3A] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm text-[#1C1F1A]">{n.title}</p>
                  <p className="text-xs text-[var(--kb-ink-muted)] mt-0.5">{n.body}</p>
                </div>
                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  {n.timeAgo && (
                    <span className="font-mono-tech text-[10px] text-[var(--kb-ink-subtle)]">
                      {n.timeAgo}
                    </span>
                  )}
                  {!n.read && <span className="w-2 h-2 rounded-full bg-[#1F5C3A]" />}
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
