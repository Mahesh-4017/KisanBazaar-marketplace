'use client';

import React, { useState } from 'react';
import { Search, Phone, Mail, Clock, AlertCircle } from 'lucide-react';
import { DbUser } from '@/lib/firebase/types';
import { cn } from '@/lib/utils';

type Filter = 'all' | 'active7' | 'inactive7' | 'inactive30' | 'noPhone';

function daysSince(iso?: string): number | null {
  if (!iso) return null;
  const t = Date.parse(iso);
  if (!Number.isFinite(t)) return null;
  return Math.max(0, Math.floor((Date.now() - t) / (24 * 60 * 60 * 1000)));
}

export default function AdminUsersClient({ initialUsers }: { initialUsers: DbUser[] }) {
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');

  const filtered = initialUsers.filter((u) => {
    const q = search.trim().toLowerCase();
    if (
      q &&
      !(
        (u.displayName ?? u.name ?? '').toLowerCase().includes(q) ||
        (u.email ?? '').toLowerCase().includes(q) ||
        (u.phone ?? '').includes(q)
      )
    ) {
      return false;
    }

    const days = daysSince(u.lastActiveAt ?? u.created_at);
    if (filter === 'active7') return days !== null && days <= 7;
    if (filter === 'inactive7') return days !== null && days > 7;
    if (filter === 'inactive30') return days !== null && days > 30;
    if (filter === 'noPhone') return !u.phone?.trim();
    return true;
  });

  const tabs: { id: Filter; label: string }[] = [
    { id: 'all', label: `All (${initialUsers.length})` },
    { id: 'active7', label: 'Active (7d)' },
    { id: 'inactive7', label: 'Not back 7d+' },
    { id: 'inactive30', label: 'Not back 30d+' },
    { id: 'noPhone', label: 'Missing Phone' },
  ];

  return (
    <div className="max-w-6xl space-y-6">
      <div>
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#1F5C3A] mb-1">
          User Activity &amp; Retention
        </p>
        <h1 className="font-display font-extrabold text-4xl uppercase text-[#1C1F1A]">
          Users Directory
        </h1>
        <p className="text-sm text-[#4B5247] mt-1">
          Track newly created accounts, returning activity, inactive users, and whether buyers/sellers added their phone number.
        </p>
      </div>

      {/* Filters + Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5 bg-white border border-[#C8C1B1] p-1 rounded-md">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={cn(
                'px-3.5 py-2 rounded-[4px] text-xs font-bold uppercase tracking-wider transition-colors',
                filter === tab.id ? 'bg-[#1F5C3A] text-white' : 'text-[#4B5247] hover:text-[#1C1F1A]'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#6A7066]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, phone..."
            className="w-full h-11 pl-9 pr-4 bg-white border border-[#C8C1B1] focus:border-[#1F5C3A] rounded-md text-sm outline-none"
          />
        </div>
      </div>

      {/* Table / Cards */}
      <div className="bg-white border border-[#C8C1B1] rounded-lg overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center text-sm text-[#6A7066]">
            No users match this filter yet.
          </div>
        ) : (
          <div className="divide-y divide-[#DFDACE]">
            {filtered.map((u) => {
              const name = u.displayName || u.name || 'Unnamed User';
              const days = daysSince(u.lastActiveAt ?? u.created_at);
              const inactive = days !== null && days > 7;
              return (
                <div
                  key={u.id}
                  className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#F7F5EF]/60 transition-colors"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-md bg-[#1F5C3A] text-white font-display font-bold flex items-center justify-center shrink-0">
                      {name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-bold text-sm text-[#1C1F1A] truncate">{name}</p>
                        {u.role && (
                          <span className="font-mono-tech text-[10px] uppercase font-bold px-2 py-0.5 rounded-[3px] bg-[#ECE8DC] text-[#1F5C3A]">
                            {u.role}
                          </span>
                        )}
                        {inactive && (
                          <span className="font-mono-tech text-[10px] uppercase font-bold px-2 py-0.5 rounded-[3px] bg-red-50 border border-red-200 text-red-700">
                            Away {days}d
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#4B5247] mt-1">
                        {u.email && (
                          <span className="inline-flex items-center gap-1">
                            <Mail className="w-3.5 h-3.5" /> {u.email}
                          </span>
                        )}
                        {u.phone ? (
                          <span className="inline-flex items-center gap-1 font-mono-tech text-[#1F5C3A] font-semibold">
                            <Phone className="w-3.5 h-3.5" /> {u.phone}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[#6A7066]">
                            <AlertCircle className="w-3.5 h-3.5" /> No phone added (optional)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="text-left md:text-right shrink-0 font-mono-tech text-[11px] text-[#6A7066] space-y-0.5">
                    <p className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {days === null ? 'Never logged' : days === 0 ? 'Active today' : `Last seen ${days}d ago`}
                    </p>
                    {u.state && <p>{u.state}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
