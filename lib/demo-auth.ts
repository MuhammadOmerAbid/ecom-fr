import { auth } from './auth';

// Fake admin session returned when DEMO_MODE=true and no real session exists.
// Never used in production — DEMO_MODE is not set there.
const DEMO_SESSION = {
  user: {
    id: 'demo-admin-01',
    name: 'Demo Admin',
    email: 'admin@lumina.demo',
    role: 'ADMIN' as const,
    image: null,
  },
  expires: new Date(Date.now() + 86_400_000).toISOString(),
};

export async function devAuth() {
  const session = await auth();
  if (session) return session;
  if (process.env.DEMO_MODE === 'true') return DEMO_SESSION;
  return null;
}
