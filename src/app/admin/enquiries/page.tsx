import { redirect } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import AdminEnquiriesClient from '@/components/admin/AdminEnquiriesClient';
import { fsListCollection, getVerifiedAdminSession } from '@/lib/firebase/server';
import { DbEnquiry } from '@/lib/firebase/types';

export default async function AdminEnquiriesPage() {
  const session = await getVerifiedAdminSession();
  if (!session) redirect('/admin/login');

  let enquiries: DbEnquiry[] = [];
  try {
    enquiries = await fsListCollection<DbEnquiry>('enquiries', session.token);
  } catch {
    enquiries = [];
  }

  return (
    <AdminShell adminEmail={session.user.email}>
      <AdminEnquiriesClient initialEnquiries={enquiries} />
    </AdminShell>
  );
}
