import React from 'react';
import Link from 'next/link';
import { Badge } from '@/components/Badge';
import { ShieldAlert, CheckCircle2, ArrowRight, FileText, Lock, AlertTriangle, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Penetration Testing Services',
  description: 'Understand your attack surface before someone else does. Scoped, permission-based penetration testing across web applications, APIs, and networks.',
};

export default function PenetrationTestingPage() {
  const testingCategories = [
    { title: 'Web Application Testing', desc: 'In-depth assessment of web portals, SPAs, and server-rendered applications for OWASP Top 10 flaws.' },
    { title: 'API Security Testing', desc: 'REST, GraphQL, and microservice endpoint analysis focusing on BOLA/IDOR, broken authentication, and rate limiting.' },
    { title: 'Authentication & Access Control', desc: 'Rigorous review of session management, JWT handling, password policies, and multi-tenant authorization barriers.' },
    { title: 'Network Security Assessment', desc: 'External perimeter and internal reachable service discovery, open port analysis, and firewall configuration review.' },
    { title: 'Configuration Review', desc: 'Auditing server banners, default credentials, exposed management panels, and transport layer security.' },
    { title: 'Vulnerability Verification', desc: 'Distinguishing true positive business risks from automated false positives through manual exploitation.' },
    { title: 'Security Validation', desc: 'Validating defensive controls, logging thresholds, and verifying effectiveness of deployed web application firewalls (WAF).' }
  ];

  const methodologyPhases = [
    {
      phase: 'Phase 01',
      title: 'Discovery & Scope',
      desc: 'Understand the client’s systems, objectives, boundaries, and testing requirements.',
    },
    {
      phase: 'Phase 02',
      title: 'Authorization',
      desc: 'Confirm written permission, scope, testing windows, and rules of engagement.',
    },
    {
      phase: 'Phase 03',
      title: 'Assessment',
      desc: 'Perform agreed security testing using appropriate manual and automated techniques.',
    },
    {
      phase: 'Phase 04',
      title: 'Validation',
      desc: 'Verify identified issues while minimizing impact on client systems.',
    },
    {
      phase: 'Phase 05',
      title: 'Reporting',
      desc: 'Document findings, evidence, severity, business impact, and affected assets.',
    },
    {
      phase: 'Phase 06',
      title: 'Remediation Guidance',
      desc: 'Provide actionable recommendations and, where agreed, retesting.',
    },
  ];

  const deliverables = [
    'Executive summary with high-level risk overview for leadership',
    'Technical findings register scored with CVSS v3.1 framework',
    'Risk prioritization matrix tailored to business impact',
    'High-fidelity proof-of-concept evidence and reproduction steps',
    'Actionable remediation recommendations with code/config examples',
    'Final assessment report in PDF format with executive debrief',
  ];

  return (
    <div className="py-16 sm:py-24 space-y-20">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-6">
          <Badge variant="lime">OFFENSIVE SECURITY CAPABILITY</Badge>
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-[#F4F7F4] leading-[1.15]">
            Understand Your Attack Surface Before Someone Else Does.
          </h1>
          <p className="text-base sm:text-lg text-[#929B9E] leading-relaxed">
            ZenX Security provides scoped, permission-based security testing designed to help organizations understand weaknesses in their systems and prioritize meaningful remediation.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/assessment?service=Penetration%20Testing"
              className="btn-primary text-xs py-3 px-6 font-mono uppercase tracking-wider font-bold"
            >
              Discuss a Security Assessment
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/sample-report" className="btn-secondary text-xs py-3 px-5">
              Inspect Sample Report
            </Link>
          </div>
        </div>
      </section>

      {/* Scope Disclaimer Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-4 rounded-xl bg-[#14191C] border border-[#242B2E] flex items-start sm:items-center gap-3 text-xs text-[#929B9E]">
          <AlertTriangle className="w-5 h-5 text-[#35D49A] flex-shrink-0 mt-0.5 sm:mt-0" />
          <div>
            <strong className="text-[#F4F7F4] font-medium">Scoping Notice:</strong> Testing techniques are customized to agreed parameters. Not every assessment includes every technique; actual procedures depend on client authorization, target architecture, and strict safety rules.
          </div>
        </div>
      </section>

      {/* Testing Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2">
          <Badge variant="emerald">ASSESSMENT DOMAINS</Badge>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F4F7F4]">
            Comprehensive Testing Categories
          </h2>
          <p className="text-xs sm:text-sm text-[#929B9E] max-w-xl">
            Methodical evaluation designed to detect exploitable vectors without impacting system uptime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testingCategories.map((cat) => (
            <div
              key={cat.title}
              className="cyber-card rounded-xl p-6 space-y-3"
            >
              <div className="w-9 h-9 rounded-lg bg-[#101418] border border-[#242B2E] flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-[#B7FF3C]" />
              </div>
              <h3 className="font-heading font-bold text-base text-[#F4F7F4]">
                {cat.title}
              </h3>
              <p className="text-xs text-[#929B9E] leading-relaxed">
                {cat.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6-Phase Methodology */}
      <section className="bg-[#101418] border-y border-[#242B2E] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <Badge variant="lime">THE ZENX WORKFLOW</Badge>
            <h2 className="text-3xl font-heading font-bold text-[#F4F7F4]">
              Six-Phase Penetration Testing Methodology
            </h2>
            <p className="text-xs sm:text-sm text-[#929B9E]">
              From scoping and legal sign-off to evidence validation and remediation retesting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {methodologyPhases.map((phase) => (
              <div
                key={phase.phase}
                className="rounded-xl bg-[#14191C] border border-[#242B2E] p-6 space-y-3 relative group hover:border-[#B7FF3C]/50 transition-colors"
              >
                <div className="font-mono text-xs font-bold text-[#B7FF3C]">
                  {phase.phase}
                </div>
                <h3 className="text-lg font-heading font-bold text-[#F4F7F4]">
                  {phase.title}
                </h3>
                <p className="text-xs text-[#929B9E] leading-relaxed">
                  {phase.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Vulnerability Assessment Section */}
      <section id="vulnerability-assessment" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="rounded-2xl bg-[#14191C] border border-[#242B2E] p-8 sm:p-10 space-y-4">
          <Badge variant="emerald">VULNERABILITY ASSESSMENT</Badge>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F4F7F4]">
            Vulnerability Assessment &amp; Risk Prioritization
          </h2>
          <p className="text-sm text-[#929B9E] max-w-3xl leading-relaxed">
            For teams needing structured visibility without full exploitation, ZenX Security performs scoped vulnerability assessments to identify known CVE exposures, configuration flaws, and hygiene gaps—prioritized by CVSS v3.1 severity and paired with practical remediation steps.
          </p>
        </div>
      </section>

      {/* Deliverables & Call To Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl bg-[#14191C] border border-[#242B2E] p-8 sm:p-12">
          <div className="lg:col-span-7 space-y-6">
            <Badge variant="lime">WHAT YOU RECEIVE</Badge>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F4F7F4]">
              Actionable Deliverables for Developers & Leaders
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#929B9E]">
              {deliverables.map((d, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#35D49A] flex-shrink-0 mt-0.5" />
                  <span className="text-[#F4F7F4]">{d}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 p-6 rounded-xl bg-[#101418] border border-[#242B2E] space-y-4 text-center">
            <FileText className="w-10 h-10 text-[#B7FF3C] mx-auto" />
            <h3 className="font-heading font-bold text-lg text-[#F4F7F4]">
              Discuss a Security Assessment
            </h3>
            <p className="text-xs text-[#929B9E] leading-relaxed">
              Submit your target perimeter parameters for a formal engagement proposal and Mutual Non-Disclosure Agreement.
            </p>
            <Link
              href="/assessment?service=Penetration%20Testing"
              className="btn-primary w-full text-xs py-3 font-mono uppercase font-bold"
            >
              Start Scoping Process
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
