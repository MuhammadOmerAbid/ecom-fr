import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { Product } from '@/types';
import ProductGallery from '@/components/storefront/ProductGallery';
import VariantSelector from '@/components/storefront/VariantSelector';
import ProductGrid from '@/components/storefront/ProductGrid';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { formatPrice, getStockStatus } from '@/lib/utils';
import { DEMO_PRODUCTS } from '@/lib/demo-products';

interface ProductPageProps { params: { slug: string } }

async function getProduct(slug: string): Promise<Product | null> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${slug}`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(3000),
    });
    if (res.ok) {
      const data = (await res.json()).data;
      if (data) return data;
    }
  } catch {}
  return DEMO_PRODUCTS.find((p) => p.slug === slug) ?? null;
}

async function getRelated(categoryId: string, excludeId: string): Promise<Product[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products?category=${categoryId}&pageSize=8`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(3000),
    });
    if (res.ok) {
      const json = await res.json();
      const data = json.data ?? [];
      if (data.length > 0) return data.filter((p: Product) => p.id !== excludeId);
    }
  } catch {}
  return DEMO_PRODUCTS.filter((p) => p.categoryId === categoryId && p.id !== excludeId).slice(0, 8);
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await getProduct(params.slug);
  if (!product) return { title: 'Product Not Found' };
  return {
    title: `${product.name} — LuminaDecor`,
    description: product.description?.slice(0, 160),
    openGraph: { images: [{ url: product.images.find((i) => i.isPrimary)?.url ?? '' }] },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await getProduct(params.slug);
  if (!product) notFound();

  const related = product.categoryId ? await getRelated(product.categoryId, product.id) : [];
  const primaryVariant = product.variants[0];
  const stockStatus = primaryVariant?.inventory
    ? getStockStatus(primaryVariant.inventory.quantity, primaryVariant.inventory.reorderPoint)
    : 'OUT_OF_STOCK';

  const stockColors = { IN_STOCK: '#abcfb8', LOW_STOCK: '#e6a817', OUT_OF_STOCK: '#c0392b' };
  const stockLabels = { IN_STOCK: 'In Stock', LOW_STOCK: 'Low Stock', OUT_OF_STOCK: 'Out of Stock' };

  return (
    <>
      <Nav />
      <main style={{ minHeight: '100vh', background: '#141410', paddingTop: 100 }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '48px 32px' }}>
          {/* Product detail */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 480px', gap: 80, marginBottom: 120 }}>
            <ProductGallery images={product.images} />

            <div style={{ position: 'sticky', top: 120 }}>
              <p style={{ fontSize: 10, letterSpacing: '0.35em', textTransform: 'uppercase', color: '#8b928c', marginBottom: 12 }}>
                {product.category?.name}
              </p>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(24px, 3vw, 40px)', fontWeight: 300, color: '#e5e2dc', margin: '0 0 20px', lineHeight: 1.2 }}>
                {product.name}
              </h1>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 8 }}>
                <span style={{ fontSize: 26, fontWeight: 600, color: '#e5e2dc' }}>
                  {formatPrice(Number(primaryVariant?.price ?? 0))}
                </span>
                {primaryVariant?.compareAtPrice && (
                  <span style={{ fontSize: 16, color: '#8b928c', textDecoration: 'line-through' }}>
                    {formatPrice(Number(primaryVariant.compareAtPrice))}
                  </span>
                )}
              </div>

              <p style={{ fontSize: 11, letterSpacing: '0.15em', textTransform: 'uppercase', color: stockColors[stockStatus], marginBottom: 32 }}>
                {stockLabels[stockStatus]}
              </p>

              <p style={{ fontSize: 14, color: '#c1c8c2', lineHeight: 1.8, marginBottom: 36 }}>
                {product.description}
              </p>

              <VariantSelector
                variants={product.variants}
                productId={product.id}
                productName={product.name}
                productImage={product.images.find((i) => i.isPrimary)?.url ?? product.images[0]?.url}
                disabled={stockStatus === 'OUT_OF_STOCK'}
              />
            </div>
          </div>

          {/* Related products */}
          {related.length > 0 && (
            <section>
              <p style={{ fontSize: 10, letterSpacing: '0.4em', textTransform: 'uppercase', color: '#abcfb8', marginBottom: 8 }}>
                You may also like
              </p>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 300, color: '#e5e2dc', margin: '0 0 40px' }}>
                From {product.category?.name ?? 'this collection'}
              </h2>
              <ProductGrid products={related} />
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
