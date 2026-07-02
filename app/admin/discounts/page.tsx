'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { formatPrice, formatDate } from '@/lib/utils';

interface Discount {
  id: string;
  code: string;
  type: 'PERCENTAGE' | 'FIXED';
  value: number;
  minOrderValue: number | null;
  usageLimit: number | null;
  usageCount: number;
  expiresAt: string | null;
  isActive: boolean;
}

const EMPTY_FORM = {
  code: '', type: 'PERCENTAGE' as 'PERCENTAGE' | 'FIXED',
  value: '', minOrderValue: '', usageLimit: '', expiresAt: '', isActive: true,
};

const inputStyle = {
  width: '100%', background: '#1c1c18', border: '1px solid #424843', color: '#e5e2dc',
  padding: '9px 12px', fontSize: 12, borderRadius: 4, outline: 'none', boxSizing: 'border-box' as const,
};
const labelStyle = { fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase' as const, color: '#8b928c', display: 'block', marginBottom: 6 };

export default function AdminDiscountsPage() {
  const [discounts, setDiscounts] = useState<Discount[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function load() {
    try {
      const res = await fetch('/api/discounts');
      if (res.ok) setDiscounts((await res.json()).data ?? []);
    } catch {}
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  function update(field: keyof typeof form, value: string | boolean) {
    setForm((p) => ({ ...p, [field]: value }));
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true); setError('');
    const payload = {
      code: form.code.toUpperCase(),
      type: form.type,
      value: parseFloat(form.value),
      minOrderValue: form.minOrderValue ? parseFloat(form.minOrderValue) : undefined,
      usageLimit: form.usageLimit ? parseInt(form.usageLimit) : undefined,
      expiresAt: form.expiresAt || undefined,
      isActive: form.isActive,
    };
    const res = await fetch('/api/discounts', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
    });
    if (!res.ok) { setError((await res.json()).error ?? 'Failed'); setSaving(false); return; }
    setForm(EMPTY_FORM); setShowForm(false); setSaving(false); load();
  }

  async function toggleActive(id: string, isActive: boolean) {
    await fetch(`/api/discounts/${id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ isActive }),
    });
    load();
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f0c', fontFamily: 'var(--font-sans)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <div>
            <Link href="/admin" style={{ fontSize: 12, color: '#8b928c', textDecoration: 'none' }}>← Dashboard</Link>
            <h1 style={{ fontSize: 24, fontWeight: 300, color: '#e5e2dc', margin: '8px 0 0' }}>Discounts</h1>
          </div>
          <button onClick={() => setShowForm((v) => !v)} style={{ background: '#abcfb8', color: '#141410', border: 'none', padding: '10px 20px', fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 4 }}>
            {showForm ? 'Cancel' : '+ New Code'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={save} style={{ background: '#141410', border: '1px solid #2a2a26', borderRadius: 4, padding: '24px 28px', marginBottom: 28, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            <div style={{ gridColumn: '1 / -1' }}>
              <h2 style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#e5e2dc', margin: '0 0 20px' }}>New Discount Code</h2>
            </div>
            <div>
              <label style={labelStyle}>Code</label>
              <input required value={form.code} onChange={(e) => update('code', e.target.value.toUpperCase())} placeholder="SUMMER20" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Type</label>
              <select value={form.type} onChange={(e) => update('type', e.target.value)} style={{ ...inputStyle, appearance: 'none' }}>
                <option value="PERCENTAGE">Percentage (%)</option>
                <option value="FIXED">Fixed Amount (PKR)</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>{form.type === 'PERCENTAGE' ? 'Value (%)' : 'Value (PKR)'}</label>
              <input required type="number" min="0" value={form.value} onChange={(e) => update('value', e.target.value)} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Min Order (PKR)</label>
              <input type="number" min="0" value={form.minOrderValue} onChange={(e) => update('minOrderValue', e.target.value)} placeholder="Optional" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Usage Limit</label>
              <input type="number" min="1" value={form.usageLimit} onChange={(e) => update('usageLimit', e.target.value)} placeholder="Unlimited" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Expires At</label>
              <input type="datetime-local" value={form.expiresAt} onChange={(e) => update('expiresAt', e.target.value)} style={inputStyle} />
            </div>
            <div style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', gap: 16 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input type="checkbox" checked={form.isActive} onChange={(e) => update('isActive', e.target.checked)} style={{ accentColor: '#abcfb8', width: 15, height: 15 }} />
                <span style={{ fontSize: 12, color: '#c1c8c2' }}>Active</span>
              </label>
              {error && <p style={{ color: '#c0392b', fontSize: 12, margin: 0 }}>{error}</p>}
              <button type="submit" disabled={saving} style={{ marginLeft: 'auto', background: '#abcfb8', color: '#141410', border: 'none', padding: '10px 24px', fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 4, opacity: saving ? 0.6 : 1 }}>
                {saving ? 'Saving…' : 'Create Code'}
              </button>
            </div>
          </form>
        )}

        {loading ? (
          <p style={{ color: '#8b928c', fontSize: 13 }}>Loading…</p>
        ) : (
          <div style={{ background: '#141410', border: '1px solid #2a2a26', borderRadius: 4, overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '140px 80px 80px 100px 80px 80px 80px 1fr', padding: '12px 20px', background: '#1c1c18', borderBottom: '1px solid #2a2a26' }}>
              {['Code', 'Type', 'Value', 'Min Order', 'Uses', 'Limit', 'Expires', 'Status'].map((h) => (
                <span key={h} style={{ fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8b928c' }}>{h}</span>
              ))}
            </div>
            {discounts.length === 0 && <p style={{ padding: '24px 20px', color: '#8b928c', fontSize: 13 }}>No discount codes yet.</p>}
            {discounts.map((d) => (
              <div key={d.id} style={{ display: 'grid', gridTemplateColumns: '140px 80px 80px 100px 80px 80px 80px 1fr', padding: '14px 20px', borderBottom: '1px solid #1c1c18', alignItems: 'center' }}>
                <span style={{ fontSize: 13, color: '#abcfb8', fontFamily: 'monospace', fontWeight: 700 }}>{d.code}</span>
                <span style={{ fontSize: 11, color: '#8b928c', textTransform: 'uppercase' }}>{d.type === 'PERCENTAGE' ? '%' : 'Fixed'}</span>
                <span style={{ fontSize: 13, color: '#e5e2dc' }}>{d.type === 'PERCENTAGE' ? `${d.value}%` : formatPrice(d.value)}</span>
                <span style={{ fontSize: 12, color: '#8b928c' }}>{d.minOrderValue ? formatPrice(d.minOrderValue) : '—'}</span>
                <span style={{ fontSize: 13, color: '#e5e2dc' }}>{d.usageCount}</span>
                <span style={{ fontSize: 12, color: '#8b928c' }}>{d.usageLimit ?? '∞'}</span>
                <span style={{ fontSize: 11, color: '#8b928c' }}>{d.expiresAt ? formatDate(d.expiresAt) : '—'}</span>
                <button
                  onClick={() => toggleActive(d.id, !d.isActive)}
                  style={{ background: 'none', border: `1px solid ${d.isActive ? '#27ae60' : '#424843'}`, color: d.isActive ? '#27ae60' : '#8b928c', padding: '4px 12px', fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 3, width: 'fit-content' }}
                >
                  {d.isActive ? 'Active' : 'Inactive'}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
