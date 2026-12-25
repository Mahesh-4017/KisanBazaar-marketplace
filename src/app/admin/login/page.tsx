'use client';

import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Lock, Tractor, AlertCircle, ArrowLeft } from 'lucide-react';

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get('next') || '/admin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        setError(data.error || 'Could not sign in.');
        setLoading(false);
        return;
      }

      router.push(nextPath.startsWith('/admin') ? nextPath : '/admin');
      router.refresh();
    } catch {
      setError('Network error. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F5EF] flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-white border border-[#C8C1B1] rounded-lg p-7 sm:p-9 shadow-sm">
        <div className="flex items-center gap-3 mb-7 pb-6 border-b border-[#DFDACE]">
          <div className="w-11 h-11 rounded-md bg-[#1F5C3A] text-white flex items-center justify-center">
            <Tractor className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-display font-extrabold text-3xl uppercase leading-none text-[#1C1F1A]">
              Admin Sign In
            </h1>
            <p className="text-xs text-[#6A7066] mt-1">
              Authorized store admin only · No signup available
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-5 p-3.5 rounded-md bg-red-50 border border-red-200 text-red-800 text-xs font-medium flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#4B5247] mb-1.5"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@yourdomain.com"
              className="w-full h-12 px-4 bg-[#F7F5EF] border border-[#C8C1B1] focus:border-[#1F5C3A] rounded-md text-sm font-medium outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#4B5247] mb-1.5"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full h-12 px-4 bg-[#F7F5EF] border border-[#C8C1B1] focus:border-[#1F5C3A] rounded-md text-sm font-medium outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-13 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white font-bold text-sm uppercase tracking-[0.1em] flex items-center justify-center gap-2 transition-colors disabled:opacity-60 mt-2"
          >
            <Lock className="w-4 h-4" />
            {loading ? 'Checking login...' : 'Sign In to Admin'}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-[#DFDACE] flex items-center justify-between text-xs text-[#6A7066]">
          <Link href="/" className="inline-flex items-center gap-1 font-semibold text-[#1F5C3A] hover:underline">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to website
          </Link>
          <span>Firebase Auth</span>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F5EF]" />}>
      <AdminLoginForm />
    </Suspense>
  );
}
