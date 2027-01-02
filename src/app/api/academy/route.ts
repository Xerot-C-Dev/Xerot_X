import { NextResponse } from 'next/server';
import { dbStore } from '@/lib/storage';
import { checkRateLimit, getClientIp, isValidEmail, sanitizeText } from '@/lib/security';
import { sendEmailNotification } from '@/lib/email';

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(`academy:${ip}`, 8, 10 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: 'Too many registration requests. Please wait a few minutes and try again.' },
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
    const courseTitle = sanitizeText(body?.courseTitle, 160);
    const background = sanitizeText(body?.background, 120);
    const message = sanitizeText(body?.message, 2000);

    if (!name || !email || !courseTitle) {
      return NextResponse.json(
        { error: 'Name, email, and course selection are required.' },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const enquiry = dbStore.addEnquiry({
      name,
      email,
      phone,
      company: background ? `Background: ${background}` : 'Zen Academy Student',
      service: `Zen Academy - ${courseTitle}`,
      budget: 'Course Enrollment',
      message:
        message ||
        `Enrolling in course: ${courseTitle}. Technical background: ${background || 'Not specified'}.`,
    });

    const emailResult = await sendEmailNotification({
      subject: `[Zen Academy] Enrollment Interest — ${courseTitle}`,
      heading: 'New Zen Academy Course Registration',
      replyTo: email,
      fields: [
        { label: 'Name', value: name },
        { label: 'Email', value: email },
        { label: 'Phone', value: phone || 'Not provided' },
        { label: 'Course', value: courseTitle },
        { label: 'Background', value: background || 'Not specified' },
      ],
      bodyLabel: 'Learning Goals / Notes',
      bodyText: message || `Enrolling in course: ${courseTitle}.`,
    });

    return NextResponse.json({
      success: true,
      emailSent: emailResult.sent,
      message: `Enrolment request for ${courseTitle} received! Our academy coordinator will email you the batch schedule and onboarding details.`,
      enquiry,
    });
  } catch (error) {
    console.error('Academy API Error:', error);
    return NextResponse.json(
      { error: 'Failed to process course registration.' },
      { status: 500 }
    );
  }
}
