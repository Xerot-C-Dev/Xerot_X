import { dbStore } from './storage';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface EmailSendResult {
  sent: boolean;
  id?: string;
  error?: string;
}

interface NotificationPayload {
  subject: string;
  heading: string;
  replyTo?: string;
  fields: Array<{ label: string; value: string }>;
  bodyLabel?: string;
  bodyText?: string;
}

/**
 * Sends a transactional notification email via the Resend REST API.
 * Uses native fetch (zero extra dependencies) and strictly HTML-escapes all user input.
 */
export async function sendEmailNotification(
  payload: NotificationPayload
): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.warn('[Email] RESEND_API_KEY is not configured; skipping email dispatch.');
    return { sent: false, error: 'RESEND_API_KEY is not configured.' };
  }

  const settingsEmail = dbStore.getSettings().businessEmail;
  const toEmail = (
    process.env.BUSINESS_ALERT_EMAIL ||
    settingsEmail ||
    'xerot_c@zenxsecurity.in'
  ).trim();

  const fromEmail = (
    process.env.RESEND_FROM_EMAIL || 'ZenX Security <noreply@zenxsecurity.in>'
  ).trim();

  const rowsHtml = payload.fields
    .filter((f) => f.value && f.value.trim())
    .map(
      (f) => `
      <tr>
        <td style="padding:8px 12px;border-bottom:1px solid #242B2E;color:#929B9E;font-size:12px;font-family:monospace;white-space:nowrap;vertical-align:top;">
          ${escapeHtml(f.label)}
        </td>
        <td style="padding:8px 12px;border-bottom:1px solid #242B2E;color:#F4F7F4;font-size:13px;vertical-align:top;">
          ${escapeHtml(f.value)}
        </td>
      </tr>`
    )
    .join('');

  const bodyBlockHtml = payload.bodyText
    ? `
      <div style="margin-top:16px;padding:14px;background:#0C1013;border:1px solid #242B2E;border-radius:8px;">
        <div style="color:#B7FF3C;font-size:11px;font-family:monospace;text-transform:uppercase;margin-bottom:6px;">
          ${escapeHtml(payload.bodyLabel || 'Message')}
        </div>
        <div style="color:#F4F7F4;font-size:13px;line-height:1.5;white-space:pre-wrap;">${escapeHtml(
          payload.bodyText
        )}</div>
      </div>`
    : '';

  const html = `
    <div style="background:#080A0C;padding:24px;font-family:Inter,Arial,sans-serif;color:#F4F7F4;">
      <div style="max-width:600px;margin:0 auto;background:#14191C;border:1px solid #242B2E;border-radius:12px;padding:24px;">
        <div style="font-size:11px;font-family:monospace;color:#B7FF3C;letter-spacing:0.08em;text-transform:uppercase;">
          ZenX Security Dispatch
        </div>
        <h2 style="margin:6px 0 18px 0;font-size:20px;color:#F4F7F4;">
          ${escapeHtml(payload.heading)}
        </h2>
        <table style="width:100%;border-collapse:collapse;background:#101418;border:1px solid #242B2E;border-radius:8px;overflow:hidden;">
          ${rowsHtml}
        </table>
        ${bodyBlockHtml}
        <p style="margin-top:18px;font-size:11px;color:#5A6468;font-family:monospace;">
          Sent from zenxsecurity.in notification system • Reply directly to respond to the sender.
        </p>
      </div>
    </div>`;

  const textLines = [
    payload.heading,
    '='.repeat(payload.heading.length),
    '',
    ...payload.fields
      .filter((f) => f.value && f.value.trim())
      .map((f) => `${f.label}: ${f.value}`),
    ...(payload.bodyText
      ? ['', `${payload.bodyLabel || 'Message'}:`, payload.bodyText]
      : []),
  ];

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: payload.subject,
        html,
        text: textLines.join('\n'),
        ...(payload.replyTo ? { reply_to: payload.replyTo } : {}),
      }),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      const errMsg =
        typeof data?.message === 'string'
          ? data.message
          : `Resend API responded with HTTP ${res.status}`;
      console.error('[Email] Resend delivery failed:', errMsg);
      return { sent: false, error: errMsg };
    }

    return { sent: true, id: data?.id };
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : 'Network error sending email';
    console.error('[Email] Resend request error:', errMsg);
    return { sent: false, error: errMsg };
  }
}
