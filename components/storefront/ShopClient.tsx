'use client';

import { useState, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import type { Product } from '@/types';
import ProductCard from './ProductCard';

interface ShopClientProps {
  products: Product[];
  total: number;
  searchParams: Record<string, string | undefined>;
}

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'bestsellers', label: 'Bestsellers' },
];

const COLORS = ['Ivory', 'Sage', 'Stone', 'Natural', 'Walnut', 'White', 'Cream'];
const MATERIALS = ['Velvet', 'Linen', 'Cotton', 'Marble', 'Rattan', 'Ceramic', 'Wood'];

export default function ShopClient({ products, total, searchParams }: ShopClientProps) {
  const router = useRouter();
  const pathname = usePathname();

  const [activeFilters, setActiveFilters] = useState<Record<string, string>>(() => {
    const f: Record<string, string> = {};
    if (searchParams.sort) f.sort = searchParams.sort;
    if (searchParams.minPrice) f.minPrice = searchParams.minPrice;
    if (searchParams.maxPrice) f.maxPrice = searchParams.maxPrice;
    if (searchParams.color) f.color = searchParams.color;
    if (searchParams.material) f.material = searchParams.material;
    if (searchParams.inStock) f.inStock = searchParams.inStock;
    return f;
  });

  const applyFilter = useCallback((key: string, value: string | null) => {
    const next = { ...activeFilters };
    if (value === null || value === '') delete next[key];
    else next[key] = value;
    next['page'] && delete next['page'];
    setActiveFilters(next);
    const params = new URLSearchParams(next);
    router.push(`${pathname}?${params.toString()}`);
  }, [activeFilters, pathname, router]);

  const removeFilter = (key: string) => applyFilter(key, null);
  const clearAll = () => { setActiveFilters({}); router.push(pathname); };

  const activeChips = Object.entries(activeFilters).filter(([k]) => k !== 'sort');

  return (
    <div>
      {/* Sort bar */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-outline">{total} products</p>
        <div className="flex items-center gap-3">
          <span className="text-[11px] tracking-[0.2em] uppercase text-outline">Sort by</span>
          <select
            value={activeFilters.sort ?? 'newest'}
            onChange={(e) => applyFilter('sort', e.target.value)}
            className="bg-surface-low border border-outline-variant text-on-surface-variant text-sm px-3 py-2 rounded focus:outline-none focus:border-primary"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Active filter chips */}
      {activeChips.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {activeChips.map(([key, value]) => (
            <span key={key} className="flex items-center gap-1.5 bg-surface-low border border-outline-variant text-on-surface-variant text-xs px-3 py-1.5 rounded-full">
              <span className="capitalize">{key === 'minPrice' ? `Min PKR ${value}` : key === 'maxPrice' ? `Max PKR ${value}` : key === 'inStock' ? 'In Stock' : value}</span>
              <button onClick={() => removeFilter(key)} className="text-outline hover:text-on-surface leading-none">×</button>
            </span>
          ))}
          <button onClick={clearAll} className="text-xs text-primary underline">Clear all</button>
        </div>
      )}

      {/* Layout: sidebar + grid */}
      <div className="flex gap-10 items-start">
        {/* Filter sidebar */}
        <aside className="w-56 flex-none sticky top-28 flex flex-col gap-7">
          {/* Price range */}
          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-outline mb-3">Price (PKR)</p>
            <div className="flex gap-2">
              <input
                type="number" placeholder="Min"
                defaultValue={activeFilters.minPrice ?? ''}
                onBlur={(e) => applyFilter('minPrice', e.target.value)}
                className="w-full bg-surface-low border border-outline-variant text-on-surface text-sm px-3 py-2 rounded focus:outline-none focus:border-primary"
              />
              <input
                type="number" placeholder="Max"
                defaultValue={activeFilters.maxPrice ?? ''}
                onBlur={(e) => applyFilter('maxPrice', e.target.value)}
                className="w-full bg-surface-low border border-outline-variant text-on-surface text-sm px-3 py-2 rounded focus:outline-none focus:border-primary"
              />
            </div>
          </div>

          {/* Color */}
          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-outline mb-3">Colour</p>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => applyFilter('color', activeFilters.color === c ? null : c)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${activeFilters.color === c ? 'border-primary bg-primary text-on-primary' : 'border-outline-variant text-on-surface-variant hover:border-primary'}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Material */}
          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-outline mb-3">Material</p>
            <div className="flex flex-col gap-1.5">
              {MATERIALS.map((m) => (
                <label key={m} className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={activeFilters.material === m}
                    onChange={() => applyFilter('material', activeFilters.material === m ? null : m)}
                    className="accent-primary w-4 h-4"
                  />
                  <span className="text-sm text-on-surface-variant">{m}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Availability */}
          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-outline mb-3">Availability</p>
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={activeFilters.inStock === 'true'}
                onChange={(e) => applyFilter('inStock', e.target.checked ? 'true' : null)}
                className="accent-primary w-4 h-4"
              />
              <span className="text-sm text-on-surface-variant">In stock only</span>
            </label>
          </div>

          <button onClick={clearAll} className="text-xs text-outline border border-outline-variant rounded py-2 hover:text-on-surface hover:border-on-surface-variant transition-colors">
            Clear Filters
          </button>
        </aside>

        {/* Product grid */}
        <div className="flex-1">
          {products.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-outline text-sm">No products match your filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}

          {/* Load more */}
          {products.length < total && (
            <div className="mt-14 text-center">
              <button
                onClick={() => applyFilter('page', String(Math.floor(products.length / 24) + 1))}
                className="border border-outline-variant text-on-surface-variant text-sm px-10 py-3 rounded hover:border-primary hover:text-primary transition-colors tracking-[0.15em] uppercase"
              >
                Load More
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
