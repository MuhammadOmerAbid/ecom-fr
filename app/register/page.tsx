'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function update(field: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.password !== form.confirm) { setError('Passwords do not match.'); return; }
    if (form.password.length < 8) { setError('Password must be at least 8 characters.'); return; }
    setLoading(true);
    setError('');

    const res = await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
    });

    if (!res.ok) {
      const json = await res.json();
      setError(json.error ?? 'Registration failed.');
      setLoading(false);
      return;
    }

    await signIn('credentials', { email: form.email, password: form.password, redirect: false });
    router.push('/');
  }

  const inputStyle = {
    width: '100%', background: '#1c1c18', border: '1px solid #424843',
    color: '#e5e2dc', padding: '13px 16px', fontSize: 14, borderRadius: 4, outline: 'none',
    boxSizing: 'border-box' as const,
  };
  const labelStyle = { fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase' as const, color: '#8b928c', display: 'block', marginBottom: 6 };

  return (
    <main style={{ minHeight: '100vh', background: '#141410', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: 400, padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 300, color: '#e5e2dc', margin: '0 0 8px' }}>
            LuminaDecor
          </h1>
          <p style={{ fontSize: 10, letterSpacing: '0.4em', textTransform: 'uppercase', color: '#8b928c', margin: 0 }}>
            Create Account
          </p>
        </div>

        <button
          onClick={() => signIn('google', { callbackUrl: '/' })}
          style={{ width: '100%', background: '#1c1c18', border: '1px solid #424843', color: '#e5e2dc', padding: '13px', fontSize: 13, borderRadius: 4, cursor: 'pointer', marginBottom: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
          Continue with Google
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
          <div style={{ flex: 1, height: 1, background: '#2a2a26' }} />
          <span style={{ fontSize: 11, color: '#8b928c', letterSpacing: '0.2em', textTransform: 'uppercase' }}>or</span>
          <div style={{ flex: 1, height: 1, background: '#2a2a26' }} />
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {(['name', 'email', 'password', 'confirm'] as const).map((f) => (
            <div key={f}>
              <label style={labelStyle}>{f === 'confirm' ? 'Confirm Password' : f}</label>
              <input
                type={f === 'password' || f === 'confirm' ? 'password' : f === 'email' ? 'email' : 'text'}
                value={form[f]} onChange={(e) => update(f, e.target.value)} required style={inputStyle}
              />
            </div>
          ))}
          {error && <p style={{ color: '#c0392b', fontSize: 13, margin: 0 }}>{error}</p>}
          <button
            type="submit" disabled={loading}
            style={{ background: '#abcfb8', color: '#141410', border: 'none', padding: '13px', fontSize: 12, fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', cursor: 'pointer', borderRadius: 4, marginTop: 4, opacity: loading ? 0.6 : 1 }}
          >
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>

        <p style={{ fontSize: 13, color: '#8b928c', textAlign: 'center', marginTop: 28 }}>
          Already have an account?{' '}
          <Link href="/login" style={{ color: '#abcfb8', textDecoration: 'none' }}>Sign in</Link>
        </p>
      </div>
    </main>
  );
}
