import Link from 'next/link';
import { redirect } from 'next/navigation';
import {
  Package,
  MessageSquare,
  ShoppingBag,
  Plus,
  AlertTriangle,
  Users,
  UserPlus,
  UserX,
  Star,
  TrendingUp,
} from 'lucide-react';
import AdminShell from '@/components/admin/AdminShell';
import { fsListCollection, getVerifiedAdminSession } from '@/lib/firebase/server';
import { DbProduct, DbEnquiry, DbOrder, DbUser, DbRating } from '@/lib/firebase/types';
import { formatPrice } from '@/lib/utils';

export default async function AdminOverviewPage() {
  const session = await getVerifiedAdminSession();
  if (!session) redirect('/admin/login');

  let products: DbProduct[] = [];
  let enquiries: DbEnquiry[] = [];
  let orders: DbOrder[] = [];
  let users: DbUser[] = [];
  let ratings: DbRating[] = [];
  let listings: Array<{ id: string; title?: string; created_at?: string; status?: string }> = [];
  let dbError = '';

  try {
    const results = await Promise.allSettled([
      fsListCollection<DbProduct>('products', session.token),
      fsListCollection<DbEnquiry>('enquiries', session.token),
      fsListCollection<DbOrder>('orders', session.token),
      fsListCollection<DbUser>('users', session.token),
      fsListCollection<DbRating>('ratings', session.token),
      fsListCollection<{ id: string; title?: string; created_at?: string; status?: string }>('listings', session.token),
    ]);
    if (results[0].status === 'fulfilled') products = results[0].value;
    else dbError = results[0].reason?.message ?? 'Could not read Firestore.';
    if (results[1].status === 'fulfilled') enquiries = results[1].value;
    if (results[2].status === 'fulfilled') orders = results[2].value;
    if (results[3].status === 'fulfilled') users = results[3].value;
    if (results[4].status === 'fulfilled') ratings = results[4].value;
    if (results[5].status === 'fulfilled') listings = results[5].value;
  } catch (err) {
    dbError = err instanceof Error ? err.message : 'Firestore connection failed.';
  }

  const now = Date.now();
  const sevenDaysMs = 7 * 24 * 60 * 60 * 1000;

  const newUsers7d = users.filter((u) => {
    const t = Date.parse(u.created_at ?? '');
    return Number.isFinite(t) && now - t <= sevenDaysMs;
  }).length;

  const inactiveUsers7d = users.filter((u) => {
    const t = Date.parse(u.lastActiveAt ?? u.created_at ?? '');
    return Number.isFinite(t) && now - t > sevenDaysMs;
  }).length;

  const totalOrderValue = orders.reduce((sum, o) => sum + (Number(o.total) || 0), 0);
  const newEnquiries = enquiries.filter((e) => e.status === 'new').length;
  const avgRating =
    ratings.length > 0
      ? (ratings.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) / ratings.length).toFixed(1)
      : '—';

  // Top Purchased Items aggregated from real orders
  const itemCounts: Record<string, { name: string; qty: number; revenue: number }> = {};
  for (const order of orders) {
    for (const item of order.items ?? []) {
      const key = item.name || item.productId;
      if (!itemCounts[key]) itemCounts[key] = { name: item.name, qty: 0, revenue: 0 };
      itemCounts[key].qty += Number(item.quantity) || 0;
      itemCounts[key].revenue += (Number(item.price) || 0) * (Number(item.quantity) || 0);
    }
  }
  const topPurchased = Object.values(itemCounts)
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 5);

  // Top Rated Items aggregated from real ratings
  const ratingMap: Record<string, { name: string; sum: number; count: number }> = {};
  for (const r of ratings) {
    const key = r.productId;
    if (!ratingMap[key]) {
      ratingMap[key] = { name: r.productName || r.productId, sum: 0, count: 0 };
    }
    ratingMap[key].sum += Number(r.rating) || 0;
    ratingMap[key].count += 1;
  }
  const topRated = Object.values(ratingMap)
    .map((x) => ({ name: x.name, avg: (x.sum / x.count).toFixed(1), count: x.count }))
    .sort((a, b) => Number(b.avg) - Number(a.avg))
    .slice(0, 5);

  return (
    <AdminShell adminEmail={session.user.email}>
      <div className="max-w-6xl space-y-8">
        <div>
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#1F5C3A] mb-1">
            Live Analytics · tractor-f0ee9
          </p>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl uppercase tracking-tight text-[#1C1F1A]">
            Store Overview
          </h1>
          <p className="text-sm text-[#4B5247] mt-1">
            Real counts from Firestore for accounts, inactive users, sales, purchases, and ratings.
          </p>
        </div>

        {dbError && (
          <div className="p-4 rounded-md bg-[#ECE8DC] border border-[#C8C1B1] text-[#1C1F1A] text-sm flex items-start gap-2.5">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>
              <strong>Firestore notice:</strong> {dbError}. Publish the latest{' '}
              <code className="font-mono">firebase/firestore.rules</code> in Firebase Console.
            </span>
          </div>
        )}

        {/* User & Account Activity Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Link href="/admin/users" className="bg-white border border-[#C8C1B1] hover:border-[#1F5C3A] rounded-lg p-5 transition-colors">
            <Users className="w-5 h-5 text-[#1F5C3A] mb-3" />
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6A7066]">
              Total Users
            </p>
            <p className="font-display font-extrabold text-4xl text-[#1C1F1A] mt-1 leading-none">
              {users.length}
            </p>
            <p className="text-xs text-[#4B5247] mt-1.5">Registered accounts</p>
          </Link>

          <Link href="/admin/users" className="bg-white border border-[#C8C1B1] hover:border-[#1F5C3A] rounded-lg p-5 transition-colors">
            <UserPlus className="w-5 h-5 text-[#1F5C3A] mb-3" />
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6A7066]">
              New (Last 7 Days)
            </p>
            <p className="font-display font-extrabold text-4xl text-[#1C1F1A] mt-1 leading-none">
              {newUsers7d}
            </p>
            <p className="text-xs text-[#4B5247] mt-1.5">Recent signups</p>
          </Link>

          <Link href="/admin/users" className="bg-white border border-[#C8C1B1] hover:border-[#1F5C3A] rounded-lg p-5 transition-colors">
            <UserX className="w-5 h-5 text-[#1F5C3A] mb-3" />
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6A7066]">
              Not Returned (7d+)
            </p>
            <p className="font-display font-extrabold text-4xl text-[#1C1F1A] mt-1 leading-none">
              {inactiveUsers7d}
            </p>
            <p className="text-xs text-[#4B5247] mt-1.5">Inactive accounts</p>
          </Link>

          <div className="bg-white border border-[#C8C1B1] rounded-lg p-5">
            <Star className="w-5 h-5 text-[#1F5C3A] mb-3" />
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6A7066]">
              Avg Item Rating
            </p>
            <p className="font-display font-extrabold text-4xl text-[#1C1F1A] mt-1 leading-none">
              {avgRating}
            </p>
            <p className="text-xs text-[#4B5247] mt-1.5">{ratings.length} submitted ratings</p>
          </div>
        </div>

        {/* Selling & Purchasing Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Link href="/admin/products" className="bg-white border border-[#C8C1B1] hover:border-[#1F5C3A] rounded-lg p-5 transition-colors">
            <Package className="w-5 h-5 text-[#1F5C3A] mb-3" />
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6A7066]">
              Store Catalog
            </p>
            <p className="font-display font-extrabold text-4xl text-[#1C1F1A] mt-1 leading-none">
              {products.length}
            </p>
            <p className="text-xs text-[#4B5247] mt-1.5">
              {products.filter((p) => p.published).length} published
            </p>
          </Link>

          <div className="bg-white border border-[#C8C1B1] rounded-lg p-5">
            <TrendingUp className="w-5 h-5 text-[#1F5C3A] mb-3" />
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6A7066]">
              User Ads (Selling)
            </p>
            <p className="font-display font-extrabold text-4xl text-[#1C1F1A] mt-1 leading-none">
              {listings.length}
            </p>
            <p className="text-xs text-[#4B5247] mt-1.5">
              {listings.filter((l) => l.status === 'sold').length} marked sold
            </p>
          </div>

          <Link href="/admin/orders" className="bg-white border border-[#C8C1B1] hover:border-[#1F5C3A] rounded-lg p-5 transition-colors">
            <ShoppingBag className="w-5 h-5 text-[#1F5C3A] mb-3" />
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6A7066]">
              Orders (Purchasing)
            </p>
            <p className="font-display font-extrabold text-4xl text-[#1C1F1A] mt-1 leading-none">
              {orders.length}
            </p>
            <p className="text-xs text-[#4B5247] mt-1.5">{formatPrice(totalOrderValue)} total</p>
          </Link>

          <Link href="/admin/enquiries" className="bg-white border border-[#C8C1B1] hover:border-[#1F5C3A] rounded-lg p-5 transition-colors">
            <MessageSquare className="w-5 h-5 text-[#1F5C3A] mb-3" />
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#6A7066]">
              Enquiries &amp; Repairs
            </p>
            <p className="font-display font-extrabold text-4xl text-[#1C1F1A] mt-1 leading-none">
              {enquiries.length}
            </p>
            <p className="text-xs text-[#4B5247] mt-1.5">{newEnquiries} new</p>
          </Link>
        </div>

        {/* Top Purchased & Top Rated Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-[#C8C1B1] rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-[#DFDACE] flex items-center justify-between">
              <h2 className="font-display font-bold text-2xl uppercase text-[#1C1F1A]">
                Top Purchased Items
              </h2>
              <Link href="/admin/orders" className="text-xs font-bold text-[#1F5C3A] hover:underline">
                View Orders →
              </Link>
            </div>
            {topPurchased.length === 0 ? (
              <p className="p-8 text-sm text-[#6A7066] text-center">No orders placed yet.</p>
            ) : (
              <div className="divide-y divide-[#DFDACE]">
                {topPurchased.map((item) => (
                  <div key={item.name} className="px-6 py-4 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-[#1C1F1A] truncate">{item.name}</p>
                      <p className="font-mono-tech text-[11px] text-[#6A7066]">{item.qty} units ordered</p>
                    </div>
                    <span className="font-mono-tech text-sm font-bold text-[#1F5C3A] shrink-0">
                      {formatPrice(item.revenue)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white border border-[#C8C1B1] rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-[#DFDACE]">
              <h2 className="font-display font-bold text-2xl uppercase text-[#1C1F1A]">
                Top Rated Items
              </h2>
            </div>
            {topRated.length === 0 ? (
              <p className="p-8 text-sm text-[#6A7066] text-center">
                No user ratings submitted yet. Buyers can rate items on listing pages.
              </p>
            ) : (
              <div className="divide-y divide-[#DFDACE]">
                {topRated.map((item) => (
                  <div key={item.name} className="px-6 py-4 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-[#1C1F1A] truncate">{item.name}</p>
                      <p className="font-mono-tech text-[11px] text-[#6A7066]">
                        {item.count} review{item.count === 1 ? '' : 's'}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono-tech text-sm font-bold text-[#1F5C3A] shrink-0">
                      <Star className="w-4 h-4 fill-[#1F5C3A]" /> {item.avg}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            href="/admin/products"
            className="h-14 px-6 rounded-lg bg-[#1F5C3A] hover:bg-[#16442A] text-white font-bold text-xs uppercase tracking-[0.1em] flex items-center justify-center gap-2 transition-colors"
          >
            <Plus className="w-4 h-4" /> Manage Products
          </Link>
          <Link
            href="/admin/users"
            className="h-14 px-6 rounded-lg bg-white border border-[#C8C1B1] hover:border-[#1F5C3A] text-[#1C1F1A] font-bold text-xs uppercase tracking-[0.1em] flex items-center justify-center gap-2 transition-colors"
          >
            <Users className="w-4 h-4" /> Inspect Users
          </Link>
          <Link
            href="/admin/enquiries"
            className="h-14 px-6 rounded-lg bg-white border border-[#C8C1B1] hover:border-[#1F5C3A] text-[#1C1F1A] font-bold text-xs uppercase tracking-[0.1em] flex items-center justify-center gap-2 transition-colors"
          >
            <MessageSquare className="w-4 h-4" /> View Enquiries
          </Link>
        </div>
      </div>
    </AdminShell>
  );
}
