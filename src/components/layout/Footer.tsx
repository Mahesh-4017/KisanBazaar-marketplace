'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Tractor,
  Mail,
  Phone,
  MapPin,
  Home,
  Search,
  PlusCircle,
  Heart,
  User,
  ArrowRight,
  Check,
} from 'lucide-react';
import { Reveal, HairlineRule } from '@/components/motion/MotionPrimitives';
import { useLanguage } from '@/context/LanguageContext';

const Footer = () => {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const mobileNav = [
    { label: t.footer.mobileHome, icon: Home, href: '/' },
    { label: t.footer.mobileBrowse, icon: Search, href: '/buy' },
    { label: t.footer.mobileSell, icon: PlusCircle, href: '/sell', primary: true },
    { label: t.footer.mobileSaved, icon: Heart, href: '/dashboard/saved' },
    { label: t.footer.mobileAccount, icon: User, href: '/dashboard' },
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      <footer className="hidden sm:block bg-[var(--kb-obsidian)] text-[#F6F5F1] relative overflow-hidden">
        <div className="kb-grid-dark absolute inset-0 pointer-events-none opacity-60" />

        <div className="relative max-w-[1440px] mx-auto px-6 lg:px-8 pt-16 pb-10">
          {/* Top Newsletter / Dispatch Strip */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 items-end">
            <Reveal className="lg:col-span-6">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#56B87F] mb-3">
                {t.footer.dispatchEyebrow}
              </p>
              <h3 className="font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-[-0.015em] leading-[0.98] text-white">
                {t.footer.dispatchTitle}
              </h3>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 lg:flex lg:justify-end">
              {subscribed ? (
                <div className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-md border border-[#1F7A52] bg-[#16221C] text-[#6EE7B7] text-sm font-semibold">
                  <Check className="w-4 h-4" />
                  <span>{t.footer.subscribedMsg}</span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-2 w-full lg:max-w-md"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.footer.dispatchPlaceholder}
                    className="flex-1 bg-[var(--kb-obsidian-soft)] border border-[var(--kb-obsidian-line)] focus:border-[#56B87F] rounded-md px-4 py-3 text-sm text-white placeholder:text-[#7F948A] outline-none transition-colors"
                  />
                  <button
                    type="submit"
                    className="px-5 py-3 rounded-md bg-[#1F5C3A] hover:bg-[#16442A] text-white text-xs font-bold uppercase tracking-[0.12em] flex items-center justify-center gap-2 transition-colors shrink-0"
                  >
                    <span>{t.footer.subscribe}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </Reveal>
          </div>

          <HairlineRule color="bg-[var(--kb-obsidian-line)]" className="mb-12" />

          {/* Main Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14">
            <div className="lg:col-span-4 space-y-5">
              <Link href="/" className="inline-flex items-center gap-2.5 group">
                <div className="w-9 h-9 rounded-md bg-[#16221C] border border-[var(--kb-obsidian-line)] group-hover:border-[#56B87F] flex items-center justify-center transition-colors">
                  <Tractor className="w-5 h-5 text-[#56B87F]" strokeWidth={1.8} />
                </div>
                <span className="font-display font-extrabold text-2xl tracking-[-0.02em] uppercase">
                  Kisan<span className="text-[var(--kb-amber)]">Bazaar</span>
                </span>
              </Link>
              <p className="text-[#9AB0A5] text-sm leading-relaxed max-w-sm">
                {t.footer.description}
              </p>
              <p className="text-sm text-[#6E8579]">{t.footer.motto}</p>
            </div>

            <div className="lg:col-span-2">
              <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#7D9388] mb-5">
                {t.footer.marketplace}
              </h4>
              <ul className="space-y-2.5 text-sm text-[#C8D4CE]">
                {[
                  ['Buy Tractors', '/buy'],
                  ['Sell Equipment', '/sell'],
                  ['Browse All', '/browse'],
                  ['Categories', '/categories'],
                  ['Compare Models', '/compare'],
                ].map(([label, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="kb-underline hover:text-white transition-colors inline-block"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#7D9388] mb-5">
                {t.footer.servicesSupport}
              </h4>
              <ul className="space-y-2.5 text-sm text-[#C8D4CE]">
                {[
                  ['Equipment Rental', '/rental'],
                  ['List for Rent', '/rental/list'],
                  ['Repair & Maintenance', '/repair'],
                  ['Book Field Service', '/repair/book'],
                  ['Help Center & FAQ', '/help'],
                  ['About KisanBazaar', '/about'],
                ].map(([label, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="kb-underline hover:text-white transition-colors inline-block"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#7D9388] mb-5">
                {t.footer.contactDesk}
              </h4>
              <ul className="space-y-3.5 text-sm text-[#C8D4CE]">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#56B87F] shrink-0 mt-0.5" />
                  <span>Sector 45, Agri-Tech Park, Gurugram, Haryana 122003</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#56B87F] shrink-0" />
                  <span className="font-mono-tech text-xs">+91 1800-KISAN-HELP</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#56B87F] shrink-0" />
                  <span>support@kisanbazaar.in</span>
                </li>
              </ul>
            </div>
          </div>

          <HairlineRule color="bg-[var(--kb-obsidian-line)]" className="mb-6" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono-tech text-[#6F867B]">
            <p>© {new Date().getFullYear()} {t.footer.rights}</p>
            <div className="flex items-center gap-6">
              <Link href="/help" className="hover:text-white transition-colors">
                Buyer Protection
              </Link>
              <Link href="/about" className="hover:text-white transition-colors">
                Verification Standard
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav className="sm:hidden fixed bottom-0 inset-x-0 z-50 bg-[#F6F5F1]/95 backdrop-blur-md border-t border-[var(--kb-line-strong)]">
        <div className="flex items-end justify-around px-1 pt-1.5 pb-[env(safe-area-inset-bottom,8px)]">
          {mobileNav.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

            if (item.primary) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex flex-col items-center -mt-4"
                >
                  <span className="w-12 h-12 rounded-lg bg-[var(--kb-amber)] flex items-center justify-center shadow-lg shadow-[#1F5C3A]/25 active:scale-95 transition-transform">
                    <Icon className="w-6 h-6 text-white" strokeWidth={2.2} />
                  </span>
                  <span className="text-[10px] font-bold text-[#1C1F1A] mt-1">
                    {item.label}
                  </span>
                </Link>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col items-center gap-0.5 px-2.5 py-1 active:scale-95 transition-transform"
              >
                <Icon
                  className={`w-5 h-5 ${
                    active ? 'text-[var(--kb-forest)]' : 'text-[var(--kb-ink-subtle)]'
                  }`}
                  strokeWidth={active ? 2.4 : 1.7}
                />
                <span
                  className={`text-[10px] font-semibold leading-none ${
                    active ? 'text-[#1F5C3A]' : 'text-[var(--kb-ink-subtle)]'
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="sm:hidden h-16" />
    </>
  );
};

export default Footer;
