import { redirect } from 'next/navigation';
import AdminShell from '@/components/admin/AdminShell';
import AdminUsersClient from '@/components/admin/AdminUsersClient';
import { fsListCollection, getVerifiedAdminSession } from '@/lib/firebase/server';
import { DbUser } from '@/lib/firebase/types';

export default async function AdminUsersPage() {
  const session = await getVerifiedAdminSession();
  if (!session) redirect('/admin/login');

  let users: DbUser[] = [];
  try {
    users = await fsListCollection<DbUser>('users', session.token);
  } catch {
    users = [];
  }

  return (
    <AdminShell adminEmail={session.user.email}>
      <AdminUsersClient initialUsers={users} />
    </AdminShell>
  );
}
