import React from 'react';
import Link from 'next/link';
import { Badge } from '@/components/Badge';
import { Globe, ArrowRight, Shield, CheckCircle2, Lock, Layers, Code2, AlertCircle } from 'lucide-react';

export const metadata = {
  title: 'Web Application Security',
  description: 'Make your web applications more resilient. OWASP-aligned security reviews, API inspection, authentication verification, and access control testing.',
};

export default function WebApplicationSecurityPage() {
  const commonRisks = [
    {
      title: 'Broken Access Control',
      desc: 'Users acting outside their permitted scope. For example, modifying a record ID in a URL to view or delete another customer’s private records.',
      category: 'OWASP A01',
    },
    {
      title: 'Injection Flaws (SQLi / Command)',
      desc: 'Untrusted user input passed directly into database queries or system commands, allowing attackers to extract data or execute arbitrary server actions.',
      category: 'OWASP A03',
    },
    {
      title: 'Authentication Weaknesses',
      desc: 'Flawed credential verification, weak password reset mechanisms, lack of multi-factor enforcement, or improper session invalidation.',
      category: 'OWASP A07',
    },
    {
      title: 'Security Misconfiguration',
      desc: 'Default admin credentials, verbose error stack traces showing internal code paths, open cloud buckets, or missing HTTP security headers.',
      category: 'OWASP A05',
    },
    {
      title: 'Cross-Site Scripting (XSS)',
      desc: 'Injecting malicious scripts into innocent web pages, enabling attackers to hijack cookies, steal session tokens, or deface websites.',
      category: 'OWASP A03',
    },
    {
      title: 'Insecure APIs (BOLA / Mass Assignment)',
      desc: 'REST or GraphQL endpoints that do not validate object-level permissions, permitting parameter tampering and excessive data exposure.',
      category: 'API Top 10',
    },
    {
      title: 'Sensitive Information Exposure',
      desc: 'Unencrypted storage or transmission of personal data (PII), secrets exposed in frontend bundles, or unmasked credit card details.',
      category: 'OWASP A02',
    },
  ];

  return (
    <div className="py-16 sm:py-24 space-y-20">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-6">
          <Badge variant="lime">APPLICATION DEFENSE & AUDITING</Badge>
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-[#F4F7F4] leading-[1.15]">
            Make Your Web Applications More Resilient.
          </h1>
          <p className="text-base sm:text-lg text-[#929B9E] leading-relaxed">
            Modern web applications handle critical business logic and sensitive customer data. ZenX Security performs exhaustive, OWASP-aligned reviews to uncover flaws before adversaries can exploit them.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/assessment?service=Web%20Application%20Penetration%20Testing"
              className="btn-primary text-xs py-3 px-6 font-mono uppercase tracking-wider font-bold"
            >
              Request a Web Security Review
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/sample-report" className="btn-secondary text-xs py-3 px-5">
              Inspect Lab Sample Report
            </Link>
          </div>
        </div>
      </section>

      {/* Layered Security Architecture Illustration */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#14191C] border border-[#242B2E] p-8 sm:p-12 space-y-8">
          <div className="max-w-2xl space-y-2">
            <Badge variant="emerald">DEFENSE IN DEPTH</Badge>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F4F7F4]">
              Layers of Web Application Security We Inspect
            </h2>
            <p className="text-xs sm:text-sm text-[#929B9E]">
              We evaluate every tier of modern web architectures—from user edge to backend persistence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 font-mono text-xs">
            <div className="p-5 rounded-xl bg-[#101418] border border-[#242B2E] space-y-3">
              <div className="text-[#B7FF3C] font-bold text-sm">01. Edge & Transport</div>
              <p className="text-[#929B9E] text-[11px] leading-relaxed">
                HTTPS/TLS 1.3 enforcement, Content-Security-Policy (CSP), HSTS, CORS configuration, and WAF rule efficacy.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#101418] border border-[#242B2E] space-y-3">
              <div className="text-[#35D49A] font-bold text-sm">02. Auth & Sessions</div>
              <p className="text-[#929B9E] text-[11px] leading-relaxed">
                Multi-factor authentication (MFA), JWT signing algorithms, session fixation, token entropy, and password recovery.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#101418] border border-[#242B2E] space-y-3">
              <div className="text-[#B7FF3C] font-bold text-sm">03. Logic & APIs</div>
              <p className="text-[#929B9E] text-[11px] leading-relaxed">
                Role-based access control (RBAC), multi-tenant isolation, IDOR/BOLA detection, rate limits, and GraphQL introspection.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#101418] border border-[#242B2E] space-y-3">
              <div className="text-[#FF5F65] font-bold text-sm">04. Data & Software</div>
              <p className="text-[#929B9E] text-[11px] leading-relaxed">
                Input sanitization, parameterized queries, open-source dependency (SCA) CVEs, and storage encryption.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Common Risk Areas */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2">
          <Badge variant="lime">VULNERABILITY TAXONOMY</Badge>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F4F7F4]">
            Common Risk Areas
          </h2>
          <p className="text-xs sm:text-sm text-[#929B9E] max-w-xl leading-relaxed">
            Illustrative categories of technical flaws we frequently identify and assist developers in patching.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {commonRisks.map((risk) => (
            <div
              key={risk.title}
              className="cyber-card rounded-xl p-6 space-y-3"
            >
              <div className="flex items-center justify-between text-xs font-mono">
                <Badge variant="outline">{risk.category}</Badge>
              </div>
              <h3 className="font-heading font-bold text-base text-[#F4F7F4]">
                {risk.title}
              </h3>
              <p className="text-xs text-[#929B9E] leading-relaxed">
                {risk.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Dedicated Website Security & Hardening Section */}
      <section id="website-hardening" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="rounded-2xl bg-[#14191C] border border-[#242B2E] p-8 sm:p-10 space-y-6">
          <div className="space-y-2">
            <Badge variant="emerald">DEFENSIVE CONFIGURATION</Badge>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F4F7F4]">
              Website Security &amp; Hardening
            </h2>
            <p className="text-sm text-[#929B9E] max-w-3xl leading-relaxed">
              Beyond testing, we help website owners harden live configurations, enforce modern HTTP security headers, tighten admin access controls, maintain software hygiene, and verify backup practices.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs text-[#929B9E]">
            {[
              'HTTP Security Headers (CSP, HSTS, X-Frame-Options, Referrer-Policy)',
              'TLS 1.3 enforcement & secure cookie attributes (HttpOnly, SameSite, Secure)',
              'Admin panel protection, MFA enforcement, and least-privilege access',
              'Software, plugin, and dependency patching hygiene',
              '3-2-1 backup verification and basic recovery readiness',
              'Removing verbose server banners, debug endpoints, and source maps',
            ].map((item) => (
              <div key={item} className="flex items-start gap-2 p-3 rounded-lg bg-[#101418] border border-[#242B2E]">
                <CheckCircle2 className="w-4 h-4 text-[#35D49A] flex-shrink-0 mt-0.5" />
                <span className="text-[#F4F7F4]">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-r from-[#14191C] to-[#101418] border border-[#242B2E] p-8 sm:p-12 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F4F7F4]">
            Secure Your Web Application Before Launch
          </h2>
          <p className="text-xs sm:text-sm text-[#929B9E] max-w-md mx-auto leading-relaxed">
            Protect your customer trust and verify your defenses with an authorized, professional web application penetration test.
          </p>
          <div className="pt-2">
            <Link
              href="/assessment?service=Web%20Application%20Penetration%20Testing"
              className="btn-primary text-xs py-3 px-8 font-mono uppercase font-bold"
            >
              Request a Web Security Review
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
