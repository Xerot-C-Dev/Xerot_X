import React from 'react';
import { Badge } from '@/components/Badge';
import { dbStore } from '@/lib/storage';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Privacy Policy | ZenX Security',
  description: 'Privacy Policy and data governance principles for ZenX Security.',
};

export default function PrivacyPage() {
  const { businessEmail } = dbStore.getSettings();
  return (
    <div className="py-16 sm:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-4">
        <Badge variant="lime">LEGAL & GOVERNANCE</Badge>
        <h1 className="text-4xl font-heading font-extrabold text-[#F4F7F4]">
          Privacy Policy
        </h1>
        <p className="text-xs font-mono text-[#929B9E]">
          Effective Date: January 1, 2025 • Last Updated: December 29, 2026
        </p>
      </div>

      <div className="prose prose-invert max-w-none text-[#929B9E] text-xs sm:text-sm leading-relaxed space-y-6">
        <section className="space-y-3">
          <h2 className="text-lg font-heading font-bold text-[#F4F7F4]">1. Information We Collect</h2>
          <p>
            ZenX Security collects information voluntarily submitted by visitors through our contact forms, assessment scoping forms, course registration forms, and direct email communications. Depending on the form you submit, this information includes:
          </p>
          <ul className="list-disc list-inside space-y-1 text-xs">
            <li>Contact &amp; identity details: full name, business email address, and optional phone / WhatsApp number;</li>
            <li>Organization details: company or startup name and technical background (for Zen Academy registrations);</li>
            <li>Engagement &amp; scoping details: service required, assessment type, preferred timeline or test window, optional estimated/target budget range, target domains or hostnames, optional permitted IP addresses/CIDRs, optional excluded systems, detailed technical scope descriptions, and optional free-text notes or operational constraints;</li>
            <li>Authorization &amp; consent records: confirmations that you own or hold verified written authorization for listed systems and agree to this Privacy Policy.</li>
          </ul>
          <p>
            <strong>WhatsApp Direct Messaging:</strong> Our site also offers an optional floating chat button and direct link to WhatsApp (<code className="text-[#35D49A]">wa.me</code>). No visitor message is transmitted to WhatsApp automatically. If you choose to click through and start a WhatsApp chat, your message is sent directly via WhatsApp (Meta Platforms) and is governed by WhatsApp&apos;s own privacy policy. ZenX Security does not automatically copy or retain WhatsApp chat messages in the website database.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-heading font-bold text-[#F4F7F4]">2. How We Use Submitted Information</h2>
          <p>
            We use the information we collect solely to:
          </p>
          <ul className="list-disc list-inside space-y-1 text-xs">
            <li>Review and respond to service inquiries and scoping requests;</li>
            <li>Coordinate Mutual Non-Disclosure Agreements (NDAs) and Rules of Engagement (RoE);</li>
            <li>Deliver scheduled training and cohort communications for Zen Academy;</li>
            <li>Maintain internal business records and client communications.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-heading font-bold text-[#F4F7F4]">3. Strict Confidentiality of Assessment Data</h2>
          <p>
            All technical assessment deliverables, vulnerability registers, architectural details, and proof-of-concept evidence generated during security engagements are classified as strict confidential client property. ZenX Security never sells, licenses, or shares client scoping data or assessment findings with third parties.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-heading font-bold text-[#F4F7F4]">4. Data Retention &amp; Security</h2>
          <p>
            We implement administrative, technical, and physical safeguards designed to protect submitted data against unauthorized access, loss, or alteration. Form submissions are encrypted in transit via TLS 1.3 and stored in secured database environments protected by Row Level Security (RLS).
          </p>
          <ul className="list-disc list-inside space-y-1 text-xs">
            <li><strong>General Enquiries &amp; Course Registrations:</strong> Retained for up to 24 months from the last correspondence to follow up on requests, or deleted sooner upon request.</li>
            <li><strong>Assessment Scoping Requests (Domains, IPs, Scope &amp; Notes):</strong> Retained while scoping is active and for up to 90 days after an unengaged proposal closes. For completed engagements, sensitive technical data is retained only for the duration specified in the signed Mutual NDA/agreement (typically 30 days post-closure to support retesting), unless longer retention is required by law.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-heading font-bold text-[#F4F7F4]">5. Contact Us Regarding Your Data</h2>
          <p>
            If you wish to request access, review, correction, or deletion of <strong>any</strong> submitted information—including your contact details, organization name, target domains, IP addresses, technical scope descriptions, assessment requests, or notes—please email <a href={`mailto:${businessEmail}`} className="text-[#B7FF3C] underline">{businessEmail}</a>. We acknowledge verified requests within 3 business days and complete deletion or updates within 15 business days, confirming once removed from our active records.
          </p>
        </section>
      </div>
    </div>
  );
}
