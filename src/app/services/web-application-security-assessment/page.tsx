import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileCheck2,
  KeyRound,
  Lock,
  Mail,
  Shield,
  ShieldAlert,
  Ban,
  Layers,
  AlertTriangle,
  ClipboardCheck,
  FileText,
  Scale,
} from 'lucide-react';
import { Badge } from '@/components/Badge';
import { WebAppSecurityIllustration } from '@/components/services/WebAppSecurityIllustration';
import { FaqAccordion, type FaqItem } from '@/components/services/FaqAccordion';
import { WebAppAssessmentEnquiryForm } from '@/components/services/WebAppAssessmentEnquiryForm';

export const metadata: Metadata = {
  title: 'Web Application Security Assessment | ZenX Security',
  description:
    'ZenX Security provides authorized web application security assessments, vulnerability validation, application security testing and remediation reporting for businesses.',
  alternates: {
    canonical: 'https://zenxsecurity.in/services/web-application-security-assessment',
  },
  openGraph: {
    title: 'Web Application Security Assessment | ZenX Security',
    description:
      'Authorized web application security assessments, technical validation, and actionable remediation reporting.',
    url: 'https://zenxsecurity.in/services/web-application-security-assessment',
    type: 'website',
  },
};

const SERVICE_COMPONENTS = [
  {
    title: 'Authentication & Session Security',
    desc: 'Review login flows, password reset paths, MFA enforcement, cookie flags, session invalidation, and token handling for weaknesses that could enable account takeover.',
    icon: KeyRound,
  },
  {
    title: 'Authorization & Access Control',
    desc: 'Verify server-side role boundaries, multi-tenant isolation, and object-level permission checks to help ensure users cannot access data or actions outside their role.',
    icon: Lock,
  },
  {
    title: 'Application & API Security',
    desc: 'Assess agreed web workflows and API endpoints for input validation gaps, injection risks, cross-site scripting (XSS), misconfigurations, and unsafe business logic.',
    icon: Layers,
  },
  {
    title: 'Vulnerability Validation & Reporting',
    desc: 'Manually validate findings using safe, non-destructive methods to remove false positives, classify severity, and deliver clear remediation guidance.',
    icon: ShieldAlert,
  },
];

const INCLUDED_SCOPE = [
  'One web application.',
  'One approved staging environment.',
  'Up to two agreed user roles.',
  'Up to 8–10 agreed application workflows.',
  'Up to 10 agreed API endpoints, provided API testing is appropriate and included in the final scope.',
  'Authentication and session review.',
  'Authorization and access-control review.',
  'Applicable OWASP-aligned security checks.',
  'Technical findings and remediation recommendations.',
];

const METHODOLOGY_STAGES = [
  {
    num: '01',
    title: 'Discovery & Scoping',
    desc: 'Understand the application, assets, requirements and objectives.',
  },
  {
    num: '02',
    title: 'Authorization',
    desc: 'Confirm written authorization, scope, exclusions and rules of engagement.',
  },
  {
    num: '03',
    title: 'Application Assessment',
    desc: 'Conduct agreed manual and automated security checks.',
  },
  {
    num: '04',
    title: 'Validation',
    desc: 'Validate findings using safe and non-destructive methods.',
  },
  {
    num: '05',
    title: 'Reporting',
    desc: 'Prepare a professional executive and technical assessment report.',
  },
  {
    num: '06',
    title: 'Remediation & Retesting',
    desc: 'Provide recommendations and conduct the agreed limited retest.',
  },
];

const DELIVERABLES = [
  {
    title: 'Executive Summary',
    desc: 'A plain-language overview of overall risk posture, key findings, and business priorities written for founders, executives, and non-technical stakeholders.',
  },
  {
    title: 'Technical Vulnerability Report',
    desc: 'Detailed finding records including affected endpoints, prerequisites, step-by-step reproduction notes, and supporting evidence from the agreed scope.',
  },
  {
    title: 'Severity and Risk Classification',
    desc: 'Consistent severity ratings explaining realistic likelihood and impact so teams can address the highest-priority issues first.',
  },
  {
    title: 'Remediation Recommendations',
    desc: 'Practical, developer-ready fixes and configuration guidance explaining how to resolve root causes rather than surface symptoms.',
  },
  {
    title: 'Retesting Summary',
    desc: 'A concise verification update documenting the status of agreed remediated findings following the scheduled limited retest window.',
  },
];

