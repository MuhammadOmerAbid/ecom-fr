import { devAuth } from '@/lib/demo-auth';
import { redirect } from 'next/navigation';
import AdminSidebar from '@/components/admin/AdminSidebar';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await devAuth();
  const role = (session?.user as { role?: string } | undefined)?.role ?? '';

  if (!session || !['ADMIN', 'STAFF'].includes(role)) {
    redirect('/');
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0f0f0c', fontFamily: 'var(--font-sans)' }}>
      <AdminSidebar userName={session.user?.name} userRole={role} />
      <main style={{ flex: 1, minWidth: 0 }}>{children}</main>
    </div>
  );
}
