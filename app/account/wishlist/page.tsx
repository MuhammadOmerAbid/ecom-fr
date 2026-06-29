import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export default async function WishlistPage() {
  const session = await auth();
  if (!session) redirect('/login?callbackUrl=/account/wishlist');

  return (
    <>
      <Nav />
      <main style={{ minHeight: '100vh', background: '#141410', paddingTop: 100 }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '48px 32px' }}>
          <h1 style={{ fontFamily: 'Comfortaa, cursive', fontSize: 36, fontWeight: 300, color: '#e5e2dc', marginBottom: 48 }}>
            Wishlist
          </h1>
          {/* Wishlist items fetched via useWishlist hook on client */}
          <div id="wishlist-mount" />
        </div>
      </main>
      <Footer />
    </>
  );
}
