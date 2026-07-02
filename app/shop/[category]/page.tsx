import type { Metadata } from 'next';
import type { Product } from '@/types';
import { DEMO_PRODUCTS } from '@/lib/demo-products';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ShopClient from '@/components/storefront/ShopClient';

interface CategoryPageProps {
  params: { category: string };
  searchParams: { sort?: string; minPrice?: string; maxPrice?: string; inStock?: string; color?: string; material?: string; page?: string };
}

async function getProducts(category: string, searchParams: CategoryPageProps['searchParams']): Promise<{ products: Product[]; total: number }> {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!apiUrl) throw new Error('no api');
    const params = new URLSearchParams({ category, ...Object.fromEntries(Object.entries(searchParams).filter(([, v]) => v)) as Record<string, string> });
    const res = await fetch(`${apiUrl}/products?${params}`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(3000) });
    if (!res.ok) throw new Error();
    const json = await res.json();
    const data = json.data ?? [];
    if (data.length > 0) return { products: data, total: json.total ?? data.length };
  } catch {}
  const filtered = DEMO_PRODUCTS.filter((p) => p.category?.slug === category);
  return { products: filtered.length ? filtered : DEMO_PRODUCTS, total: filtered.length || DEMO_PRODUCTS.length };
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const title = params.category.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
  return { title: `${title} — LuminaDecor` };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { products, total } = await getProducts(params.category, searchParams);
  const categoryTitle = params.category.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());

  return (
    <>
      <Nav />
      <main className="min-h-screen bg-surface pt-24 pb-20">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
          <div className="mb-8 pt-6">
            <p className="text-[10px] tracking-[0.4em] uppercase text-primary mb-2">{total} products</p>
            <h1 className="font-display text-4xl font-light text-on-surface">{categoryTitle}</h1>
          </div>
          <ShopClient products={products} total={total} searchParams={searchParams} />
        </div>
      </main>
      <Footer />
    </>
  );
}
