'use client';

import { useEffect, useState } from 'react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Link from 'next/link';

interface Address {
  id: string;
  line1: string;
  line2: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

const EMPTY_FORM = { line1: '', line2: '', city: '', state: '', postalCode: '', country: 'PK', isDefault: false };

const inputStyle = {
  width: '100%', background: '#1c1c18', border: '1px solid #424843', color: '#e5e2dc',
  padding: '11px 14px', fontSize: 14, borderRadius: 4, outline: 'none', boxSizing: 'border-box' as const,
};
const labelStyle = { fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase' as const, color: '#8b928c', display: 'block', marginBottom: 6 };

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  async function load() {
    try {
      const res = await fetch('/api/addresses');
      if (res.ok) setAddresses((await res.json()).data ?? []);
    } catch {}
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  function update(field: keyof typeof form, value: string | boolean) {
    setForm((p) => ({ ...p, [field]: value }));
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError('');
    const res = await fetch('/api/addresses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (!res.ok) { setError((await res.json()).error ?? 'Failed'); setSaving(false); return; }
    setForm(EMPTY_FORM);
    setShowForm(false);
    setSaving(false);
    load();
  }

  async function setDefault(id: string) {
    await fetch(`/api/addresses/${id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isDefault: true }),
    });
    load();
  }

  async function remove(id: string) {
    await fetch(`/api/addresses/${id}`, { method: 'DELETE' });
    load();
  }

  return (
    <>
      <Nav />
      <main style={{ minHeight: '100vh', background: '#141410', paddingTop: 100 }}>
        <div style={{ maxWidth: 760, margin: '0 auto', padding: '48px 32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
            <div>
              <Link href="/account" style={{ fontSize: 12, color: '#8b928c', textDecoration: 'none' }}>← Account</Link>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 300, color: '#e5e2dc', margin: '8px 0 0' }}>
                Address Book
              </h1>
            </div>
            <button
              onClick={() => setShowForm((v) => !v)}
              style={{ background: '#abcfb8', color: '#141410', border: 'none', padding: '10px 20px', fontSize: 12, fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 4 }}
            >
              {showForm ? 'Cancel' : '+ New Address'}
            </button>
          </div>

          {/* Add form */}
          {showForm && (
            <form onSubmit={save} style={{ background: '#1c1c18', border: '1px solid #2a2a26', borderRadius: 4, padding: 28, marginBottom: 32, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <h2 style={{ fontSize: 14, fontWeight: 600, color: '#e5e2dc', margin: '0 0 4px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>New Address</h2>
              <div>
                <label style={labelStyle}>Address Line 1</label>
                <input required value={form.line1} onChange={(e) => update('line1', e.target.value)} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Address Line 2 (optional)</label>
                <input value={form.line2} onChange={(e) => update('line2', e.target.value)} style={inputStyle} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 120px', gap: 12 }}>
                <div>
                  <label style={labelStyle}>City</label>
                  <input required value={form.city} onChange={(e) => update('city', e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>State / Province</label>
                  <input required value={form.state} onChange={(e) => update('state', e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <label style={labelStyle}>Postal Code</label>
                  <input required value={form.postalCode} onChange={(e) => update('postalCode', e.target.value)} style={inputStyle} />
                </div>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                <input type="checkbox" checked={form.isDefault} onChange={(e) => update('isDefault', e.target.checked)} style={{ accentColor: '#abcfb8', width: 16, height: 16 }} />
                <span style={{ fontSize: 13, color: '#c1c8c2' }}>Set as default address</span>
              </label>
              {error && <p style={{ color: '#c0392b', fontSize: 13, margin: 0 }}>{error}</p>}
              <button type="submit" disabled={saving} style={{ background: '#abcfb8', color: '#141410', border: 'none', padding: '12px', fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 4, opacity: saving ? 0.6 : 1 }}>
                {saving ? 'Saving…' : 'Save Address'}
              </button>
            </form>
          )}

          {/* Address list */}
          {loading ? (
            <p style={{ color: '#8b928c', fontSize: 13 }}>Loading…</p>
          ) : addresses.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <p style={{ color: '#8b928c', fontSize: 14, marginBottom: 16 }}>No saved addresses yet.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {addresses.map((addr) => (
                <div key={addr.id} style={{ background: '#1c1c18', border: `1px solid ${addr.isDefault ? '#abcfb8' : '#2a2a26'}`, borderRadius: 4, padding: '20px 24px', position: 'relative' }}>
                  {addr.isDefault && (
                    <span style={{ position: 'absolute', top: 16, right: 16, fontSize: 9, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#abcfb8', border: '1px solid #abcfb8', padding: '3px 8px', borderRadius: 2 }}>
                      Default
                    </span>
                  )}
                  <p style={{ fontSize: 14, color: '#e5e2dc', margin: '0 0 4px' }}>{addr.line1}</p>
                  {addr.line2 && <p style={{ fontSize: 14, color: '#e5e2dc', margin: '0 0 4px' }}>{addr.line2}</p>}
                  <p style={{ fontSize: 14, color: '#c1c8c2', margin: '0 0 16px' }}>
                    {addr.city}, {addr.state} {addr.postalCode} · {addr.country}
                  </p>
                  <div style={{ display: 'flex', gap: 16 }}>
                    {!addr.isDefault && (
                      <button onClick={() => setDefault(addr.id)} style={{ background: 'none', border: 'none', color: '#abcfb8', fontSize: 12, cursor: 'pointer', padding: 0, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                        Set Default
                      </button>
                    )}
                    <button onClick={() => remove(addr.id)} style={{ background: 'none', border: 'none', color: '#c0392b', fontSize: 12, cursor: 'pointer', padding: 0, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
