'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface AuditEntry {
  id: string;
  changeAmount: number;
  resultingBalance: number;
  reason: string;
  source: 'ORDER' | 'MANUAL' | 'CSV_IMPORT';
  orderId: string | null;
  createdAt: string;
  inventory: {
    variant: {
      sku: string;
      product: { name: string };
    };
  };
}

const SOURCE_COLORS: Record<string, string> = {
  ORDER: '#3498db',
  MANUAL: '#e6a817',
  CSV_IMPORT: '#9b59b6',
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleString('en-PK', {
    year: 'numeric', month: 'short', day: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

export default function AdminInventoryAuditPage() {
  const [entries, setEntries] = useState<AuditEntry[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const PAGE_SIZE = 30;

  async function load(p: number) {
    setLoading(true);
    try {
      const res = await fetch(`/api/inventory/audit?page=${p}&pageSize=${PAGE_SIZE}`);
      if (res.ok) {
        const json = await res.json();
        setEntries(json.data ?? []);
        setTotal(json.total ?? 0);
      }
    } catch {}
    setLoading(false);
  }

  useEffect(() => { load(page); }, [page]);

  const totalPages = Math.ceil(total / PAGE_SIZE);

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f0c', fontFamily: 'var(--font-sans)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 32px' }}>
        <div style={{ marginBottom: 32 }}>
          <Link href="/admin/inventory" style={{ fontSize: 12, color: '#8b928c', textDecoration: 'none' }}>← Inventory</Link>
          <h1 style={{ fontSize: 24, fontWeight: 300, color: '#e5e2dc', margin: '8px 0 0' }}>Inventory Audit Log</h1>
          {!loading && <p style={{ fontSize: 12, color: '#8b928c', margin: '4px 0 0' }}>{total.toLocaleString()} total entries</p>}
        </div>

        <div style={{ background: '#141410', border: '1px solid #2a2a26', borderRadius: 4, overflow: 'hidden' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr 80px 80px 80px 100px 160px', padding: '12px 20px', background: '#1c1c18', borderBottom: '1px solid #2a2a26' }}>
            {['Timestamp', 'Product / SKU', 'Change', 'Balance', 'Source', 'Order', 'Reason'].map((h) => (
              <span key={h} style={{ fontSize: 10, letterSpacing: '0.3em', textTransform: 'uppercase', color: '#8b928c' }}>{h}</span>
            ))}
          </div>

          {loading ? (
            <p style={{ padding: '24px 20px', color: '#8b928c', fontSize: 13 }}>Loading…</p>
          ) : entries.length === 0 ? (
            <p style={{ padding: '24px 20px', color: '#8b928c', fontSize: 13 }}>No audit entries yet. Stock changes will appear here.</p>
          ) : entries.map((e) => (
            <div key={e.id} style={{ display: 'grid', gridTemplateColumns: '180px 1fr 80px 80px 80px 100px 160px', padding: '12px 20px', borderBottom: '1px solid #1c1c18', alignItems: 'center' }}>
              <span style={{ fontSize: 11, color: '#8b928c', fontFamily: 'monospace' }}>{formatDate(e.createdAt)}</span>
              <div>
                <p style={{ fontSize: 13, color: '#e5e2dc', margin: '0 0 2px' }}>{e.inventory.variant.product.name}</p>
                <p style={{ fontSize: 10, color: '#8b928c', margin: 0, fontFamily: 'monospace' }}>{e.inventory.variant.sku}</p>
              </div>
              <span style={{ fontSize: 14, fontWeight: 700, color: e.changeAmount > 0 ? '#27ae60' : '#c0392b' }}>
                {e.changeAmount > 0 ? '+' : ''}{e.changeAmount}
              </span>
              <span style={{ fontSize: 13, color: '#e5e2dc' }}>{e.resultingBalance}</span>
              <span style={{ fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase', color: SOURCE_COLORS[e.source] ?? '#8b928c' }}>
                {e.source.replace('_', ' ')}
              </span>
              <span style={{ fontSize: 11, color: '#8b928c', fontFamily: 'monospace' }}>
                {e.orderId ? `#${e.orderId.slice(-6).toUpperCase()}` : '—'}
              </span>
              <span style={{ fontSize: 11, color: '#c1c8c2', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{e.reason}</span>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 24 }}>
            <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} style={{ background: '#1c1c18', border: '1px solid #424843', color: '#c1c8c2', padding: '8px 16px', fontSize: 12, cursor: 'pointer', borderRadius: 4, opacity: page === 1 ? 0.4 : 1 }}>
              Previous
            </button>
            <span style={{ padding: '8px 16px', fontSize: 12, color: '#8b928c' }}>Page {page} of {totalPages}</span>
            <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} style={{ background: '#1c1c18', border: '1px solid #424843', color: '#c1c8c2', padding: '8px 16px', fontSize: 12, cursor: 'pointer', borderRadius: 4, opacity: page === totalPages ? 0.4 : 1 }}>
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
