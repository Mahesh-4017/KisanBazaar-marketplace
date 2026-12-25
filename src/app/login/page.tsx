'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Smartphone,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Mail,
  AlertCircle,
  RefreshCw,
  Tractor,
  Eye,
  EyeOff,
  CheckCircle2,
} from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { auth, db } from '@/lib/firebase';
import {
  signInWithEmailAndPassword,
  signInWithPhoneNumber,
  RecaptchaVerifier,
  ConfirmationResult,
  type User as FirebaseUser,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { KB_EASE } from '@/components/motion/MotionPrimitives';
import { cn } from '@/lib/utils';

declare global {
  interface Window {
    recaptchaVerifier: RecaptchaVerifier | null;
  }
}

export default function LoginPage() {
  const router = useRouter();

  const [step, setStep] = useState<1 | 2>(1);
  const [authMethod, setAuthMethod] = useState<'phone' | 'email'>('phone');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Phone auth
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [confirmationResult, setConfirmationResult] =
    useState<ConfirmationResult | null>(null);
  const [resendTimer, setResendTimer] = useState(0);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Email auth
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // reCAPTCHA
  const [recaptchaReady, setRecaptchaReady] = useState(false);
  const recaptchaContainerRef = useRef<HTMLDivElement | null>(null);
  const recaptchaInFlightRef = useRef(false);

  const clearRecaptcha = () => {
    try {
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.clear();
        window.recaptchaVerifier = null;
      }
    } catch {
      window.recaptchaVerifier = null;
    }
    if (recaptchaContainerRef.current) {
      recaptchaContainerRef.current.innerHTML = '';
    }
    setRecaptchaReady(false);
  };

  const setupRecaptcha = async (isCancelled?: () => boolean) => {
    if (typeof window === 'undefined' || recaptchaInFlightRef.current) return;
    const container = recaptchaContainerRef.current;
    if (!container) return;

    recaptchaInFlightRef.current = true;
    try {
      clearRecaptcha();

      // Always render into a brand-new empty child node so StrictMode / HMR never collide
      const mountNode = document.createElement('div');
      container.appendChild(mountNode);

      const verifier = new RecaptchaVerifier(auth, mountNode, {
        size: 'invisible',
        callback: () => { },
        'expired-callback': async () => {
          setError('reCAPTCHA expired. Refreshing...');
          await resetRecaptcha();
        },
      });

      window.recaptchaVerifier = verifier;
      await verifier.render();

      if (isCancelled?.()) {
        try {
          verifier.clear();
        } catch {
          // ignore
        }
        if (window.recaptchaVerifier === verifier) {
          window.recaptchaVerifier = null;
        }
        return;
      }

      setRecaptchaReady(true);
    } catch (err) {
      console.error('reCAPTCHA setup error:', err);
      clearRecaptcha();
    } finally {
      recaptchaInFlightRef.current = false;
    }
  };

  const resetRecaptcha = async () => {
    clearRecaptcha();
    await setupRecaptcha();
  };

  useEffect(() => {
    let cancelled = false;
    setupRecaptcha(() => cancelled);
    return () => {
      cancelled = true;
      clearRecaptcha();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (resendTimer <= 0) return;
    const timer = setInterval(() => setResendTimer((p) => p - 1), 1000);
    return () => clearInterval(timer);
  }, [resendTimer]);

  const getFriendlyError = (err: unknown): string => {
    const e = err as { code?: string; message?: string };
    const code = e?.code || '';
    const map: Record<string, string> = {
      'auth/invalid-phone-number': 'Enter a valid 10-digit phone number.',
      'auth/too-many-requests': 'Too many attempts. Please try again later.',
      'auth/invalid-verification-code': 'Invalid OTP. Please try again.',
      'auth/code-expired': 'OTP expired. Please request a new one.',
      'auth/user-not-found': 'No account found with this email.',
      'auth/wrong-password': 'Incorrect password.',
      'auth/invalid-credential': 'Invalid email or password.',
      'auth/invalid-email': 'Please enter a valid email address.',
      'auth/unauthorized-domain': 'This domain is not authorized in Firebase.',
      'auth/invalid-app-credential': 'reCAPTCHA verification failed. Please retry.',
      'auth/operation-not-allowed': 'Phone auth is not enabled in Firebase.',
    };
    return map[code] || e?.message || 'Something went wrong.';
  };

  const createUserProfile = async (user: FirebaseUser): Promise<boolean> => {
    const userRef = doc(db, 'users', user.uid);
    const snap = await getDoc(userRef);

    if (!snap.exists()) {
      await setDoc(userRef, {
        uid: user.uid,
        phone: user.phoneNumber || '',
        email: user.email || '',
        displayName: user.displayName || '',
        role: 'buyer',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return true;
    }
    return false;
  };

  const handleSendOtp = async () => {
    const digits = phone.replace(/\D/g, '');
    if (digits.length !== 10) {
      setError('Enter a valid 10-digit phone number.');
      return;
    }
    if (!window.recaptchaVerifier || !recaptchaReady) {
      setError('reCAPTCHA is loading. Please wait and try again.');
      await resetRecaptcha();
      return;
    }

    try {
      setLoading(true);
      setError('');
      const result = await signInWithPhoneNumber(
        auth,
        `+91${digits}`,
        window.recaptchaVerifier
      );
      setConfirmationResult(result);
      setStep(2);
      setOtp(['', '', '', '', '', '']);
      setResendTimer(30);
      setTimeout(() => otpRefs.current[0]?.focus(), 100);
    } catch (err) {
      console.error('OTP send error:', err);
      setError(getFriendlyError(err));
      await resetRecaptcha();
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    const code = otp.join('');
    if (code.length !== 6) {
      setError('Please enter the complete 6-digit OTP.');
      return;
    }
    if (!confirmationResult) {
      setError('Session expired. Please request a new OTP.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      const result = await confirmationResult.confirm(code);
      const isNewUser = await createUserProfile(result.user);
      router.push(isNewUser ? '/complete-profile' : '/dashboard');
    } catch (err) {
      setError(getFriendlyError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleEmailSignIn = async () => {
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await signInWithEmailAndPassword(auth, email, password);
      router.push('/dashboard');
    } catch (err) {
      setError(getFriendlyError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = () => {
    setStep(1);
    setError('');
    setOtp(['', '', '', '', '', '']);
    setTimeout(handleSendOtp, 300);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    setError('');
    if (value && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const next = ['', '', '', '', '', ''];
    for (let i = 0; i < pasted.length; i++) next[i] = pasted[i];
    setOtp(next);
    const focusIdx = Math.min(pasted.length, 5);
    otpRefs.current[focusIdx]?.focus();
  };

  const handleOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const labelCls =
    'block font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-1.5';
  const inputCls =
    'w-full h-12 px-4 rounded-md border border-[var(--kb-line-strong)] bg-[#F7F5EF] text-sm font-semibold text-[#1C1F1A] placeholder:text-[#8B9186] focus:bg-white focus:border-[#1F5C3A] outline-none transition-colors';

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-12 bg-[#F7F5EF] text-[#1C1F1A]">
      {/* Left Brand Showcase Column (Desktop) */}
      <aside className="hidden lg:flex lg:col-span-5 xl:col-span-6 relative bg-[#151C17] text-[#F7F5EF] overflow-hidden flex-col justify-between p-10 xl:p-14 min-h-screen">
        <img
          src="/Images/about-hero-fleet.jpg"
          alt="Modern tractor ready for field work"
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#151C17] via-[#151C17]/70 to-[#151C17]/50" />
        <div className="kb-grid-dark absolute inset-0 opacity-40 pointer-events-none" />

        {/* Wordmark */}
        <div className="relative z-10 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-md bg-[#1F5C3A] text-white flex items-center justify-center">
              <Tractor className="w-5 h-5" />
            </div>
            <span className="font-display font-extrabold text-2xl uppercase tracking-tight text-white">
              Kisan<span className="text-[#56B87F]">Bazaar</span>
            </span>
          </Link>
        </div>

        {/* Editorial Value Proposition */}
        <div className="relative z-10 max-w-lg my-auto">
          <p className="font-hindi text-sm text-[#56B87F] mb-3">
            आपका ट्रैक्टर और कृषि उपकरण खाता
          </p>
          <h2 className="font-display font-extrabold text-5xl xl:text-6xl uppercase tracking-[-0.025em] leading-[0.9] text-white mb-6">
            One Account For Your <span className="text-[#56B87F]">Whole Farm.</span>
          </h2>
          <ul className="space-y-3 text-sm text-[#D4E0D8]">
            {[
              'Save tractors and compare models side by side',
              'Manage listings, quotes, and saved spare parts',
              'Quick sign-in with Indian mobile OTP or email',
            ].map((point) => (
              <li key={point} className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#56B87F] shrink-0" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#9BB0A1]">
          KisanBazaar · Secure Buyer &amp; Seller Sign In
        </p>
      </aside>

      {/* Right Form Column */}
      <main className="lg:col-span-7 xl:col-span-6 flex flex-col justify-between px-4 sm:px-8 py-8 sm:py-12 min-h-screen">
        {/* Invisible reCAPTCHA anchor – placed inside <main> so it never breaks the 12-col grid */}
        <div ref={recaptchaContainerRef} id="recaptcha-container" />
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
        <div className="max-w-md w-full mx-auto my-8">
          {/* Unified Login / Register Route Switcher */}
          <div className="grid grid-cols-2 gap-1 p-1 bg-white border border-[var(--kb-line-strong)] rounded-md mb-4">
            <span className="h-10 rounded-[4px] bg-[#1F5C3A] text-white flex items-center justify-center text-xs font-bold uppercase tracking-[0.1em]">
              Sign In
            </span>
            <Link
              href="/register"
              className="h-10 rounded-[4px] flex items-center justify-center text-xs font-bold uppercase tracking-[0.1em] text-[var(--kb-ink-muted)] hover:text-[#1C1F1A] transition-colors"
            >
              Create Account
            </Link>
          </div>

          <div className="bg-white border border-[var(--kb-line-strong)] rounded-lg p-6 sm:p-8 shadow-sm">
            {/* Header */}
            <div className="flex items-center gap-3.5 mb-7 pb-6 border-b border-[var(--kb-line)]">
              <div className="w-11 h-11 rounded-md bg-[#1F5C3A] text-white flex items-center justify-center shrink-0">
                {step === 2 ? (
                  <ShieldCheck className="w-5 h-5" />
                ) : authMethod === 'phone' ? (
                  <Smartphone className="w-5 h-5" />
                ) : (
                  <Mail className="w-5 h-5" />
                )}
              </div>
              <div>
                <h1 className="font-display font-extrabold text-3xl uppercase leading-none text-[#1C1F1A]">
                  {step === 2 ? 'Verify OTP' : 'Welcome Back'}
                </h1>
                <p className="text-xs text-[var(--kb-ink-muted)] mt-1">
                  {step === 2
                    ? `6-digit code sent to +91 ${phone}`
                    : 'Sign in with your mobile number or email'}
                </p>
              </div>
            </div>

            {/* Method Toggle */}
            {step === 1 && (
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F7F5EF] border border-[var(--kb-line)] rounded-md mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMethod('phone');
                    setError('');
                  }}
                  className={cn(
                    'h-10 rounded-[4px] text-xs font-bold uppercase tracking-[0.08em] inline-flex items-center justify-center gap-1.5 transition-colors',
                    authMethod === 'phone'
                      ? 'bg-[#1F5C3A] text-white'
                      : 'text-[var(--kb-ink-muted)] hover:text-[#1C1F1A]'
                  )}
                >
                  <Smartphone className="w-3.5 h-3.5" /> Phone OTP
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMethod('email');
                    setError('');
                  }}
                  className={cn(
                    'h-10 rounded-[4px] text-xs font-bold uppercase tracking-[0.08em] inline-flex items-center justify-center gap-1.5 transition-colors',
                    authMethod === 'email'
                      ? 'bg-[#1F5C3A] text-white'
                      : 'text-[var(--kb-ink-muted)] hover:text-[#1C1F1A]'
                  )}
                >
                  <Mail className="w-3.5 h-3.5" /> Email
                </button>
              </div>
            )}

            <AnimatePresence mode="wait">
              {step === 1 ? (
                <motion.div
                  key={`step-1-${authMethod}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: KB_EASE }}
                  className="space-y-4"
                >
                  {authMethod === 'phone' ? (
                    <div>
                      <label htmlFor="login-phone" className={labelCls}>
                        Mobile Number
                      </label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono-tech text-sm font-bold text-[var(--kb-ink-muted)] select-none">
                          +91
                        </span>
                        <input
                          id="login-phone"
                          type="tel"
                          inputMode="numeric"
                          maxLength={10}
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value.replace(/\D/g, ''));
                            setError('');
                          }}
                          onKeyDown={(e) => e.key === 'Enter' && handleSendOtp()}
                          placeholder="98765 43210"
                          className={cn(inputCls, 'pl-14 font-mono-tech tracking-widest')}
                        />
                      </div>
                      <p className="text-[11px] text-[var(--kb-ink-subtle)] mt-1.5">
                        We&apos;ll send a 6-digit verification code via SMS.
                      </p>
                    </div>
                  ) : (
                    <>
                      <div>
                        <label htmlFor="login-email" className={labelCls}>
                          Email Address
                        </label>
                        <input
                          id="login-email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            setError('');
                          }}
                          onKeyDown={(e) => e.key === 'Enter' && handleEmailSignIn()}
                          placeholder="ram@example.com"
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label htmlFor="login-password" className="font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)]">
                            Password
                          </label>
                          <Link
                            href="/forgot-password"
                            className="text-[11px] font-semibold text-[#1F5C3A] hover:underline"
                          >
                            Forgot password?
                          </Link>
                        </div>
                        <div className="relative">
                          <input
                            id="login-password"
                            type={showPassword ? 'text' : 'password'}
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => {
                              setPassword(e.target.value);
                              setError('');
                            }}
                            onKeyDown={(e) => e.key === 'Enter' && handleEmailSignIn()}
                            placeholder="Enter your password"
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
                      </div>
                    </>
                  )}

                  {error && (
                    <div className="bg-red-50 border border-red-200 text-red-800 px-3.5 py-3 rounded-md text-xs font-medium flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={loading || (authMethod === 'phone' && !recaptchaReady)}
                    onClick={authMethod === 'phone' ? handleSendOtp : handleEmailSignIn}
                    className="w-full h-13 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white font-bold text-xs sm:text-sm uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-colors disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                  >
                    {loading ? (
                      'Please wait...'
                    ) : authMethod === 'phone' && !recaptchaReady ? (
                      'Preparing verification...'
                    ) : authMethod === 'phone' ? (
                      <>
                        Send OTP <ArrowRight className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        Sign In <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="pt-5 mt-5 border-t border-[var(--kb-line)] text-center space-y-3">
                    <p className="text-xs text-[var(--kb-ink-muted)]">
                      New to KisanBazaar?
                    </p>
                    <Link
                      href="/register"
                      className="w-full h-11 rounded-md border border-[#1F5C3A] text-[#1F5C3A] hover:bg-[#1F5C3A] hover:text-white text-xs font-bold uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-colors"
                    >
                      Create Free Account <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="step-2-otp"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: KB_EASE }}
                  className="space-y-5"
                >
                  <div>
                    <label className="block font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-3 text-center">
                      Enter 6-Digit OTP
                    </label>
                    <div className="grid grid-cols-6 gap-2">
                      {otp.map((digit, i) => (
                        <input
                          key={i}
                          ref={(el) => {
                            otpRefs.current[i] = el;
                          }}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          data-filled={digit ? 'true' : 'false'}
                          onChange={(e) => handleOtpChange(i, e.target.value)}
                          onPaste={handleOtpPaste}
                          onKeyDown={(e) => handleOtpKeyDown(i, e)}
                          className="h-14 text-center font-mono-tech text-xl font-bold bg-[#F7F5EF] border border-[var(--kb-line-strong)] focus:bg-white focus:border-[#1F5C3A] rounded-md outline-none transition-colors"
                        />
                      ))}
                    </div>
                  </div>

                  {error && (
                    <div className="bg-red-50 border border-red-200 text-red-800 px-3.5 py-3 rounded-md text-xs font-medium flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={loading || otp.join('').length !== 6}
                    onClick={handleVerifyOtp}
                    className="w-full h-13 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white font-bold text-xs sm:text-sm uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      'Verifying...'
                    ) : (
                      <>
                        Verify &amp; Sign In <ShieldCheck className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-between pt-2 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setStep(1);
                        setError('');
                        setOtp(['', '', '', '', '', '']);
                      }}
                      className="font-bold text-[var(--kb-ink-muted)] hover:text-[#1C1F1A]"
                    >
                      ← Change Number
                    </button>
                    <button
                      type="button"
                      disabled={resendTimer > 0}
                      onClick={handleResendOtp}
                      className="font-bold text-[#1F5C3A] hover:underline inline-flex items-center gap-1 disabled:text-[var(--kb-ink-subtle)] disabled:no-underline"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Footer Utility Row */}
        <div className="max-w-md w-full mx-auto flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--kb-ink-subtle)]">
          <Link href="/help" className="hover:text-[#1F5C3A] transition-colors">
            Need help signing in?
          </Link>
          <Link href="/admin/login" className="hover:text-[#1F5C3A] transition-colors">
            Store Admin →
          </Link>
        </div>
      </main>
    </div>
  );
}
