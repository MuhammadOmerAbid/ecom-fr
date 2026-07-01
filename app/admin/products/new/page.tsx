'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface VariantInput { sku: string; color: string; size: string; material: string; price: string; compareAtPrice: string; quantity: string }
interface Category { id: string; name: string; children?: Category[] }

const emptyVariant = (): VariantInput => ({ sku: '', color: '', size: '', material: '', price: '', compareAtPrice: '', quantity: '0' });

const inputStyle = {
  width: '100%', background: '#1c1c18', border: '1px solid #424843', color: '#e5e2dc',
  padding: '10px 14px', fontSize: 13, borderRadius: 4, outline: 'none', boxSizing: 'border-box' as const,
};
const labelStyle = { fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase' as const, color: '#8b928c', display: 'block', marginBottom: 6 };

export default function NewProductPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', description: '', categoryId: '', tags: '', isActive: true });
  const [variants, setVariants] = useState<VariantInput[]>([emptyVariant()]);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    fetch('/api/categories').then((r) => r.ok ? r.json() : null).then((j) => { if (j?.data) setCategories(j.data); }).catch(() => {});
  }, []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function updateForm(field: keyof typeof form, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function updateVariant(i: number, field: keyof VariantInput, value: string) {
    setVariants((prev) => prev.map((v, idx) => idx === i ? { ...v, [field]: value } : v));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const payload = {
      ...form,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      variants: variants.map((v) => ({
        ...v,
        price: parseFloat(v.price),
        compareAtPrice: v.compareAtPrice ? parseFloat(v.compareAtPrice) : null,
        initialQty: parseInt(v.quantity) || 0,
      })),
    };

    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const json = await res.json();
      setError(json.error ?? 'Failed to create product.');
      setLoading(false);
      return;
    }

    router.push('/admin/products');
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f0c', fontFamily: 'var(--font-sans)' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '40px 32px' }}>
        <div style={{ marginBottom: 32 }}>
          <Link href="/admin/products" style={{ fontSize: 12, color: '#8b928c', textDecoration: 'none' }}>← Products</Link>
          <h1 style={{ fontSize: 24, fontWeight: 300, color: '#e5e2dc', margin: '8px 0 0' }}>New Product</h1>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {/* Basic info */}
          <section style={{ background: '#141410', border: '1px solid #2a2a26', padding: '28px', borderRadius: 4 }}>
            <h2 style={{ fontSize: 13, fontWeight: 600, color: '#e5e2dc', margin: '0 0 24px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Basic Info</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div><label style={labelStyle}>Product Name</label><input required value={form.name} onChange={(e) => updateForm('name', e.target.value)} style={inputStyle} /></div>
              <div><label style={labelStyle}>Description</label><textarea required value={form.description} onChange={(e) => updateForm('description', e.target.value)} rows={4} style={{ ...inputStyle, resize: 'vertical' }} /></div>
              <div>
                <label style={labelStyle}>Category</label>
                <select required value={form.categoryId} onChange={(e) => updateForm('categoryId', e.target.value)} style={{ ...inputStyle, appearance: 'none' }}>
                  <option value="">— Select category —</option>
                  {categories.map((cat) => [
                    <option key={cat.id} value={cat.id}>{cat.name}</option>,
                    ...(cat.children ?? []).map((sub) => (
                      <option key={sub.id} value={sub.id}>&nbsp;&nbsp;↳ {sub.name}</option>
                    )),
                  ])}
                </select>
              </div>
              <div><label style={labelStyle}>Tags (comma-separated)</label><input value={form.tags} onChange={(e) => updateForm('tags', e.target.value)} placeholder="cushion, velvet, luxury" style={inputStyle} /></div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                <input type="checkbox" checked={form.isActive} onChange={(e) => updateForm('isActive', e.target.checked)} style={{ accentColor: '#abcfb8', width: 16, height: 16 }} />
                <span style={{ fontSize: 13, color: '#c1c8c2' }}>Active (visible in storefront)</span>
              </label>
            </div>
          </section>

          {/* Variants */}
          <section style={{ background: '#141410', border: '1px solid #2a2a26', padding: '28px', borderRadius: 4 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h2 style={{ fontSize: 13, fontWeight: 600, color: '#e5e2dc', margin: 0, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Variants</h2>
              <button type="button" onClick={() => setVariants((p) => [...p, emptyVariant()])} style={{ background: 'none', border: '1px solid #424843', color: '#abcfb8', padding: '6px 14px', fontSize: 12, cursor: 'pointer', borderRadius: 4 }}>
                + Add Variant
              </button>
            </div>
            {variants.map((v, i) => (
              <div key={i} style={{ padding: '20px 0', borderBottom: '1px solid #1c1c18', marginBottom: 16 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 12 }}>
                  <div><label style={labelStyle}>SKU</label><input required value={v.sku} onChange={(e) => updateVariant(i, 'sku', e.target.value)} style={inputStyle} /></div>
                  <div><label style={labelStyle}>Color</label><input value={v.color} onChange={(e) => updateVariant(i, 'color', e.target.value)} style={inputStyle} /></div>
                  <div><label style={labelStyle}>Size</label><input value={v.size} onChange={(e) => updateVariant(i, 'size', e.target.value)} style={inputStyle} /></div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
                  <div><label style={labelStyle}>Price (PKR)</label><input required type="number" value={v.price} onChange={(e) => updateVariant(i, 'price', e.target.value)} style={inputStyle} /></div>
                  <div><label style={labelStyle}>Compare At</label><input type="number" value={v.compareAtPrice} onChange={(e) => updateVariant(i, 'compareAtPrice', e.target.value)} style={inputStyle} /></div>
                  <div><label style={labelStyle}>Stock</label><input required type="number" value={v.quantity} onChange={(e) => updateVariant(i, 'quantity', e.target.value)} style={inputStyle} /></div>
                  <div><label style={labelStyle}>Material</label><input value={v.material} onChange={(e) => updateVariant(i, 'material', e.target.value)} style={inputStyle} /></div>
                </div>
                {variants.length > 1 && (
                  <button type="button" onClick={() => setVariants((p) => p.filter((_, idx) => idx !== i))} style={{ background: 'none', border: 'none', color: '#c0392b', fontSize: 12, cursor: 'pointer', marginTop: 8 }}>
                    Remove variant
                  </button>
                )}
              </div>
            ))}
          </section>

          {error && <p style={{ color: '#c0392b', fontSize: 13 }}>{error}</p>}
          <button type="submit" disabled={loading} style={{ background: '#abcfb8', color: '#141410', border: 'none', padding: '14px', fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 4, opacity: loading ? 0.6 : 1 }}>
            {loading ? 'Creating…' : 'Create Product'}
          </button>
        </form>
      </div>
    </div>
  );
}
