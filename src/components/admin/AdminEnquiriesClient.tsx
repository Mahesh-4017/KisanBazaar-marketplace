'use client';

import React, { useState } from 'react';
import { Trash2, Phone, Calendar, AlertTriangle } from 'lucide-react';
import { DbEnquiry } from '@/lib/firebase/types';

export default function AdminEnquiriesClient({
  initialEnquiries,
}: {
  initialEnquiries: DbEnquiry[];
}) {
  const [enquiries, setEnquiries] = useState<DbEnquiry[]>(initialEnquiries);
  const [deleteTarget, setDeleteTarget] = useState<DbEnquiry | null>(null);

  const updateStatus = async (id: string, status: DbEnquiry['status']) => {
    const res = await fetch('/api/admin/enquiries', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const res = await fetch(`/api/admin/enquiries?id=${encodeURIComponent(deleteTarget.id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((e) => e.id !== deleteTarget.id));
      setDeleteTarget(null);
    }
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#1F5C3A] mb-1">
          Customer Leads (Private RLS)
        </p>
        <h1 className="font-display font-extrabold text-4xl uppercase text-[#1C1F1A]">
          Quotes &amp; Test Drives
        </h1>
      </div>

      {enquiries.length === 0 ? (
        <div className="bg-white border border-[#C8C1B1] rounded-lg p-14 text-center">
          <h2 className="font-display font-bold text-2xl uppercase text-[#1C1F1A] mb-1">
            No Enquiries Yet
          </h2>
          <p className="text-sm text-[#4B5247]">
            Quote and test-drive requests submitted from tractor pages will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {enquiries.map((e) => (
            <div
              key={e.id}
              className="bg-white border border-[#C8C1B1] rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-tech text-[10px] font-bold uppercase px-2 py-0.5 rounded-[3px] bg-[#1F5C3A] text-white">
                    {e.type === 'test_drive' ? 'Test Drive' : 'Quote'}
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase font-bold px-2 py-0.5 rounded-[3px] bg-[#ECE8DC] text-[#1C1F1A]">
                    {e.status}
                  </span>
                  <span className="text-xs text-[#6A7066]">
                    {new Date(e.created_at).toLocaleDateString('en-IN')}
                  </span>
                </div>
                <h3 className="font-bold text-base text-[#1C1F1A]">{e.product_name}</h3>
                <p className="text-sm text-[#4B5247] flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="font-semibold text-[#1C1F1A]">{e.customer_name}</span>
                  <a href={`tel:${e.phone}`} className="inline-flex items-center gap-1 text-[#1F5C3A] font-mono-tech">
                    <Phone className="w-3.5 h-3.5" /> {e.phone}
                  </a>
                  {e.preferred_date && (
                    <span className="inline-flex items-center gap-1 font-mono-tech text-xs">
                      <Calendar className="w-3.5 h-3.5" /> {e.preferred_date}
                    </span>
                  )}
                </p>
                {e.message && <p className="text-xs text-[#6A7066]">{e.message}</p>}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <select
                  value={e.status}
                  onChange={(ev) => updateStatus(e.id, ev.target.value as DbEnquiry['status'])}
                  className="h-11 px-3 rounded-md border border-[#C8C1B1] bg-[#F7F5EF] text-xs font-bold uppercase"
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="closed">Closed</option>
                </select>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(e)}
                  className="h-11 w-11 rounded-md bg-red-50 border border-red-200 text-red-700 flex items-center justify-center hover:bg-red-100"
                  aria-label="Delete enquiry"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <div className="bg-white border border-[#C8C1B1] rounded-lg max-w-md w-full p-6 space-y-4">
            <div className="flex items-center gap-2 text-red-700">
              <AlertTriangle className="w-5 h-5" />
              <h3 className="font-display font-bold text-2xl uppercase">Are you sure?</h3>
            </div>
            <p className="text-sm text-[#4B5247]">
              Delete enquiry from <strong>{deleteTarget.customer_name}</strong>?
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="h-11 rounded-md border border-[#C8C1B1] text-xs font-bold uppercase"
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