const CLIENT_REQUIREMENTS = [
  'Confirmation of ownership or testing authorization.',
  'Written permission to test.',
  'Approved test environment.',
  'Agreed application URLs.',
  'Test accounts and access levels.',
  'Testing window.',
  'Emergency contact.',
  'Technical requirements and exclusions.',
];

const EXCLUSIONS = [
  'Denial-of-service and stress testing.',
  'Phishing and social engineering.',
  'Physical security.',
  'Mobile application testing.',
  'Source-code review.',
  'Unapproved third-party testing.',
  'Destructive testing.',
  'Cloud infrastructure testing unless separately scoped.',
];

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is a web application security assessment?',
    answer:
      'It is a structured, authorized review of a web application aimed at identifying security weaknesses, evaluating existing controls such as authentication and access control, validating real risks safely, and providing actionable remediation guidance.',
  },
  {
    question: 'Is it the same as a penetration test?',
    answer:
      'They overlap closely, but a web application security assessment emphasizes balanced control evaluation, safe validation, and prioritized remediation within an agreed scope rather than aggressive post-exploitation or red-team simulation. The exact depth depends on the mutually agreed Rules of Engagement.',
  },
  {
    question: 'How long does an assessment take?',
    answer:
      'For the standard scope described on this page, estimated delivery is 5–7 working days. That timeline begins only after scope approval, written authorization, payment arrangements, and required test access have been confirmed.',
  },
  {
    question: 'Will the assessment affect production?',
    answer:
      'Testing is recommended against an approved staging environment rather than production whenever possible. We use safe, non-destructive validation methods, avoid denial-of-service testing, and pause immediately if any unexpected operational risk is observed.',
  },
  {
    question: 'What does the final report contain?',
    answer:
      'The deliverable includes an Executive Summary, Technical Vulnerability Report with reproduction details and evidence, Severity and Risk Classification, actionable Remediation Recommendations, and a Retesting Summary for the agreed limited retest.',
  },
  {
    question: 'Do you provide remediation support?',
    answer:
      'Yes. Findings include practical remediation guidance tailored to developers, and we answer clarifying questions about the reported issues. An agreed limited retest is included to verify patches for remediated findings.',
  },
  {
    question: 'Can you assess APIs?',
    answer:
      'Yes. The standard scope can include up to 10 agreed API endpoints when API testing is appropriate and confirmed in the final scope. Larger API surfaces or standalone API engagements are scoped separately.',
  },
  {
    question: 'What authorization is required?',
    answer:
      'Explicit legal ownership or verified written authorization from the system owner is mandatory before any testing begins. We never initiate testing automatically after receiving an enquiry form.',
  },
  {
    question: 'How is pricing determined?',
    answer:
      'Pricing is quoted individually after reviewing your application complexity, number of user roles, workflows, API endpoints, environments, and testing objectives. Submit an enquiry for a custom quotation.',
  },
  {
    question: 'Can international clients engage ZenX Security?',
    answer:
      'Yes. Remote web application security assessments can be coordinated across time zones with international businesses, subject to written authorization, agreed testing windows, and clear communication channels.',
  },
];

export default function WebApplicationSecurityAssessmentPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Background Subtle Grid */}
      <div className="fixed inset-0 bg-grid-cyber opacity-20 pointer-events-none" aria-hidden="true" />

      {/* 1. HERO SECTION */}
      <section className="relative pt-14 pb-20 lg:pt-20 lg:pb-24 border-b border-[#242B2E]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2">
                <Badge variant="emerald" dot>
                  ZENX SECURITY | APPLICATION SECURITY
                </Badge>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight text-[#F4F7F4] leading-[1.08]">
                Your Application.
                <br />
                <span className="text-[#35D49A]">Tested Beyond the Surface.</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-[#929B9E] max-w-xl leading-relaxed">
                Identify potential security weaknesses in your web application through structured, authorized security testing, technical validation and actionable remediation guidance.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <a
                  href="#request-assessment"
                  className="btn-primary text-xs sm:text-sm py-3 px-6 justify-center font-mono uppercase tracking-wider font-bold"
                >
                  Request an Assessment
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#methodology"
                  className="btn-secondary text-xs sm:text-sm py-3 px-6 justify-center"
                >
                  Explore Our Methodology
                </a>
              </div>

              <p className="text-xs font-mono text-[#5A6468]">
                Led by Xerot · We find what others miss. · Written authorization mandatory.
              </p>
            </div>

            <div className="lg:col-span-5">
              <WebAppSecurityIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICE OVERVIEW */}
      <section className="relative py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <Badge variant="lime">SERVICE OVERVIEW</Badge>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#F4F7F4]">
              A Practical Security Assessment for Your Web Application
            </h2>
            <p className="text-sm sm:text-base text-[#929B9E] leading-relaxed">
              ZenX Security provides scoped web application security assessments designed to help businesses understand vulnerabilities, evaluate security controls and prioritize remediation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICE_COMPONENTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="cyber-card rounded-2xl p-6 space-y-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#101418] border border-[#242B2E] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#35D49A]" />
                  </div>
                  <h3 className="font-heading font-bold text-base text-[#F4F7F4] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#929B9E] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ASSESSMENT SCOPE */}
      <section className="relative py-16 lg:py-20 bg-[#101418]/70 border-y border-[#242B2E]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#14191C] border border-[#35D49A]/30 p-7 sm:p-10 space-y-6 shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#242B2E] pb-5">
              <div className="space-y-1.5">
                <Badge variant="emerald">INCLUDED SCOPE</Badge>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F4F7F4]">
                  ZenX Web Application Security Assessment
                </h2>
              </div>
              <div className="text-xs font-mono px-3 py-1.5 rounded-lg bg-[#101418] border border-[#242B2E] text-[#B7FF3C] shrink-0">
                Standard Baseline Package
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-sm">
              {INCLUDED_SCOPE.map((scopeItem) => (
                <div
                  key={scopeItem}
                  className="flex items-start gap-2.5 p-3 rounded-lg bg-[#101418] border border-[#242B2E]/80"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#35D49A] shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-[#F4F7F4] leading-snug">
                    {scopeItem}
                  </span>
                </div>
              ))}
            </div>

            <p className="text-xs text-[#929B9E] border-t border-[#242B2E] pt-4 leading-relaxed">
              The precise scope—including target URLs, user roles, workflows, API endpoints, exclusions, and testing windows—is formally reviewed and finalized in writing before any engagement begins.
            </p>
          </div>
        </div>
      </section>

      {/* 4. ASSESSMENT METHODOLOGY */}
      <section id="methodology" className="relative py-20 lg:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <Badge variant="lime">METHODOLOGY</Badge>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#F4F7F4]">
              Six-Stage Assessment Process
            </h2>
            <p className="text-sm sm:text-base text-[#929B9E] leading-relaxed">
              A disciplined, transparent workflow prioritizing safety, technical rigor, and practical outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {METHODOLOGY_STAGES.map((stage) => (
              <div
                key={stage.num}
                className="rounded-xl bg-[#14191C] border border-[#242B2E] hover:border-[#35D49A]/50 p-6 space-y-3 transition-colors group"
              >
                <div className="font-mono text-xs font-bold text-[#35D49A] tracking-wider">
                  STAGE {stage.num}
                </div>
                <h3 className="text-lg font-heading font-bold text-[#F4F7F4] group-hover:text-[#B7FF3C] transition-colors">
                  {stage.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#929B9E] leading-relaxed">
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DELIVERABLES & REPORT PREVIEW */}
      <section className="relative py-16 lg:py-24 bg-[#101418]/70 border-y border-[#242B2E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <Badge variant="emerald">DELIVERABLES</Badge>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#F4F7F4]">
              Actionable Documentation for Teams &amp; Leadership
            </h2>
            <p className="text-sm sm:text-base text-[#929B9E] leading-relaxed">
              Every deliverable is structured to be clear to both engineering teams fixing issues and business owners making risk decisions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DELIVERABLES.map((item, idx) => (
              <div
                key={item.title}
                className="cyber-card rounded-xl p-6 space-y-3"
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <FileText className="w-4 h-4 text-[#B7FF3C]" />
                  <span className="text-[#5A6468]">0{idx + 1}</span>
                </div>
                <h3 className="font-heading font-bold text-base text-[#F4F7F4]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#929B9E] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}

            {/* Report Preview Card */}
            <div className="rounded-xl bg-gradient-to-br from-[#14191C] to-[#0C1013] border border-[#35D49A]/40 p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded bg-[#FF8E3C]/10 border border-[#FF8E3C]/30 text-[#FF8E3C]">
                  <AlertTriangle className="w-3 h-3" />
                  Lab Demonstration Only
                </div>
                <h3 className="font-heading font-bold text-base text-[#F4F7F4]">
                  Sample Report Preview
                </h3>
                <p className="text-xs text-[#929B9E] leading-relaxed">
                  Review our standardized formatting—using fictional controlled-lab data, not a real client engagement—before deciding to scope an assessment.
                </p>
              </div>
              <Link
                href="/sample-report"
                className="btn-secondary text-xs py-2.5 px-4 font-mono justify-center"
              >
                <FileCheck2 className="w-4 h-4 text-[#35D49A]" />
                Inspect Sample Report
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TIMELINE & COMMERCIAL INFORMATION */}
      <section className="relative py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="rounded-2xl bg-[#14191C] border border-[#242B2E] p-8 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-[#101418] border border-[#242B2E] flex items-center justify-center">
                <Clock className="w-5 h-5 text-[#35D49A]" />
              </div>
              <Badge variant="emerald">ESTIMATED TIMELINE</Badge>
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#F4F7F4]">
                5–7 Working Days
              </h2>
              <p className="text-xs sm:text-sm text-[#929B9E] leading-relaxed">
                The timeline begins after scope approval, written authorization, payment arrangements and required access have been confirmed.
              </p>
            </div>

            <div className="rounded-2xl bg-[#14191C] border border-[#B7FF3C]/30 p-8 space-y-4">
              <div className="w-11 h-11 rounded-xl bg-[#101418] border border-[#242B2E] flex items-center justify-center">
                <Scale className="w-5 h-5 text-[#B7FF3C]" />
              </div>
              <Badge variant="lime">COMMERCIAL INFORMATION</Badge>
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#F4F7F4]">
                Request a Custom Quotation
              </h2>
              <p className="text-xs sm:text-sm text-[#929B9E] leading-relaxed">
                An indicative starting price can be discussed privately after your application and scope have been evaluated. Complex applications, additional user roles, multiple environments, and larger API surfaces require a separately scoped quotation.
              </p>
              <div className="pt-1">
                <a
                  href="#request-assessment"
                  className="text-xs font-mono font-semibold text-[#B7FF3C] hover:underline inline-flex items-center gap-1.5"
                >
                  Request a quotation <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CLIENT REQUIREMENTS & 8. EXCLUSIONS */}
      <section className="relative py-16 lg:py-24 bg-[#101418]/70 border-y border-[#242B2E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Client Requirements */}
            <div className="rounded-2xl bg-[#14191C] border border-[#242B2E] p-7 sm:p-8 space-y-5">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-[#35D49A] font-mono text-xs uppercase font-semibold">
                  <ClipboardCheck className="w-4 h-4" />
                  Client Requirements
                </div>
                <h2 className="text-2xl font-heading font-bold text-[#F4F7F4]">
                  What You Provide Before Testing
                </h2>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[#929B9E]">
                {CLIENT_REQUIREMENTS.map((req) => (
                  <li key={req} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#35D49A] shrink-0 mt-0.5" />
                    <span className="text-[#F4F7F4]">{req}</span>
                  </li>
                ))}
              </ul>

              <p className="text-xs text-[#929B9E] border-t border-[#242B2E] pt-4 leading-relaxed">
                ZenX Security will <strong className="text-[#F4F7F4]">never</strong> start testing automatically after receiving an enquiry. All prerequisites must be confirmed in writing first.
              </p>
            </div>

            {/* Exclusions */}
            <div className="rounded-2xl bg-[#14191C] border border-[#242B2E] p-7 sm:p-8 space-y-5">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-[#FF5F65] font-mono text-xs uppercase font-semibold">
                  <Ban className="w-4 h-4" />
                  Out of Scope
                </div>
                <h2 className="text-2xl font-heading font-bold text-[#F4F7F4]">
                  Standard Exclusions
                </h2>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[#929B9E]">
                {EXCLUSIONS.map((ex) => (
                  <li key={ex} className="flex items-start gap-2.5">
                    <Ban className="w-4 h-4 text-[#FF5F65] shrink-0 mt-0.5" />
                    <span>{ex}</span>
                  </li>
                ))}
              </ul>

              <p className="text-xs text-[#929B9E] border-t border-[#242B2E] pt-4 leading-relaxed">
                Need mobile testing, cloud configuration review, or additional scope? Mention it in your enquiry for a separate scoping discussion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ SECTION */}
      <section className="relative py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <Badge variant="emerald">FAQ</Badge>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#F4F7F4]">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-[#929B9E]">
              Clear, accurate answers about scope, authorization, timelines, and deliverables.
            </p>
          </div>

          <FaqAccordion items={FAQ_ITEMS} />
        </div>
      </section>

      {/* 10. REQUEST AN ASSESSMENT FORM */}
      <section
        id="request-assessment"
        className="relative py-20 lg:py-24 bg-[#101418]/70 border-y border-[#242B2E] scroll-mt-20"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-3">
            <Badge variant="lime">ENQUIRY FORM</Badge>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#F4F7F4]">
              Request a Web Application Security Assessment
            </h2>
            <p className="text-sm text-[#929B9E] max-w-2xl mx-auto leading-relaxed">
              Share non-sensitive details about your application to prepare an enquiry email for{' '}
              <a
                href="mailto:xerot_c@zenxsecurity.in"
                className="font-mono text-[#35D49A] hover:underline"
              >
                xerot_c@zenxsecurity.in
              </a>
              .
            </p>
          </div>

          <div className="rounded-2xl bg-[#14191C] border border-[#242B2E] p-6 sm:p-10 shadow-2xl">
            <WebAppAssessmentEnquiryForm />
          </div>
        </div>
      </section>

      {/* 11. SECURITY AND LEGAL REQUIREMENTS */}
      <section className="relative py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#14191C] border-l-4 border-l-[#35D49A] border-y border-r border-[#242B2E] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#35D49A] font-semibold">
              <Shield className="w-4 h-4" />
              Security &amp; Legal Requirements
            </div>
            <p className="text-sm sm:text-base font-semibold text-[#F4F7F4] leading-relaxed">
              &ldquo;All security assessments are performed only with explicit written authorization and within mutually agreed testing boundaries.&rdquo;
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs text-[#929B9E]">
              {[
                'No unauthorized testing.',
                'No guarantee of complete security.',
                'Scope changes require written approval.',
                'Client evidence is handled confidentially.',
                'Testing may be paused if unexpected operational risk occurs.',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#35D49A] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. FINAL CTA */}
      <section className="relative py-20 border-t border-[#242B2E] bg-gradient-to-b from-[#080A0C] to-[#101418]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <Badge variant="emerald">NEXT STEP</Badge>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#F4F7F4]">
            Ready to Understand Your Application&apos;s Security?
          </h2>
          <p className="text-sm sm:text-base text-[#929B9E] max-w-xl mx-auto leading-relaxed">
            Start with a conversation about your application, security objectives and assessment requirements.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#request-assessment"
              className="btn-primary text-xs sm:text-sm py-3 px-7 font-mono uppercase tracking-wider font-bold w-full sm:w-auto justify-center"
            >
              Request a Security Assessment
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="mailto:xerot_c@zenxsecurity.in"
              className="btn-secondary text-xs sm:text-sm py-3 px-7 w-full sm:w-auto justify-center"
            >
              <Mail className="w-4 h-4 text-[#35D49A]" />
              Email ZenX Security
            </a>
          </div>

          <div className="pt-2 text-xs font-mono text-[#929B9E] flex flex-wrap items-center justify-center gap-3">
            <a href="mailto:xerot_c@zenxsecurity.in" className="text-[#35D49A] hover:underline">
              xerot_c@zenxsecurity.in
            </a>
            <span>·</span>
            <a href="https://zenxsecurity.in" className="hover:text-[#F4F7F4] transition-colors">
              https://zenxsecurity.in
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
