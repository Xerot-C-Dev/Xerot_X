import { NextResponse } from 'next/server';
import { dbStore } from '@/lib/storage';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { checkRateLimit, getClientIp, isValidEmail, sanitizeText } from '@/lib/security';
import { sendEmailNotification } from '@/lib/email';

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(`contact:${ip}`, 8, 10 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a few minutes before sending another message.' },
        {
          status: 429,
          headers: { 'Retry-After': String(limit.retryAfterSeconds) },
        }
      );
    }

    const body = await request.json();
    const name = sanitizeText(body?.name, 120);
    const email = sanitizeText(body?.email, 254);
    const phone = sanitizeText(body?.phone, 40);
    const company = sanitizeText(body?.company, 160);
    const service = sanitizeText(body?.service, 120);
    const budget = sanitizeText(body?.budget, 120);
    const message = sanitizeText(body?.message, 3000);
    const consent = Boolean(body?.consent);

    if (!name || !email || !service || !message) {
      return NextResponse.json(
        { error: 'Please provide all required fields (Name, Email, Service, and Message).' },
        { status: 400 }
      );
    }

    if (!consent) {
      return NextResponse.json(
        { error: 'You must agree to the privacy policy to proceed.' },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    let enquiryRecord;

    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase
        .from('enquiries')
        .insert([
          {
            name,
            email,
            phone: phone || null,
            company: company || null,
            service,
            budget: budget || null,
            message,
            status: 'New',
          },
        ])
        .select()
        .single();

      if (error) {
        console.error('Supabase insert error:', error);
        enquiryRecord = dbStore.addEnquiry({ name, email, phone, company, service, budget, message });
      } else {
        enquiryRecord = data;
      }
    } else {
      enquiryRecord = dbStore.addEnquiry({ name, email, phone, company, service, budget, message });
    }

    const emailResult = await sendEmailNotification({
      subject: `[ZenX Enquiry] ${service} — ${name}`,
      heading: 'New Contact Enquiry Received',
      replyTo: email,
      fields: [
        { label: 'Name', value: name },
        { label: 'Email', value: email },
        { label: 'Phone / WhatsApp', value: phone || 'Not provided' },
        { label: 'Organization', value: company || 'Not provided' },
        { label: 'Service Required', value: service },
        { label: 'Estimated Budget', value: budget || 'Not provided' },
      ],
      bodyLabel: 'Message / Technical Scope',
      bodyText: message,
    });

    return NextResponse.json({
      success: true,
      emailSent: emailResult.sent,
      message:
        'Thank you for reaching out. The ZenX Security team has received your enquiry and will respond within 24 business hours.',
      enquiry: enquiryRecord,
    });
  } catch (error) {
    console.error('Contact API Error:', error);
    return NextResponse.json(
      {
        error:
          'An unexpected error occurred while submitting your enquiry. Please try again or email us directly.',
      },
      { status: 500 }
    );
  }
}
