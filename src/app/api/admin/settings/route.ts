import { NextResponse } from 'next/server';
import { dbStore } from '@/lib/storage';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { sanitizeText, isValidEmail } from '@/lib/security';
import { SiteSettings } from '@/lib/types';

export const dynamic = 'force-dynamic';

function isSafeHttpUrl(value: string): boolean {
  if (!value) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export async function GET() {
  const settings = dbStore.getSettings();
  return NextResponse.json(
    { settings },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}

export async function POST(request: Request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json();
    const updates: Partial<SiteSettings> = {};

    if (typeof body.businessName === 'string') {
      updates.businessName = sanitizeText(body.businessName, 120);
    }
    if (typeof body.tagline === 'string') {
      updates.tagline = sanitizeText(body.tagline, 160);
    }
    if (typeof body.businessEmail === 'string') {
      const email = sanitizeText(body.businessEmail, 254);
      if (!isValidEmail(email)) {
        return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
      }
      updates.businessEmail = email;
    }
    if (typeof body.whatsappNumber === 'string') {
      updates.whatsappNumber = sanitizeText(body.whatsappNumber, 30).replace(/[^+\d]/g, '');
    }
    if (typeof body.whatsappPrefill === 'string') {
      updates.whatsappPrefill = sanitizeText(body.whatsappPrefill, 300);
    }
    if (typeof body.linkedinUrl === 'string') {
      const url = sanitizeText(body.linkedinUrl, 300);
      if (!isSafeHttpUrl(url)) {
        return NextResponse.json({ error: 'LinkedIn URL must start with https:// or http://' }, { status: 400 });
      }
      updates.linkedinUrl = url;
    }
    if (typeof body.githubUrl === 'string') {
      const url = sanitizeText(body.githubUrl, 300);
      if (!isSafeHttpUrl(url)) {
        return NextResponse.json({ error: 'GitHub URL must start with https:// or http://' }, { status: 400 });
      }
      updates.githubUrl = url;
    }
    if (typeof body.instagramUrl === 'string') {
      const url = sanitizeText(body.instagramUrl, 300);
      if (!isSafeHttpUrl(url)) {
        return NextResponse.json({ error: 'Instagram URL must start with https:// or http://' }, { status: 400 });
      }
      updates.instagramUrl = url;
    }
    if (typeof body.websiteUrl === 'string') {
      const url = sanitizeText(body.websiteUrl, 300);
      if (!isSafeHttpUrl(url)) {
        return NextResponse.json({ error: 'Website URL must start with https:// or http://' }, { status: 400 });
      }
      updates.websiteUrl = url;
    }
    if (typeof body.addressPlaceholder === 'string') {
      updates.addressPlaceholder = sanitizeText(body.addressPlaceholder, 200);
    }

    const updated = dbStore.updateSettings(updates);
    return NextResponse.json(
      { success: true, settings: updated },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch {
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 });
  }
}
