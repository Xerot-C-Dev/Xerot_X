import { createHmac, randomBytes, timingSafeEqual } from 'crypto';
import { cookies } from 'next/headers';
import { safeCompareSecret } from './security';

export const ADMIN_COOKIE_NAME = 'zenx_admin_session';
const SESSION_TTL_MS = 1000 * 60 * 60 * 24; // 24 hours

function getAdminSecret(): string | null {
  const secret = process.env.ADMIN_SECRET_KEY;
  if (!secret || secret.trim().length < 12) {
    return null;
  }
  return secret.trim();
}

export function isAdminConfigured(): boolean {
  return getAdminSecret() !== null;
}

export function verifyAdminPassword(providedPassword: string): boolean {
  const secret = getAdminSecret();
  if (!secret || typeof providedPassword !== 'string' || !providedPassword) {
    return false;
  }
  return safeCompareSecret(providedPassword, secret);
}

function signPayload(payloadB64: string, secret: string): string {
  return createHmac('sha256', secret).update(payloadB64).digest('base64url');
}

export function createAdminSessionToken(): string {
  const secret = getAdminSecret();
  if (!secret) {
    throw new Error('ADMIN_SECRET_KEY is not configured.');
  }

  const payload = JSON.stringify({
    exp: Date.now() + SESSION_TTL_MS,
    nonce: randomBytes(16).toString('hex'),
  });
  const payloadB64 = Buffer.from(payload, 'utf8').toString('base64url');
  const signature = signPayload(payloadB64, secret);
  return `${payloadB64}.${signature}`;
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  const secret = getAdminSecret();
  if (!secret || !token) return false;

  const parts = token.split('.');
  if (parts.length !== 2) return false;

  const [payloadB64, providedSig] = parts;
  if (!payloadB64 || !providedSig) return false;

  const expectedSig = signPayload(payloadB64, secret);
  const sigA = Buffer.from(providedSig, 'utf8');
  const sigB = Buffer.from(expectedSig, 'utf8');
  if (sigA.length !== sigB.length || !timingSafeEqual(sigA, sigB)) {
    return false;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (typeof decoded?.exp !== 'number' || decoded.exp <= Date.now()) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function isAdminAuthenticated(): boolean {
  const token = cookies().get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}
