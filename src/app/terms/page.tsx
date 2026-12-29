import React from 'react';
import { Badge } from '@/components/Badge';

export const metadata = {
  title: 'Terms of Service | ZenX Security',
  description: 'Terms of Service, Rules of Engagement, and Authorization Policies for ZenX Security.',
};

export default function TermsPage() {
  return (
    <div className="py-16 sm:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-4">
        <Badge variant="lime">LEGAL & CODE OF CONDUCT</Badge>
        <h1 className="text-4xl font-heading font-extrabold text-[#F4F7F4]">
          Terms of Service & Rules of Engagement
        </h1>
        <p className="text-xs font-mono text-[#929B9E]">
          Effective Date: January 1, 2025 • Governing Law: Standard Commercial Practices
        </p>
      </div>

      <div className="prose prose-invert max-w-none text-[#929B9E] text-xs sm:text-sm leading-relaxed space-y-6">
        <section className="space-y-3">
          <h2 className="text-lg font-heading font-bold text-[#F4F7F4]">1. Acceptance of Terms</h2>
          <p>
            By accessing this website, requesting a security assessment, enrolling in Zen Academy, or engaging ZenX Security for technical services, you agree to be bound by these Terms of Service. If you do not agree with any portion of these terms, you must discontinue use immediately.
          </p>
        </section>

        <section className="space-y-3 p-4 rounded-xl bg-[#14191C] border border-[#B7FF3C]/30 text-xs">
          <h2 className="text-sm font-heading font-bold text-[#B7FF3C] uppercase">
            2. Mandatory Authorization for Security Testing &amp; Technical Work
          </h2>
          <p className="text-[#F4F7F4] leading-relaxed">
            ZenX Security performs offensive security evaluations, penetration testing, exposure analysis, remote technical assistance, workstation troubleshooting, and website/DNS/hosting maintenance strictly on systems, devices, web applications, and network infrastructure for which the client has explicit legal ownership or verified written authorization. ZenX Security strictly refuses and refrains from accessing or modifying third-party systems without demonstrable authorization.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-heading font-bold text-[#F4F7F4]">3. Rules of Engagement (RoE) & Scope</h2>
          <p>
            Prior to the execution of any security assessment:
          </p>
          <ul className="list-disc list-inside space-y-1 text-xs">
            <li>A written Rules of Engagement document defining permitted IP addresses, domains, test windows, and excluded systems must be formally signed by both parties;</li>
            <li>Emergency contact channels must be designated for real-time notification;</li>
            <li>Testing procedures are conducted using controlled methodologies designed to prevent service disruption (DoS).</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-heading font-bold text-[#F4F7F4]">4. Educational Lab Projects vs. Client Engagements</h2>
          <p>
            Projects and demonstrations published under &quot;ZenX Labs&quot; or the portfolio section are clearly labeled as <strong className="text-[#F4F7F4]">LAB PROJECT — EDUCATIONAL ENVIRONMENT</strong>. These materials represent research conducted in containerized sandbox environments or against deliberately vulnerable applications and do not represent client-specific data or vulnerabilities.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-heading font-bold text-[#F4F7F4]">5. No Guarantee of Total Security</h2>
          <p>
            Security assessments represent a point-in-time evaluation of scoped assets against known vulnerability classes and attack techniques. While ZenX Security applies rigorous methodologies aligned with OWASP and industry best practices, no security assessment can guarantee the complete absence of undiscovered vulnerabilities or future security flaws.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-heading font-bold text-[#F4F7F4]">6. Prohibition of Malicious Activity</h2>
          <p>
            ZenX Security strictly adheres to responsible cybersecurity ethics. We never provide assistance for unauthorized computer access, credential theft, malware distribution, harassment, or destructive attacks. Inquiries requesting unlawful actions are immediately rejected.
          </p>
        </section>
      </div>
    </div>
  );
}
