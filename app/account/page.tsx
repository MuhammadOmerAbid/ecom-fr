import { devAuth } from '@/lib/demo-auth';
import { redirect } from 'next/navigation';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default async function AccountPage() {
  const session = await devAuth();
  if (!session) redirect('/login?callbackUrl=/account');

  const { user } = session;

  return (
    <>
      <Nav />
      <main style={{ minHeight: '100vh', background: '#141410', paddingTop: 100 }}>
        <div style={{ maxWidth: 800, margin: '0 auto', padding: '48px 32px' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 300, color: '#e5e2dc', marginBottom: 48 }}>
            My Account
          </h1>

          <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 48, alignItems: 'start' }}>
            {/* Sidebar nav */}
            <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {[
                { href: '/account', label: 'Overview' },
                { href: '/account/orders', label: 'Orders' },
                { href: '/account/wishlist', label: 'Wishlist' },
                { href: '/account/addresses', label: 'Addresses' },
              ].map(({ href, label }) => (
                <Link key={href} href={href} style={{ padding: '10px 14px', fontSize: 13, color: '#c1c8c2', textDecoration: 'none', borderRadius: 4, background: href === '/account' ? '#1c1c18' : 'transparent' }}>
                  {label}
                </Link>
              ))}
            </nav>

            {/* Profile card */}
            <div style={{ background: '#1c1c18', border: '1px solid #2a2a26', padding: '32px', borderRadius: 4 }}>
              <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#abcfb8', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
                <span style={{ fontSize: 28, fontWeight: 700, color: '#141410' }}>
                  {user?.name?.[0]?.toUpperCase() ?? '?'}
                </span>
              </div>
              <h2 style={{ fontSize: 20, fontWeight: 600, color: '#e5e2dc', margin: '0 0 4px' }}>{user?.name}</h2>
              <p style={{ fontSize: 13, color: '#8b928c', margin: '0 0 24px' }}>{user?.email}</p>
              <div style={{ display: 'inline-block', padding: '4px 12px', background: '#2a2a26', borderRadius: 12, fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#abcfb8' }}>
                {(user as { role?: string })?.role ?? 'Customer'}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
