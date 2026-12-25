'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Tractor } from 'lucide-react';

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#faf7f2]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 bg-emerald-900 rounded-2xl flex items-center justify-center animate-pulse">
            <Tractor className="w-6 h-6 text-white" />
          </div>
          <p className="text-sm font-semibold text-slate-500">Loading…</p>
        </div>
      </div>
    );
  }

  if (!user) return null; // Already redirecting

  return <>{children}</>;
}
