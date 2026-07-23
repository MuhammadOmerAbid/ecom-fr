import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { devAuth } from '@/lib/demo-auth';

const ADMIN_ONLY_PATHS = ['/admin/customers', '/admin/reports'];
const STAFF_PATHS = ['/admin'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!STAFF_PATHS.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  // devAuth() falls back to a demo admin session when DEMO_MODE=true and
  // there's no real NextAuth session — keeps the admin panel reachable
  // without a live backend, same fallback the admin pages already use.
  const session = await devAuth();

  if (!session) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  const role = session.user?.role;

  if (ADMIN_ONLY_PATHS.some((p) => pathname.startsWith(p)) && role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/admin', request.url));
  }

  if (!['STAFF', 'ADMIN'].includes(role ?? '')) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
