import { redirect } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import AdminProductsClient from '@/components/admin/AdminProductsClient';
import { fsListCollection, getVerifiedAdminSession } from '@/lib/firebase/server';
import { DbProduct } from '@/lib/firebase/types';

export default async function AdminProductsPage() {
  const session = await getVerifiedAdminSession();
  if (!session) redirect('/admin/login');

  let products: DbProduct[] = [];
  try {
    products = await fsListCollection<DbProduct>('products', session.token);
  } catch {
    products = [];
  }

  return (
    <AdminShell adminEmail={session.user.email}>
      <AdminProductsClient initialProducts={products} />
    </AdminShell>
  );
}
