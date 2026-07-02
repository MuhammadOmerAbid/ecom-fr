'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useCallback } from 'react';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name A–Z' },
];

const labelStyle = { fontSize: 10, letterSpacing: '0.35em', textTransform: 'uppercase' as const, color: '#8b928c', display: 'block', marginBottom: 12 };

export default function FilterPanel() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const updateParam = useCallback((key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    params.delete('page');
    router.push(`${pathname}?${params.toString()}`);
  }, [router, pathname, searchParams]);

  const inputStyle = {
    width: '100%', background: '#1c1c18', border: '1px solid #424843',
    color: '#e5e2dc', padding: '9px 12px', fontSize: 13, borderRadius: 4, outline: 'none',
    boxSizing: 'border-box' as const,
  };

  return (
    <aside style={{ display: 'flex', flexDirection: 'column', gap: 28, position: 'sticky', top: 120 }}>
      <div>
        <label style={labelStyle}>Sort by</label>
        <select
          value={searchParams.get('sort') ?? 'newest'}
          onChange={(e) => updateParam('sort', e.target.value)}
          style={{ ...inputStyle, cursor: 'pointer' }}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      <div>
        <label style={labelStyle}>Price Range (PKR)</label>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <input
            type="number" placeholder="Min"
            defaultValue={searchParams.get('minPrice') ?? ''}
            onChange={(e) => updateParam('minPrice', e.target.value)}
            style={{ ...inputStyle, width: '50%' }}
          />
          <span style={{ color: '#424843' }}>—</span>
          <input
            type="number" placeholder="Max"
            defaultValue={searchParams.get('maxPrice') ?? ''}
            onChange={(e) => updateParam('maxPrice', e.target.value)}
            style={{ ...inputStyle, width: '50%' }}
          />
        </div>
      </div>

      <div>
        <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={searchParams.get('inStock') === 'true'}
            onChange={(e) => updateParam('inStock', e.target.checked ? 'true' : '')}
            style={{ accentColor: '#abcfb8', width: 16, height: 16 }}
          />
          <span style={{ fontSize: 13, color: '#c1c8c2' }}>In stock only</span>
        </label>
      </div>

      <button
        onClick={() => router.push(pathname)}
        style={{ background: 'none', border: '1px solid #424843', color: '#8b928c', padding: '9px', fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 4 }}
      >
        Clear Filters
      </button>
    </aside>
  );
}
