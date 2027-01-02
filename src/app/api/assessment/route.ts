import { NextResponse } from 'next/server';
import { dbStore } from '@/lib/storage';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { checkRateLimit, getClientIp, isValidEmail, sanitizeText } from '@/lib/security';
import { sendEmailNotification } from '@/lib/email';

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(`assessment:${ip}`, 5, 10 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please wait a few minutes before submitting another scoping request.' },
        {
          status: 429,
          headers: { 'Retry-After': String(limit.retryAfterSeconds) },
        }
      );
    }

    const body = await request.json();
    const name = sanitizeText(body?.name, 120);
    const company = sanitizeText(body?.company, 160);
    const email = sanitizeText(body?.email, 254);
    const domain = sanitizeText(body?.domain, 300);
    const assessmentType = sanitizeText(body?.assessmentType, 120);
    const scope = sanitizeText(body?.scope, 3000);
    const timeline = sanitizeText(body?.timeline, 120);
    const budget = sanitizeText(body?.budget, 120);
    const notes = sanitizeText(body?.notes, 2000);
    const authorizationConfirmed = Boolean(body?.authorizationConfirmed);

    if (!name || !company || !email || !domain || !assessmentType || !scope || !timeline) {
      return NextResponse.json(
        { error: 'Please fill in all mandatory assessment scoping fields.' },
        { status: 400 }
      );
    }

    if (!authorizationConfirmed) {
      return NextResponse.json(
        {
          error:
            'Explicit authorization is mandatory. You must certify ownership or authorized control of the target systems before requesting an assessment.',
        },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid business email address.' },
        { status: 400 }
      );
    }

    let assessmentRecord;

    if (isSupabaseConfigured() && supabase) {
      const { data, error } = await supabase
        .from('assessment_requests')
        .insert([
          {
            name,
            company,
            email,
            domain,
            assessment_type: assessmentType,
            scope,
            timeline,
            budget: budget || null,
            authorization_confirmed: true,
            notes: notes || null,
            status: 'New',
          },
        ])
        .select()
        .single();

      if (error) {
        console.error('Supabase assessment request error:', error);
        assessmentRecord = dbStore.addAssessmentRequest({
          name,
          company,
          email,
          domain,
          assessmentType,
          scope,
          timeline,
          budget,
          authorizationConfirmed: true,
          notes,
        });
      } else {
        assessmentRecord = data;
      }
    } else {
      assessmentRecord = dbStore.addAssessmentRequest({
        name,
        company,
        email,
        domain,
        assessmentType,
        scope,
        timeline,
        budget,
        authorizationConfirmed: true,
        notes,
      });
    }

    const emailResult = await sendEmailNotification({
      subject: `[ZenX Assessment] ${assessmentType} — ${company} (${domain})`,
      heading: 'New Security Assessment Scoping Request',
      replyTo: email,
      fields: [
        { label: 'Name', value: name },
        { label: 'Organization', value: company },
        { label: 'Business Email', value: email },
        { label: 'In-Scope Domains', value: domain },
        { label: 'Assessment Type', value: assessmentType },
        { label: 'Timeline', value: timeline },
        { label: 'Budget Range', value: budget || 'Not provided' },
        { label: 'Auth Confirmed', value: 'Yes — Owner / Verified Written Authorization' },
      ],
      bodyLabel: 'Detailed Scope & Notes',
      bodyText: [scope, notes ? `\nAdditional Notes:\n${notes}` : ''].join('\n'),
    });

    return NextResponse.json({
      success: true,
      emailSent: emailResult.sent,
      message:
        'Assessment scoping request logged successfully. A ZenX security consultant will review your scope and provide a formal Mutual Non-Disclosure Agreement (NDA) and Rules of Engagement (RoE) proposal.',
      request: assessmentRecord,
    });
  } catch (error) {
    console.error('Assessment API Error:', error);
    return NextResponse.json(
      { error: 'Failed to process assessment request. Please verify inputs or contact us directly.' },
      { status: 500 }
    );
  }
}
