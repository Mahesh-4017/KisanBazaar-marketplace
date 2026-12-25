'use client';

import React, { useState } from 'react';
import { Trash2, AlertTriangle } from 'lucide-react';
import { DbOrder } from '@/lib/firebase/types';
import { formatPrice } from '@/lib/utils';

export default function AdminOrdersClient({
  initialOrders,
}: {
  initialOrders: DbOrder[];
}) {
  const [orders, setOrders] = useState<DbOrder[]>(initialOrders);
  const [deleteTarget, setDeleteTarget] = useState<DbOrder | null>(null);

  const updateStatus = async (id: string, status: DbOrder['status']) => {
    const res = await fetch('/api/admin/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const res = await fetch(`/api/admin/orders?id=${encodeURIComponent(deleteTarget.id)}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setOrders((prev) => prev.filter((o) => o.id !== deleteTarget.id));
      setDeleteTarget(null);
    }
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#1F5C3A] mb-1">
          Parts &amp; Accessories Orders
        </p>
        <h1 className="font-display font-extrabold text-4xl uppercase text-[#1C1F1A]">
          Orders
        </h1>
      </div>

      {orders.length === 0 ? (
        <div className="bg-white border border-[#C8C1B1] rounded-lg p-14 text-center">
          <h2 className="font-display font-bold text-2xl uppercase text-[#1C1F1A] mb-1">
            No Orders Yet
          </h2>
          <p className="text-sm text-[#4B5247]">
            Test-mode spare parts orders placed through /checkout will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div
              key={o.id}
              className="bg-white border border-[#C8C1B1] rounded-lg p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-tech text-xs font-bold text-[#1C1F1A]">
                    {o.reference}
                  </span>
                  <span className="font-mono-tech text-[10px] uppercase font-bold px-2 py-0.5 rounded-[3px] bg-[#1F5C3A] text-white">
                    {o.status.replace('_', ' ')}
                  </span>
                  <span className="text-xs text-[#6A7066]">
                    {new Date(o.created_at).toLocaleDateString('en-IN')}
                  </span>
                </div>
                <span className="font-mono-tech text-lg font-bold text-[#1F5C3A]">
                  {formatPrice(Number(o.total))}
                </span>
              </div>

              <div className="text-sm text-[#4B5247]">
                <strong className="text-[#1C1F1A]">{o.customer_name}</strong> · {o.phone} ·{' '}
                {o.address}, {o.city} {o.pincode} ({o.payment_method.toUpperCase()})
              </div>

              <div className="bg-[#F7F5EF] border border-[#DFDACE] rounded-md p-3 space-y-1 text-xs">
                {(o.items ?? []).map((item, idx) => (
                  <div key={idx} className="flex justify-between">
                    <span>
                      {item.quantity} × {item.name}
                    </span>
                    <span className="font-mono-tech font-bold">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <select
                  value={o.status}
                  onChange={(ev) => updateStatus(o.id, ev.target.value as DbOrder['status'])}
                  className="h-11 px-3 rounded-md border border-[#C8C1B1] bg-[#F7F5EF] text-xs font-bold uppercase"
                >
                  <option value="test_order">Test Order</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="shipped">Shipped</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(o)}
                  className="h-11 w-11 rounded-md bg-red-50 border border-red-200 text-red-700 flex items-center justify-center hover:bg-red-100"
                  aria-label="Delete order"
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
              Delete order <strong>{deleteTarget.reference}</strong>?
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
