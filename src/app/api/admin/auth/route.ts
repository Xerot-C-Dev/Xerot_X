import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { checkRateLimit, getClientIp } from '@/lib/security';
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  isAdminAuthenticated,
  isAdminConfigured,
  verifyAdminPassword,
} from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    if (!isAdminConfigured()) {
      return NextResponse.json(
        { error: 'Admin authentication is not configured. Set a strong ADMIN_SECRET_KEY (min 12 chars).' },
        { status: 503 }
      );
    }

    const ip = getClientIp(request);
    const limit = checkRateLimit(`admin-auth:${ip}`, 6, 15 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: 'Too many authentication attempts. Please wait before retrying.' },
        {
          status: 429,
          headers: { 'Retry-After': String(limit.retryAfterSeconds) },
        }
      );
    }

    const body = await request.json();
    const password = typeof body?.password === 'string' ? body.password : '';

    if (verifyAdminPassword(password)) {
      const token = createAdminSessionToken();
      cookies().set({
        name: ADMIN_COOKIE_NAME,
        value: token,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        path: '/',
        maxAge: 60 * 60 * 24, // 24 hours
      });

      return NextResponse.json({ success: true, message: 'Authentication successful.' });
    }

    return NextResponse.json({ error: 'Invalid security key.' }, { status: 401 });
  } catch {
    return NextResponse.json({ error: 'Authentication failed.' }, { status: 400 });
  }
}

export async function DELETE() {
  cookies().set({
    name: ADMIN_COOKIE_NAME,
    value: '',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: 0,
  });
  return NextResponse.json({ success: true, message: 'Logged out.' });
}

export async function GET() {
  return NextResponse.json(
    { isAuthenticated: isAdminAuthenticated() },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
