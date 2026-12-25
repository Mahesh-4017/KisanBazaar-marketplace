'use client';

import React, { useState } from 'react';
import {
  UserPlus,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  Tractor,
  ShoppingBag,
  Tag,
  Eye,
  EyeOff,
  CheckCircle2,
  Check,
} from 'lucide-react';
import Link from 'next/link';
import { auth, db } from '@/lib/firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

const STATES = [
  ['PB', 'Punjab'],
  ['HR', 'Haryana'],
  ['UP', 'Uttar Pradesh'],
  ['MH', 'Maharashtra'],
  ['RJ', 'Rajasthan'],
  ['MP', 'Madhya Pradesh'],
  ['GJ', 'Gujarat'],
  ['AP', 'Andhra Pradesh'],
  ['TN', 'Tamil Nadu'],
  ['KA', 'Karnataka'],
  ['BR', 'Bihar'],
  ['WB', 'West Bengal'],
];

export default function RegisterPage() {
  const router = useRouter();

  const [role, setRole] = useState<'buyer' | 'seller'>('buyer');
  const [name, setName] = useState('');
  const [state, setState] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const friendly = (code: string) =>
    ({
      'auth/email-already-in-use':
        'An account with this email already exists. Please sign in.',
      'auth/weak-password': 'Password must be at least 6 characters.',
      'auth/invalid-email': 'Please enter a valid email address.',
    }[code] ?? 'Registration failed. Please try again.');

  const strength =
    password.length === 0
      ? 0
      : password.length < 6
        ? 1
        : /[A-Z]/.test(password) && /\d/.test(password) && password.length >= 8
          ? 3
          : 2;

  const strengthLabel = ['', 'Too short', 'Good', 'Strong'][strength];
  const strengthColor = ['', 'bg-red-500', 'bg-[#1F5C3A]', 'bg-[#1F5C3A]'][strength];

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!state) {
      setError('Please select your state.');
      return;
    }
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }

    try {
      setError('');
      setLoading(true);
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      await updateProfile(cred.user, { displayName: name.trim() });

      // Save buyer/seller role and state profile cleanly without failing registration if rules restrict
      try {
        await setDoc(doc(db, 'users', cred.user.uid), {
          uid: cred.user.uid,
          displayName: name.trim(),
          email: email.trim(),
          state,
          role,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch {
        // Profile document creation can be completed later
      }

      router.push('/dashboard');
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code ?? '';
      setError(friendly(code));
    } finally {
      setLoading(false);
    }
  };

  const labelCls =
    'block font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-1.5';
  const inputCls =
    'w-full h-12 px-4 rounded-md border border-[var(--kb-line-strong)] bg-[#F7F5EF] text-sm font-semibold text-[#1C1F1A] placeholder:text-[#8B9186] focus:bg-white focus:border-[#1F5C3A] outline-none transition-colors';

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#F7F5EF] text-[#1C1F1A]">
      {/* Left Brand Showcase Column (Desktop) */}
      <aside className="hidden lg:flex lg:col-span-5 xl:col-span-6 relative bg-[#151C17] text-[#F7F5EF] overflow-hidden flex-col justify-between p-10 xl:p-14">
        <img
          src="/Images/about-showroom-care.jpg"
          alt="Swaraj tractor prepared for delivery"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#151C17] via-[#151C17]/70 to-[#151C17]/50" />
        <div className="kb-grid-dark absolute inset-0 opacity-40 pointer-events-none" />

        <Link href="/" className="relative z-10 inline-flex items-center gap-2.5 self-start">
          <div className="w-10 h-10 rounded-md bg-[#1F5C3A] text-white flex items-center justify-center">
            <Tractor className="w-5 h-5" />
          </div>
          <span className="font-display font-extrabold text-2xl uppercase tracking-tight text-white">
            Kisan<span className="text-[#56B87F]">Bazaar</span>
          </span>
        </Link>

        <div className="relative z-10 max-w-lg my-auto">
          <p className="font-hindi text-sm text-[#56B87F] mb-3">
            नया किसानबाज़ार खाता बनाएँ
          </p>
          <h2 className="font-display font-extrabold text-5xl xl:text-6xl uppercase tracking-[-0.025em] leading-[0.9] text-white mb-6">
            Buy Smarter. Sell <span className="text-[#56B87F]">Directly.</span>
          </h2>
          <ul className="space-y-3 text-sm text-[#D4E0D8]">
            {[
              'Post tractor and implement listings in minutes',
              'Bookmark models and compare specs side by side',
              'Order spare parts with test-mode checkout & tracking',
            ].map((point) => (
              <li key={point} className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#56B87F] shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#9BB0A1]">
          Free Buyer &amp; Seller Registration
        </p>
      </aside>

      {/* Right Form Column */}
      <main className="lg:col-span-7 xl:col-span-6 flex flex-col justify-between px-4 sm:px-8 py-8 sm:py-10">
        {/* Top Utility Row */}
        <div className="max-w-md w-full mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#1F5C3A] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </Link>
          <Link href="/" className="lg:hidden inline-flex items-center gap-1.5">
            <div className="w-7 h-7 rounded-[4px] bg-[#1F5C3A] text-white flex items-center justify-center">
              <Tractor className="w-4 h-4" />
            </div>
            <span className="font-display font-extrabold text-lg uppercase text-[#1C1F1A]">
              KisanBazaar
            </span>
          </Link>
        </div>

        {/* Form Card */}
        <div className="max-w-md w-full mx-auto my-6">
          {/* Unified Login / Register Route Switcher */}
          <div className="grid grid-cols-2 gap-1 p-1 bg-white border border-[var(--kb-line-strong)] rounded-md mb-4">
            <Link
              href="/login"
              className="h-10 rounded-[4px] flex items-center justify-center text-xs font-bold uppercase tracking-[0.1em] text-[var(--kb-ink-muted)] hover:text-[#1C1F1A] transition-colors"
            >
              Sign In
            </Link>
            <span className="h-10 rounded-[4px] bg-[#1F5C3A] text-white flex items-center justify-center text-xs font-bold uppercase tracking-[0.1em]">
              Create Account
            </span>
          </div>

          <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg p-6 sm:p-8 shadow-sm">
            {/* Header */}
            <div className="flex items-center gap-3.5 mb-6 pb-5 border-b border-[var(--kb-line)]">
              <div className="w-11 h-11 rounded-md bg-[#1F5C3A] text-white flex items-center justify-center shrink-0">
                <UserPlus className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-display font-extrabold text-3xl uppercase leading-none text-[#1C1F1A]">
                  Create Account
                </h1>
                <p className="text-xs text-[var(--kb-ink-muted)] mt-1">
                  Join as a buyer or seller — free forever
                </p>
              </div>
            </div>

            <form onSubmit={handleRegister} className="space-y-4">
              {/* Role Selector */}
              <div>
                <p className={labelCls}>I Want To</p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRole('buyer')}
                    className={cn(
                      'h-12 rounded-md border text-xs font-bold uppercase tracking-[0.06em] inline-flex items-center justify-center gap-2 transition-colors',
                      role === 'buyer'
                        ? 'border-[#1F5C3A] bg-[#1F5C3A] text-white'
                        : 'border-[var(--kb-line-strong)] bg-[#F7F5EF] text-[#1C1F1A] hover:border-[#1F5C3A]'
                    )}
                  >
                    <ShoppingBag className="w-4 h-4" /> Buy
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('seller')}
                    className={cn(
                      'h-12 rounded-md border text-xs font-bold uppercase tracking-[0.06em] inline-flex items-center justify-center gap-2 transition-colors',
                      role === 'seller'
                        ? 'border-[#1F5C3A] bg-[#1F5C3A] text-white'
                        : 'border-[var(--kb-line-strong)] bg-[#F7F5EF] text-[#1C1F1A] hover:border-[#1F5C3A]'
                    )}
                  >
                    <Tag className="w-4 h-4" /> Sell
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="reg-name" className={labelCls}>
                    Full Name
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setError('');
                    }}
                    placeholder="Ram Singh"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="reg-state" className={labelCls}>
                    State
                  </label>
                  <select
                    id="reg-state"
                    required
                    value={state}
                    onChange={(e) => {
                      setState(e.target.value);
                      setError('');
                    }}
                    className={cn(inputCls, 'cursor-pointer')}
                  >
                    <option value="">Select state...</option>
                    {STATES.map(([code, label]) => (
                      <option key={code} value={code}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="reg-email" className={labelCls}>
                  Email Address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  placeholder="ram@example.com"
                  className={inputCls}
                />
              </div>

              <div>
                <label htmlFor="reg-password" className={labelCls}>
                  Password
                </label>
                <div className="relative">
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="new-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError('');
                    }}
                    placeholder="Min. 6 characters"
                    className={cn(inputCls, 'pr-11')}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--kb-ink-subtle)] hover:text-[#1C1F1A]"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {password && (
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex-1 h-1.5 bg-[#ECE8DC] rounded-full overflow-hidden flex gap-0.5">
                      {[1, 2, 3].map((lvl) => (
                        <div
                          key={lvl}
                          className={cn(
                            'flex-1 h-full transition-colors',
                            strength >= lvl ? strengthColor : 'bg-transparent'
                          )}
                        />
                      ))}
                    </div>
                    <span className="font-mono-tech text-[10px] font-semibold text-[var(--kb-ink-muted)]">
                      {strengthLabel}
                    </span>
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="reg-confirm" className={labelCls}>
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    id="reg-confirm"
                    type={showConfirm ? 'text' : 'password'}
                    required
                    autoComplete="new-password"
                    value={confirm}
                    onChange={(e) => {
                      setConfirm(e.target.value);
                      setError('');
                    }}
                    placeholder="Re-enter password"
                    className={cn(
                      inputCls,
                      'pr-11',
                      confirm && confirm !== password && 'border-red-400 focus:border-red-500'
                    )}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm((p) => !p)}
                    aria-label={showConfirm ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--kb-ink-subtle)] hover:text-[#1C1F1A]"
                  >
                    {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {confirm && (
                  <p
                    className={cn(
                      'text-[11px] mt-1 font-medium inline-flex items-center gap-1',
                      confirm === password ? 'text-[#1F5C3A]' : 'text-red-600'
                    )}
                  >
                    {confirm === password ? (
                      <>
                        <Check className="w-3 h-3" /> Passwords match
                      </>
                    ) : (
                      'Passwords do not match'
                    )}
                  </p>
                )}
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-800 px-3.5 py-3 rounded-md text-xs font-medium flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full h-13 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white font-bold text-xs sm:text-sm uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-colors disabled:opacity-60 disabled:cursor-not-allowed mt-2"
              >
                {loading ? (
                  'Creating account...'
                ) : (
                  <>
                    Create Account <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Footer Utility Row */}
        <div className="max-w-md w-full mx-auto flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--kb-ink-subtle)]">
          <Link href="/help" className="hover:text-[#1F5C3A] transition-colors">
            Need help registering?
          </Link>
          <Link href="/login" className="hover:text-[#1F5C3A] font-semibold transition-colors">
            Already registered? Sign In →
          </Link>
        </div>
      </main>
    </div>
  );
}
