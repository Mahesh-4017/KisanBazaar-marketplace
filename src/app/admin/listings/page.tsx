import { redirect } from 'next/navigation';
import { getVerifiedAdminSession } from '@/lib/firebase/server';

export default async function AdminListingsRedirect() {
  const session = await getVerifiedAdminSession();
  if (!session) redirect('/admin/login');
  redirect('/admin/products');
}
