import type { Product } from '@/types';
import ProductCard from './ProductCard';

interface ProductGridProps { products: Product[] }

export default function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div style={{ padding: '80px 0', textAlign: 'center' }}>
        <p style={{ fontSize: 13, color: '#8b928c', letterSpacing: '0.1em' }}>No products found.</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 28 }}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
