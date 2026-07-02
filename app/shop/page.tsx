import type { Metadata } from 'next';
import type { Product } from '@/types';
import { DEMO_PRODUCTS } from '@/lib/demo-products';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ShopClient from '@/components/storefront/ShopClient';

export const metadata: Metadata = {
  title: 'Shop — LuminaDecor',
  description: 'Browse our full collection of handcrafted home décor.',
};

interface ShopPageProps {
  searchParams: { sort?: string; minPrice?: string; maxPrice?: string; inStock?: string; color?: string; material?: string; page?: string };
}

async function getProducts(searchParams: ShopPageProps['searchParams']): Promise<{ products: Product[]; total: number }> {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!apiUrl) throw new Error('no api');
    const params = new URLSearchParams(Object.entries(searchParams).filter(([, v]) => v).map(([k, v]) => [k, v as string]));
    const res = await fetch(`${apiUrl}/products?${params}`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(3000) });
    if (!res.ok) throw new Error('api error');
    const json = await res.json();
    const data = json.data ?? [];
    if (data.length > 0) return { products: data, total: json.total ?? data.length };
  } catch {}
  return { products: DEMO_PRODUCTS, total: DEMO_PRODUCTS.length };
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const { products, total } = await getProducts(searchParams);

  return (
    <>
      <Nav />
      <main className="min-h-screen bg-surface pt-24 pb-20">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
          {/* Page header */}
          <div className="mb-8 pt-6">
            <p className="text-[10px] tracking-[0.4em] uppercase text-primary mb-2">All Products</p>
            <h1 className="font-display text-4xl font-light text-on-surface">The Collection</h1>
          </div>

          <ShopClient products={products} total={total} searchParams={searchParams} />
        </div>
      </main>
      <Footer />
    </>
  );
}
