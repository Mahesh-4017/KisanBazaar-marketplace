'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  User as UserIcon,
  Bell,
  Lock,
  MapPin,
  Save,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import {
  onAuthStateChanged,
  updateProfile,
  updatePassword,
  EmailAuthProvider,
  reauthenticateWithCredential,
  type User,
} from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { cn } from '@/lib/utils';

const SECTIONS = [
  { icon: UserIcon, label: 'Profile' },
  { icon: MapPin, label: 'Location' },
  { icon: Bell, label: 'Notifications' },
  { icon: Lock, label: 'Password' },
] as const;

type Section = (typeof SECTIONS)[number]['label'];

const STATES = [
  'Punjab',
  'Haryana',
  'Uttar Pradesh',
  'Maharashtra',
  'Rajasthan',
  'Madhya Pradesh',
  'Gujarat',
  'Andhra Pradesh',
  'Tamil Nadu',
  'Karnataka',
  'Bihar',
  'West Bengal',
];

export default function SettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  const [activeSection, setActiveSection] = useState<Section>('Profile');
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [bio, setBio] = useState('');
  const [state, setState] = useState('');

  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (!u) {
        router.replace('/login');
      } else {
        setUser(u);
        setName(u.displayName ?? '');
        getDoc(doc(db, 'users', u.uid))
          .then((snap) => {
            if (snap.exists()) {
              const d = snap.data();
              setBio(d.bio ?? '');
              setState(d.state ?? '');
              setPhone(d.phone ?? '');
            }
          })
          .catch(() => { });
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, [router]);

  const notify = (msg: string, isError = false) => {
    if (isError) {
      setError(msg);
      setSuccess('');
    } else {
      setSuccess(msg);
      setError('');
    }
    setTimeout(() => {
      setError('');
      setSuccess('');
    }, 3500);
  };

  const handleSaveProfile = async () => {
    if (!user) return;
    setSaving(true);
    try {
      await updateProfile(user, { displayName: name.trim() });
      await setDoc(
        doc(db, 'users', user.uid),
        { displayName: name.trim(), phone: phone.trim(), bio: bio.trim(), state },
        { merge: true }
      );
      notify('Settings saved successfully.');
    } catch {
      notify('Failed to save profile. Check Firestore rules.', true);
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async () => {
    if (!user || !user.email) {
      notify('Password change is only available for email accounts.', true);
      return;
    }
    if (newPw !== confirmPw) {
      notify('New passwords do not match.', true);
      return;
    }
    if (newPw.length < 6) {
      notify('Password must be at least 6 characters.', true);
      return;
    }
    setSaving(true);
    try {
      const cred = EmailAuthProvider.credential(user.email, currentPw);
      await reauthenticateWithCredential(user, cred);
      await updatePassword(user, newPw);
      setCurrentPw('');
      setNewPw('');
      setConfirmPw('');
      notify('Password updated successfully.');
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code ?? '';
      notify(
        code === 'auth/wrong-password' || code === 'auth/invalid-credential'
          ? 'Current password is incorrect.'
          : 'Could not update password.',
        true
      );
    } finally {
      setSaving(false);
    }
  };

  if (!authReady || !user) {
    return (
      <div className="py-20 text-center font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)]">
        Loading settings...
      </div>
    );
  }

  const initial = (user.displayName ?? user.email ?? 'U')[0].toUpperCase();
  const labelCls = 'block font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--kb-ink-subtle)] mb-1.5';
  const inputCls = 'w-full h-12 px-4 rounded-md border border-[var(--kb-line-strong)] bg-[#F7F5EF] focus:bg-white focus:border-[#1F5C3A] text-sm font-semibold text-[#1C1F1A] outline-none transition-colors';

  return (
    <div className="space-y-5 max-w-4xl">

      {success && (
        <div className="flex items-center gap-2 bg-[#ECE8DC] border border-[#1F5C3A] text-[#1F5C3A] px-4 py-3 rounded-md text-xs font-bold">
          <CheckCircle2 className="w-4 h-4 shrink-0" /> {success}
        </div>
      )}
      {error && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-xs font-bold">
          <AlertCircle className="w-4 h-4 shrink-0" /> {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Section Tabs */}
        <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-1.5">
          {SECTIONS.map(({ icon: Icon, label }) => (
            <button
              key={label}
              type="button"
              onClick={() => setActiveSection(label)}
              className={cn(
                'h-12 px-4 rounded-md border text-xs font-bold uppercase tracking-wider flex items-center gap-2.5 transition-colors text-left',
                activeSection === label
                  ? 'bg-[#1F5C3A] border-[#1F5C3A] text-white'
                  : 'bg-white border-[var(--kb-line-strong)] text-[#1C1F1A] hover:border-[#1F5C3A]'
              )}
            >
              <Icon className="w-4 h-4 shrink-0" /> {label}
            </button>
          ))}
        </div>

        {/* Form Panel */}
        <div className="md:col-span-8 bg-white border border-[var(--kb-line-strong)] rounded-lg p-6 sm:p-8">
          {activeSection === 'Profile' && (
            <div className="space-y-5">
              <div className="flex items-center gap-4 pb-5 border-b border-[var(--kb-line)]">
                <div className="w-16 h-16 rounded-md bg-[#1F5C3A] text-white font-display font-bold text-2xl flex items-center justify-center shrink-0">
                  {initial}
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-base text-[#1C1F1A] truncate">
                    {user.displayName || 'Member'}
                  </p>
                  <p className="text-xs text-[var(--kb-ink-muted)] truncate">
                    {user.email || user.phoneNumber}
                  </p>
                </div>
              </div>

              <div>
                <label className={labelCls}>Full Name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ram Singh"
                  className={inputCls}
                />
              </div>

              <div>
                <label className={labelCls}>
                  Real Phone Number (Optional for browsing — required to sell or purchase)
                </label>
                <input
                  type="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className={`${inputCls} font-mono-tech`}
                />
                <p className="text-[11px] text-[var(--kb-ink-subtle)] mt-1">
                  Never shown publicly on listing cards — buyers chat with you privately inside KisanBazaar.
                </p>
              </div>

              <div>
                <label className={labelCls}>About / Farm Note</label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell buyers about your farm or dealership..."
                  className="w-full p-4 rounded-md border border-[var(--kb-line-strong)] bg-[#F7F5EF] focus:bg-white focus:border-[#1F5C3A] text-sm outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={handleSaveProfile}
                  disabled={saving}
                  className="h-12 px-6 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 disabled:opacity-60"
                >
                  <Save className="w-4 h-4" />
                  {saving ? 'Saving...' : 'Save Profile'}
                </button>
              </div>
            </div>
          )}

          {activeSection === 'Location' && (
            <div className="space-y-5">
              <h2 className="font-display font-bold text-2xl uppercase text-[#1C1F1A]">
                Default Location
              </h2>
              <div>
                <label className={labelCls}>State</label>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className={inputCls}
                >
                  <option value="">Select state...</option>
                  {STATES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={handleSaveProfile}
                  disabled={saving}
                  className="h-12 px-6 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 disabled:opacity-60"
                >
                  <Save className="w-4 h-4" />
                  {saving ? 'Saving...' : 'Save Location'}
                </button>
              </div>
            </div>
          )}

          {activeSection === 'Notifications' && (
            <div className="space-y-4">
              <h2 className="font-display font-bold text-2xl uppercase text-[#1C1F1A]">
                Alert Preferences
              </h2>
              {[
                'New buyer messages',
                'Quote & test-drive updates',
                'Price drop alerts',
                'KisanBazaar service reminders',
              ].map((label) => (
                <label
                  key={label}
                  className="flex items-center justify-between gap-4 py-3 border-b border-[var(--kb-line)] last:border-0 cursor-pointer"
                >
                  <span className="text-sm font-medium text-[#1C1F1A]">{label}</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-5 h-5 accent-[#1F5C3A]"
                  />
                </label>
              ))}
            </div>
          )}

          {activeSection === 'Password' && (
            <div className="space-y-4">
              <h2 className="font-display font-bold text-2xl uppercase text-[#1C1F1A]">
                Change Password
              </h2>
              <div>
                <label className={labelCls}>Current Password</label>
                <input
                  type="password"
                  value={currentPw}
                  onChange={(e) => setCurrentPw(e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>New Password</label>
                <input
                  type="password"
                  value={newPw}
                  onChange={(e) => setNewPw(e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Confirm New Password</label>
                <input
                  type="password"
                  value={confirmPw}
                  onChange={(e) => setConfirmPw(e.target.value)}
                  className={inputCls}
                />
              </div>
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={handleChangePassword}
                  disabled={saving}
                  className="h-12 px-6 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 disabled:opacity-60"
                >
                  <Lock className="w-4 h-4" />
                  {saving ? 'Updating...' : 'Update Password'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
