'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Check, AlertTriangle, ArrowLeft, ArrowRight, ShieldCheck, AlertCircle, Loader2 } from 'lucide-react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import { HairlineRule } from '@/components/motion/MotionPrimitives';

function normalizeIndianPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 10) return digits;
  if (digits.length === 12 && digits.startsWith('91')) return digits.slice(2);
  return null;
}

export default function CheckoutPage() {
  const { user } = useAuth();
  const { items, subtotal, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [orderId, setOrderId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
  });

  useEffect(() => {
    if (!user) return;
    let active = true;
    getDoc(doc(db, 'users', user.uid))
      .then((snap) => {
        if (!active) return;
        const data = snap.exists() ? (snap.data() as Record<string, unknown>) : {};
        setForm((prev) => ({
          fullName:
            prev.fullName ||
            (typeof data.displayName === 'string' && data.displayName.trim()) ||
            user.displayName ||
            '',
          phone: prev.phone || (typeof data.phone === 'string' ? data.phone : ''),
          address: prev.address || (typeof data.address === 'string' ? data.address : ''),
          city: prev.city || (typeof data.city === 'string' ? data.city : ''),
          pincode: prev.pincode || (typeof data.pincode === 'string' ? data.pincode : ''),
        }));
      })
      .catch(() => {
        if (!active) return;
        if (user.displayName) {
          setForm((prev) => ({ ...prev, fullName: prev.fullName || user.displayName || '' }));
        }
      });
    return () => {
      active = false;
    };
  }, [user]);

  const shipping = items.length > 0 ? (subtotal >= 5000 ? 0 : 199) : 0;
  const total = subtotal + shipping;

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (form.fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const cleanPhone = normalizeIndianPhone(form.phone);
    if (!cleanPhone) {
      setError('Please enter a valid 10-digit Indian mobile number to complete this order.');
      return;
    }
    if (form.address.trim().length < 5) {
      setError('Please enter your full village or street delivery address.');
      return;
    }
    if (form.city.trim().length < 2) {
      setError('Please enter your district or city.');
      return;
    }
    if (!/^\d{6}$/.test(form.pincode.trim())) {
      setError('Please enter a valid 6-digit PIN code.');
      return;
    }

    setSubmitting(true);
    const id = `KB-TEST-${Date.now().toString().slice(-6)}`;
    try {
      // Save real contact details privately on signed-in user's profile
      if (user) {
        await setDoc(
          doc(db, 'users', user.uid),
          {
            uid: user.uid,
            email: user.email ?? '',
            displayName: form.fullName.trim(),
            phone: cleanPhone,
            city: form.city.trim(),
            address: form.address.trim(),
            pincode: form.pincode.trim(),
            lastActiveAt: new Date().toISOString(),
          },
          { merge: true }
        ).catch(() => {});
      }

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reference: id,
          customer_name: form.fullName.trim(),
          phone: cleanPhone,
          address: form.address.trim(),
          city: form.city.trim(),
          pincode: form.pincode.trim(),
          payment_method: paymentMethod,
          items: items.map((i) => ({
            productId: i.product.id,
            name: i.product.name,
            price: i.product.price,
            quantity: i.quantity,
          })),
          subtotal,
          shipping,
          total,
        }),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setError(data.error || 'Could not place your order. Please try again.');
        return;
      }

      setOrderId(id);
      clearCart();
    } catch {
      setError('Network error while placing your order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (orderId) {
    return (
      <div className="pt-28 pb-24 px-4 max-w-xl mx-auto min-h-screen">
        <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg p-8 sm:p-12 text-center">
          <div className="w-14 h-14 rounded-md bg-[#1F5C3A] text-white flex items-center justify-center mx-auto mb-5">
            <Check className="w-7 h-7" strokeWidth={2.5} />
          </div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#1F5C3A] mb-2">
            Test Order Confirmed
          </p>
          <h1 className="font-display font-extrabold text-4xl uppercase text-[#1C1F1A] mb-3">
            Order Placed (Test Mode)
          </h1>
          <p className="font-mono-tech text-sm text-[var(--kb-ink-muted)] mb-6">
            Reference: <strong className="text-[#1C1F1A]">{orderId}</strong>
          </p>
          <p className="text-sm text-[var(--kb-ink-muted)] mb-8">
            No real payment was processed. This confirms the spare parts checkout flow works end to end.
          </p>
          <Link
            href="/buy?tab=parts"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-[0.12em]"
          >
            Continue Shopping <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-24 px-4 sm:px-6 lg:px-8 max-w-[1160px] mx-auto min-h-screen">
      <Link
        href="/cart"
        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1F5C3A] mb-4"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Cart
      </Link>

      <HairlineRule className="mb-6" />

      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl uppercase text-[#1C1F1A]">
          Test Mode <span className="text-[#1F5C3A]">Checkout.</span>
        </h1>
        <span className="inline-flex items-center gap-2 bg-[#1F5C3A]/10 border border-[#1F5C3A]/35 text-[#1F5C3A] px-3 py-1.5 rounded-md text-xs font-bold">
          <AlertTriangle className="w-4 h-4" /> No real payment is charged
        </span>
      </div>

      {items.length === 0 ? (
        <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg p-12 text-center">
          <p className="text-sm text-[var(--kb-ink-muted)] mb-5">
            Your cart is empty. Add a sample part or accessory first.
          </p>
          <Link
            href="/buy?tab=parts"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#1F5C3A] text-white text-xs font-bold uppercase"
          >
            Browse Parts
          </Link>
        </div>
      ) : (
        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Delivery & Payment Form */}
          <div className="lg:col-span-7 space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-2.5 text-sm text-red-800">
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg p-6 sm:p-7 space-y-4">
              <div>
                <h2 className="font-display font-bold text-2xl uppercase text-[#1C1F1A]">
                  Delivery Details
                </h2>
                <p className="flex items-start gap-1.5 text-xs text-[var(--kb-ink-muted)] mt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#1F5C3A] shrink-0 mt-0.5" />
                  <span>
                    Real contact details are required when purchasing. Your mobile number is kept private for order fulfillment only.
                  </span>
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--kb-ink-subtle)] mb-1.5">
                    Full Name
                  </label>
                  <input
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Farmer / Buyer name"
                    className="w-full px-4 py-3 bg-[#F7F5EF] border border-[var(--kb-line-strong)] rounded-md text-sm outline-none focus:border-[#1F5C3A]"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--kb-ink-subtle)] mb-1.5">
                    Mobile Number
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-4 py-3 bg-[#F7F5EF] border border-[var(--kb-line-strong)] rounded-md text-sm outline-none focus:border-[#1F5C3A]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--kb-ink-subtle)] mb-1.5">
                  Village / Street Address
                </label>
                <input
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="House / Mandi / Tehsil"
                  className="w-full px-4 py-3 bg-[#F7F5EF] border border-[var(--kb-line-strong)] rounded-md text-sm outline-none focus:border-[#1F5C3A]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--kb-ink-subtle)] mb-1.5">
                    District / City
                  </label>
                  <input
                    required
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Ludhiana"
                    className="w-full px-4 py-3 bg-[#F7F5EF] border border-[var(--kb-line-strong)] rounded-md text-sm outline-none focus:border-[#1F5C3A]"
                  />
                </div>
                <div>
                  <label className="block font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--kb-ink-subtle)] mb-1.5">
                    PIN Code
                  </label>
                  <input
                    required
                    value={form.pincode}
                    onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                    placeholder="141001"
                    className="w-full px-4 py-3 bg-[#F7F5EF] border border-[var(--kb-line-strong)] rounded-md font-mono-tech text-sm outline-none focus:border-[#1F5C3A]"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg p-6 sm:p-7">
              <h2 className="font-display font-bold text-2xl uppercase text-[#1C1F1A] mb-4">
                Payment Method (Test Mode)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'upi' as const, label: 'UPI (Test)' },
                  { id: 'card' as const, label: 'Card (Test)' },
                  { id: 'cod' as const, label: 'Cash on Delivery' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id)}
                    className={`p-4 rounded-md border text-sm font-bold transition-colors ${
                      paymentMethod === m.id
                        ? 'border-[#1F5C3A] bg-[#1F5C3A] text-white'
                        : 'border-[var(--kb-line-strong)] bg-[#F7F5EF] text-[#1C1F1A]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-5 bg-white border border-[var(--kb-line-strong)] rounded-lg p-6 sm:p-7 lg:sticky lg:top-24">
            <h2 className="font-display font-bold text-2xl uppercase text-[#1C1F1A] mb-4">
              Items ({items.length})
            </h2>
            <div className="space-y-3 pb-5 mb-5 border-b border-[var(--kb-line)] max-h-64 overflow-y-auto">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex items-center justify-between gap-3 text-sm">
                  <div className="min-w-0">
                    <p className="font-semibold text-[#1C1F1A] truncate">{product.name}</p>
                    <p className="font-mono-tech text-[11px] text-[var(--kb-ink-subtle)]">
                      Qty {quantity} × {formatPrice(product.price)}
                    </p>
                  </div>
                  <p className="font-mono-tech font-bold shrink-0">
                    {formatPrice(product.price * quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-sm pb-5 mb-5 border-b border-[var(--kb-line)]">
              <div className="flex justify-between">
                <span className="text-[var(--kb-ink-muted)]">Subtotal</span>
                <span className="font-mono-tech">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--kb-ink-muted)]">Delivery</span>
                <span className="font-mono-tech">
                  {shipping === 0 ? 'Free' : formatPrice(shipping)}
                </span>
              </div>
            </div>

            <div className="flex justify-between items-baseline mb-6">
              <span className="font-bold text-[#1C1F1A]">Total Due (Test)</span>
              <span className="font-mono-tech text-2xl font-bold text-[#1C1F1A]">
                {formatPrice(total)}
              </span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-14 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] disabled:opacity-60 text-white font-bold text-sm uppercase tracking-[0.1em] transition-colors inline-flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  Placing Order <Loader2 className="w-4 h-4 animate-spin" />
                </>
              ) : (
                `Place Test Order — ${formatPrice(total)}`
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
