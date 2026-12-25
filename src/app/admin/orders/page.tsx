import { redirect } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import AdminOrdersClient from '@/components/admin/AdminOrdersClient';
import { fsListCollection, getVerifiedAdminSession } from '@/lib/firebase/server';
import { DbOrder } from '@/lib/firebase/types';

export default async function AdminOrdersPage() {
  const session = await getVerifiedAdminSession();
  if (!session) redirect('/admin/login');

  let orders: DbOrder[] = [];
  try {
    orders = await fsListCollection<DbOrder>('orders', session.token);
  } catch {
    orders = [];
  }

  return (
    <AdminShell adminEmail={session.user.email}>
      <AdminOrdersClient initialOrders={orders} />
    </AdminShell>
  );
}
