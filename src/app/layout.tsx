import type { Metadata } from 'next';
import {
  Barlow_Condensed,
  Inter,
  JetBrains_Mono,
  Noto_Sans_Devanagari,
  Noto_Sans_Gurmukhi,
} from 'next/font/google';
import './globals.css';
import AppShell from '@/components/layout/AppShell';
import Providers from '@/components/Providers';
import { Toaster } from '@/components/ui/toaster';

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hindi',
  display: 'swap',
});

const notoGurmukhi = Noto_Sans_Gurmukhi({
  subsets: ['gurmukhi'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-punjabi',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'KisanBazaar — Tractors, Spare Parts & Farm Accessories',
  description:
    'Shop sample tractors, genuine-spec spare parts, and farm accessories across India in English, Hindi, Punjabi, and Marathi.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${barlowCondensed.variable} ${inter.variable} ${jetbrainsMono.variable} ${notoDevanagari.variable} ${notoGurmukhi.variable}`}
    >
      <body className="font-sans antialiased bg-[var(--kb-paper)] text-[var(--kb-ink)] selection:bg-[#1F5C3A] selection:text-[#F7F5EF]">
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
        <Toaster />
      </body>
    </html>
  );
}
