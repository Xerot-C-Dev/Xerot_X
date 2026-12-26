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
          Effective Date: January 1, 2025 • Last Updated: Current Version
        </p>
      </div>

      <div className="prose prose-invert max-w-none text-[#929B9E] text-xs sm:text-sm leading-relaxed space-y-6">
        <section className="space-y-3">
          <h2 className="text-lg font-heading font-bold text-[#F4F7F4]">1. Information We Collect</h2>
          <p>
            ZenX Security collects information voluntarily submitted by visitors through our contact forms, assessment scoping forms, course registration forms, and direct email communications. This information typically includes your name, business email address, phone number, organization name, target domain names, and technical scope specifications.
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
          <h2 className="text-lg font-heading font-bold text-[#F4F7F4]">4. Data Retention & Security</h2>
          <p>
            We implement administrative, technical, and physical safeguards designed to protect submitted data against unauthorized access, loss, or alteration. Form submissions are encrypted in transit via TLS 1.3 and stored in secured database environments protected by Row Level Security (RLS).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-heading font-bold text-[#F4F7F4]">5. Contact Us Regarding Your Data</h2>
          <p>
            If you wish to request deletion, review, or correction of your submitted contact details, please contact us at <a href={`mailto:${businessEmail}`} className="text-[#B7FF3C] underline">{businessEmail}</a>.
          </p>
        </section>
      </div>
    </div>
  );
}
