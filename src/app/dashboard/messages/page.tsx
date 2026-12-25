'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Search, Send, CheckCheck, MessageSquare, ShieldCheck } from 'lucide-react';
import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  where,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';

interface ChatThread {
  id: string;
  itemTitle: string;
  listingId?: string;
  participants: string[];
  participantNames?: Record<string, string>;
  lastMessage?: string;
  updatedAt?: string;
}

interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  createdAt: string;
}

function MessagesContent() {
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const listingParam = searchParams.get('listing');
  const itemParam = searchParams.get('item');

  const [threads, setThreads] = useState<ChatThread[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [search, setSearch] = useState('');
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);

  // Load real chat threads from Firestore
  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, 'chats'),
      where('participants', 'array-contains', user.uid)
    );
    return onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ChatThread, 'id'>),
        }));
        list.sort((a, b) => (b.updatedAt ?? '').localeCompare(a.updatedAt ?? ''));
        setThreads(list);
        if (!activeId && list.length > 0 && !listingParam) {
          setActiveId(list[0].id);
        }
      },
      () => setThreads([])
    );
  }, [user, listingParam, activeId]);

  // Create or open chat when user clicks "Chat" button on any listing card
  useEffect(() => {
    if (!user || !listingParam) return;
    const chatId = `${user.uid}_${listingParam}`;
    const title = itemParam || `Listing ${listingParam}`;
    const now = new Date().toISOString();

    setDoc(
      doc(db, 'chats', chatId),
      {
        listingId: listingParam,
        itemTitle: title,
        participants: [user.uid, 'seller_desk'],
        participantNames: {
          [user.uid]: user.displayName || user.email?.split('@')[0] || 'Buyer',
          seller_desk: 'KisanBazaar Seller Desk',
        },
        updatedAt: now,
      },
      { merge: true }
    )
      .then(() => setActiveId(chatId))
      .catch(() => {});
  }, [user, listingParam, itemParam]);

  // Subscribe to messages for the active thread
  useEffect(() => {
    if (!activeId) {
      setMessages([]);
      return;
    }
    const q = query(
      collection(db, 'chats', activeId, 'messages'),
      orderBy('createdAt', 'asc')
    );
    return onSnapshot(
      q,
      (snap) => {
        setMessages(
          snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ChatMessage, 'id'>) }))
        );
      },
      () => setMessages([])
    );
  }, [activeId]);

  const activeThread = threads.find((t) => t.id === activeId) ?? null;
  const filtered = threads.filter((t) =>
    (t.itemTitle ?? '').toLowerCase().includes(search.toLowerCase())
  );

  const sendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || !user || !activeId) return;

    setSending(true);
    const now = new Date().toISOString();
    try {
      await addDoc(collection(db, 'chats', activeId, 'messages'), {
        senderId: user.uid,
        senderName: user.displayName || user.email?.split('@')[0] || 'Buyer',
        text,
        createdAt: now,
      });
      await setDoc(
        doc(db, 'chats', activeId),
        { lastMessage: text, updatedAt: now },
        { merge: true }
      );
      setDraft('');
    } finally {
      setSending(false);
    }
  };

  if (!user) {
    return (
      <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg p-12 text-center">
        <p className="text-sm text-[var(--kb-ink-muted)] mb-4">
          Sign in to chat privately with buyers and sellers on KisanBazaar.
        </p>
        <Link
          href="/login"
          className="inline-flex h-11 px-6 items-center rounded-md bg-[#1F5C3A] text-white text-xs font-bold uppercase"
        >
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-140px)] min-h-[540px] bg-white border border-[var(--kb-line-strong)] rounded-lg overflow-hidden flex flex-col md:flex-row">
      {/* Threads Sidebar */}
      <div className="w-full md:w-80 border-b md:border-b-0 md:border-r border-[var(--kb-line)] flex flex-col shrink-0 max-h-[240px] md:max-h-none">
        <div className="p-4 border-b border-[var(--kb-line)] space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#1F5C3A] font-bold inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Private Chat
            </span>
            <span className="font-mono-tech text-[10px] text-[var(--kb-ink-subtle)]">
              {threads.length} thread{threads.length === 1 ? '' : 's'}
            </span>
          </div>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--kb-ink-subtle)]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search chats..."
              className="w-full h-10 pl-9 pr-3 bg-[#F7F5EF] border border-[var(--kb-line)] focus:border-[#1F5C3A] rounded-md text-xs outline-none"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-[var(--kb-line)]">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-xs text-[var(--kb-ink-subtle)]">
              Tap <strong>Chat</strong> on any tractor card to start a conversation here.
            </div>
          ) : (
            filtered.map((thread) => (
              <button
                key={thread.id}
                type="button"
                onClick={() => setActiveId(thread.id)}
                className={cn(
                  'w-full text-left p-4 flex gap-3 transition-colors',
                  activeId === thread.id ? 'bg-[#F7F5EF]' : 'hover:bg-[#F7F5EF]/60'
                )}
              >
                <div className="w-10 h-10 rounded-md bg-[#1F5C3A] text-white font-display font-bold flex items-center justify-center shrink-0">
                  {(thread.itemTitle || 'C').charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm text-[#1C1F1A] truncate">
                    {thread.itemTitle}
                  </p>
                  <p className="text-xs text-[var(--kb-ink-muted)] truncate mt-0.5">
                    {thread.lastMessage || 'No messages yet'}
                  </p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col min-h-0">
        {!activeThread ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <MessageSquare className="w-8 h-8 text-[var(--kb-ink-subtle)] mb-3" />
            <p className="font-bold text-sm text-[#1C1F1A]">No conversation selected</p>
            <p className="text-xs text-[var(--kb-ink-muted)] mt-1 max-w-xs">
              Open any tractor card and click <strong>Chat</strong> to message privately without sharing your phone number publicly.
            </p>
          </div>
        ) : (
          <>
            <div className="px-5 py-3.5 border-b border-[var(--kb-line)] bg-[#F7F5EF] flex items-center justify-between gap-3">
              <div className="min-w-0">
                <h2 className="font-bold text-sm text-[#1C1F1A] truncate">
                  {activeThread.itemTitle}
                </h2>
                <p className="text-[11px] text-[var(--kb-ink-muted)]">
                  Phone numbers stay private unless you choose to add yours for selling or buying.
                </p>
              </div>
              {activeThread.listingId && (
                <Link
                  href={`/listing/${activeThread.listingId}`}
                  className="text-xs font-bold text-[#1F5C3A] hover:underline shrink-0"
                >
                  View Item
                </Link>
              )}
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3 bg-[#F7F5EF]/40">
              {messages.length === 0 ? (
                <p className="text-center text-xs text-[var(--kb-ink-subtle)] py-10">
                  Start the conversation below — ask about hours, condition, RC papers, or price.
                </p>
              ) : (
                messages.map((msg) => {
                  const mine = msg.senderId === user.uid;
                  return (
                    <div
                      key={msg.id}
                      className={cn(
                        'flex flex-col max-w-[80%]',
                        mine ? 'ml-auto items-end' : 'items-start'
                      )}
                    >
                      <div
                        className={cn(
                          'px-4 py-3 rounded-lg text-sm leading-relaxed',
                          mine
                            ? 'bg-[#1F5C3A] text-white'
                            : 'bg-white border border-[var(--kb-line-strong)] text-[#1C1F1A]'
                        )}
                      >
                        {msg.text}
                      </div>
                      <span className="font-mono-tech text-[10px] text-[var(--kb-ink-subtle)] mt-1 inline-flex items-center gap-1">
                        {new Date(msg.createdAt).toLocaleTimeString('en-IN', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                        {mine && <CheckCheck className="w-3 h-3 text-[#1F5C3A]" />}
                      </span>
                    </div>
                  );
                })
              )}
            </div>

            <form
              onSubmit={sendReply}
              className="p-3.5 border-t border-[var(--kb-line)] bg-white flex items-center gap-2"
            >
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Write a message..."
                className="flex-1 h-11 px-4 rounded-md bg-[#F7F5EF] border border-[var(--kb-line-strong)] focus:border-[#1F5C3A] text-sm outline-none"
              />
              <button
                type="submit"
                disabled={sending || !draft.trim()}
                className="h-11 px-4 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] disabled:opacity-50 text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors shrink-0"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default function MessagesPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-[var(--kb-ink-muted)]">Loading messages...</div>}>
      <MessagesContent />
    </Suspense>
  );
}
