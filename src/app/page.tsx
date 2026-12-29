import React from 'react';
import Link from 'next/link';
import {
  ShieldAlert,
  ArrowRight,
  Globe,
  Network,
  Search,
  Compass,
  Wrench,
  Lock,
  Terminal as TerminalIcon,
  BookOpen,
  FileCheck2,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { SecurityVisual } from '@/components/SecurityVisual';
import { InteractiveTerminal } from '@/components/InteractiveTerminal';
import { Badge } from '@/components/Badge';

export default function HomePage() {
  const capabilities = [
    { name: 'Web Application Security', icon: Globe },
    { name: 'Penetration Testing', icon: ShieldAlert },
    { name: 'Infrastructure Security', icon: Network },
    { name: 'Security Research', icon: TerminalIcon },
    { name: 'Cybersecurity Education', icon: BookOpen },
  ];

  const services = [
    {
      index: '01',
      title: 'Web Application Penetration Testing',
      desc: 'Assess web applications for OWASP Top 10 flaws, authentication issues, authorization flaws, insecure configurations, and business logic flaws within agreed scope.',
      icon: Globe,
      link: '/services/web-application-security',
      requestQuery: 'Web Application Penetration Testing',
    },
    {
      index: '02',
      title: 'Network Security Assessment',
      desc: 'Review network exposure, configurations, reachable services, and perimeter security weaknesses within an explicitly authorized environment.',
      icon: Network,
      link: '/services/network-security',
      requestQuery: 'Network Security Assessment',
    },
    {
      index: '03',
      title: 'Vulnerability Assessment',
      desc: 'Methodically identify, prioritize, document, and explain technical vulnerabilities, CVE exposures, and realistic remediation steps.',
      icon: Search,
      link: '/services/penetration-testing#vulnerability-assessment',
      requestQuery: 'Vulnerability Assessment',
    },
    {
      index: '04',
      title: 'Security Consulting & Advisory',
      desc: 'Help businesses understand their security risks, security practices, infrastructure architecture, and prioritized security roadmap.',
      icon: Compass,
      link: '/services/security-consulting',
      requestQuery: 'Security Consulting & Advisory',
    },
    {
      index: '05',
      title: 'Website Security & Hardening',
      desc: 'Improve website configurations, HTTP security headers, access controls, software hygiene, backup practices, and basic defensive security posture.',
      icon: Lock,
      link: '/services/web-application-security#website-hardening',
      requestQuery: 'Website Security & Hardening',
    },
    {
      index: '06',
      title: 'IT Support & Technical Services',
      desc: 'Provide legitimate technical support, operating system troubleshooting, workstation setup, configuration assistance, and basic digital infrastructure support.',
      icon: Wrench,
      link: '/services/it-support',
      requestQuery: 'IT Support & Technical Services',
    },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-grid-cyber opacity-35 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[28rem] bg-radial-fade pointer-events-none" />

      {/* 1. HERO SECTION */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2.5">
                <Badge variant="lime" dot>
                  INDEPENDENT CYBERSECURITY &amp; AUDIT
                </Badge>
                <span className="hidden sm:inline-block text-xs font-mono text-[#5A6468]">
                  // AUTHORIZED ASSESSMENTS ONLY
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-heading font-extrabold tracking-tight text-[#F4F7F4] leading-[1.08]">
                  Find the Weakness.{' '}
                  <br />
                  <span className="text-[#B7FF3C]">Fix It Before It Matters.</span>
                </h1>
                <p className="text-lg sm:text-xl font-medium text-[#F4F7F4]/80">
                  Your Digital World. Secured by Design.
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#929B9E] max-w-xl leading-relaxed">
                ZenX Security helps organizations identify vulnerabilities, understand their security risks, and strengthen their digital infrastructure through responsible security testing, technical expertise, and practical security solutions.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <Link
                  href="/assessment"
                  className="btn-primary text-xs sm:text-sm py-3.5 px-6 justify-center font-mono uppercase tracking-wider font-bold"
                >
                  Request a Security Assessment
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="btn-secondary text-xs sm:text-sm py-3.5 px-5 justify-center font-medium"
                >
                  Explore Our Services
                </Link>
              </div>

              {/* Standards & Assurance Bar */}
              <div className="pt-5 border-t border-[#242B2E]/70 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl">
                {[
                  { label: 'OWASP ASVS', sub: 'Aligned Testing' },
                  { label: 'CVSS v3.1', sub: 'Risk Scoring' },
                  { label: 'Mutual NDA', sub: 'Strict Privacy' },
                  { label: '30-Day Retest', sub: 'Included' },
                ].map((metric) => (
                  <div key={metric.label} className="space-y-0.5">
                    <div className="text-xs font-mono font-bold text-[#F4F7F4]">{metric.label}</div>
                    <div className="text-[11px] text-[#929B9E]">{metric.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual Dashboard */}
            <div className="lg:col-span-5">
              <SecurityVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. CAPABILITY STRIP */}
      <section className="relative border-y border-[#242B2E] bg-[#101418]/90 backdrop-blur-sm py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.name}
                  className="flex items-center gap-3 p-3 rounded-xl bg-[#14191C]/80 border border-[#242B2E] hover:border-[#B7FF3C]/35 transition-all group"
                >
                  <div className="p-2 rounded-lg bg-[#101418] border border-[#242B2E] text-[#B7FF3C] group-hover:scale-105 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold text-[#F4F7F4] tracking-tight leading-snug">
                    {cap.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. SERVICES OVERVIEW */}
      <section className="relative py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <Badge variant="lime">SECURITY SERVICES</Badge>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#F4F7F4] tracking-tight">
              Security Services Built Around Real Risks
            </h2>
            <p className="text-sm sm:text-base text-[#929B9E] leading-relaxed">
              Practical security services designed to identify weaknesses, reduce risk, and improve the resilience of your digital systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="cyber-card rounded-2xl p-6 flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-[#101418] border border-[#242B2E] group-hover:border-[#B7FF3C]/50 flex items-center justify-center transition-colors">
                        <Icon className="w-6 h-6 text-[#B7FF3C]" />
                      </div>
                      <span className="font-mono text-xs text-[#5A6468] group-hover:text-[#B7FF3C] transition-colors font-semibold">
                        {service.index}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold font-heading text-[#F4F7F4] group-hover:text-[#B7FF3C] transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#929B9E] leading-relaxed">
                      {service.desc}
                    </p>
                  </div>

                  <div className="pt-5 mt-6 border-t border-[#242B2E] flex items-center justify-between">
                    <Link
                      href={service.link}
                      className="text-xs font-semibold text-[#929B9E] hover:text-[#F4F7F4] flex items-center gap-1 transition-colors"
                    >
                      Learn More <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <Link
                      href={`/assessment?service=${encodeURIComponent(service.requestQuery)}`}
                      className="text-xs font-mono font-semibold px-3 py-1.5 rounded-lg bg-[#101418] hover:bg-[#B7FF3C] text-[#B7FF3C] hover:text-[#080A0C] border border-[#242B2E] hover:border-[#B7FF3C] transition-all"
                    >
                      Request Service
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#B7FF3C] hover:underline"
            >
              View detailed methodology, phases &amp; deliverables <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. METHODOLOGY HIGHLIGHT STRIP */}
      <section className="relative py-16 lg:py-20 bg-[#101418] border-y border-[#242B2E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <Badge variant="emerald">RESPONSIBLE METHODOLOGY</Badge>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F4F7F4] mt-2 tracking-tight">
                Structured. Scoped. Documented.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#929B9E] max-w-md">
              Every assessment follows a transparent 6-phase engineering lifecycle with strict written rules of engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {[
              { phase: '01', title: 'Discovery & Scope', desc: 'Define boundaries and assets.' },
              { phase: '02', title: 'Authorization', desc: 'Written RoE & legal clearance.' },
              { phase: '03', title: 'Assessment', desc: 'Manual & automated inspection.' },
              { phase: '04', title: 'Validation', desc: 'Safely verify findings.' },
              { phase: '05', title: 'Reporting', desc: 'Executive & technical impact.' },
              { phase: '06', title: 'Remediation', desc: 'Clear fixes & retest check.' },
            ].map((step) => (
              <div
                key={step.phase}
                className="p-4 rounded-xl bg-[#14191C] border border-[#242B2E] space-y-2 hover:border-[#35D49A]/45 transition-colors relative"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#35D49A] font-bold">
                    PHASE {step.phase}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#35D49A]/60" />
                </div>
                <div className="text-xs font-semibold text-[#F4F7F4]">{step.title}</div>
                <div className="text-[11px] text-[#929B9E] leading-relaxed">{step.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE TERMINAL & LABS SECTION */}
      <section className="relative py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <Badge variant="lime">RESEARCH &amp; DEMO</Badge>
              <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#F4F7F4] tracking-tight">
                ZenX Labs &amp; Technical Research
              </h2>
              <p className="text-sm text-[#929B9E] leading-relaxed">
                We believe in practical security validation. In our research lab, we build defensive tools, audit simulated topologies, and document vulnerability patterns in controlled environments.
              </p>

              <div className="space-y-3 text-xs text-[#929B9E]">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#B7FF3C] flex-shrink-0" />
                  <span>Hands-on command suite simulator</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#B7FF3C] flex-shrink-0" />
                  <span>Open-source defensive Python utilities</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#B7FF3C] flex-shrink-0" />
                  <span>100% permission-based and educational</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link href="/labs" className="btn-primary text-xs font-mono uppercase font-bold">
                  Explore ZenX Labs
                </Link>
                <Link href="/projects" className="btn-secondary text-xs">
                  View Lab Projects
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <InteractiveTerminal />
            </div>
          </div>
        </div>
      </section>

      {/* 6. SAMPLE REPORT SPOTLIGHT */}
      <section className="relative py-16 bg-[#101418] border-t border-[#242B2E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-br from-[#14191C] via-[#101418] to-[#14191C] border border-[#242B2E] p-8 sm:p-12 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2">
                  <FileCheck2 className="w-5 h-5 text-[#B7FF3C]" />
                  <span className="font-mono text-xs uppercase text-[#B7FF3C] tracking-wider font-semibold">
                    Transparent Deliverables
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F4F7F4] tracking-tight">
                  Inspect a Complete Security Assessment Report
                </h2>
                <p className="text-xs sm:text-sm text-[#929B9E] max-w-2xl leading-relaxed">
                  Before scoping an audit, see exactly what you receive: executive summaries, CVSS severity metrics, verifiable proof-of-concept evidence, and developer-friendly code remediation blueprints.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <Link
                    href="/sample-report"
                    className="btn-primary text-xs font-mono uppercase font-bold"
                  >
                    View Interactive Sample Report
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <span className="text-[11px] font-mono text-[#929B9E]">
                    Sample lab environment • Printable PDF format
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 p-5 rounded-xl bg-[#0C1012] border border-[#242B2E] space-y-3 font-mono text-xs">
                <div className="text-[#35D49A] font-semibold border-b border-[#242B2E] pb-2 flex items-center justify-between">
                  <span>Report Structure Snapshot</span>
                  <span className="text-[10px] text-[#5A6468]">PDF / HTML</span>
                </div>
                <div className="space-y-2 text-[#929B9E] text-[11px]">
                  <div className="flex items-center gap-2">
                    <span className="text-[#B7FF3C]">✓</span> Executive Risk Profile (C-Suite)
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#B7FF3C]">✓</span> In-Scope Asset Register
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#B7FF3C]">✓</span> CVSS 3.1 Scored Vulnerabilities
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#B7FF3C]">✓</span> HTTP Proof-of-Concept Payloads
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#B7FF3C]">✓</span> Developer Remediation Snippets
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#B7FF3C]">✓</span> 30-Day Retesting Guarantee
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. ZEN ACADEMY HIGHLIGHT */}
      <section className="relative py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <Badge variant="lime">CYBERSECURITY EDUCATION</Badge>
              <h2 className="text-3xl font-heading font-extrabold text-[#F4F7F4] mt-2 tracking-tight">
                Zen Academy
              </h2>
              <p className="text-sm text-[#929B9E] mt-1">
                Learn the Fundamentals. Build Real Skills.
              </p>
            </div>
            <Link href="/academy" className="btn-secondary text-xs font-medium">
              Browse All Courses <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Cybersecurity Fundamentals',
                level: 'Foundational',
                duration: '4 Weeks',
                desc: 'Learn core threats, defense-in-depth, encryption basics, and essential cyber hygiene principles.',
              },
              {
                title: 'Networking for Security',
                level: 'Beginner',
                duration: '4 Weeks',
                desc: 'Dissect IP addressing, TCP/UDP handshakes, DNS records, and packet analysis with Wireshark.',
              },
              {
                title: 'Linux Command Line Security',
                level: 'Beginner',
                duration: '3 Weeks',
                desc: 'Master Linux terminal navigation, permissions (rwx), Bash scripting, and baseline hardening.',
              },
            ].map((course) => (
              <div
                key={course.title}
                className="cyber-card rounded-2xl p-6 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <Badge variant="lime">{course.level}</Badge>
                    <span className="text-[#929B9E]">{course.duration}</span>
                  </div>
                  <h3 className="font-heading font-bold text-base text-[#F4F7F4]">
                    {course.title}
                  </h3>
                  <p className="text-xs text-[#929B9E] leading-relaxed">
                    {course.desc}
                  </p>
                </div>
                <div className="pt-4 mt-5 border-t border-[#242B2E]">
                  <Link
                    href="/academy"
                    className="text-xs font-mono text-[#B7FF3C] hover:underline flex items-center gap-1"
                  >
                    View Curriculum &amp; Enrol <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CALL TO ACTION STRIP */}
      <section className="relative py-20 lg:py-24 border-t border-[#242B2E] bg-gradient-to-b from-[#080A0C] to-[#101418]">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <Badge variant="lime">GET STARTED</Badge>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#F4F7F4] tracking-tight">
            Ready to Evaluate Your Attack Surface?
          </h2>
          <p className="text-sm sm:text-base text-[#929B9E] max-w-xl mx-auto leading-relaxed">
            Discuss your technical requirements with our security engineers. We provide transparent scoping, clear rules of engagement, and practical remediation.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/assessment"
              className="btn-primary text-xs py-3.5 px-6 font-mono uppercase tracking-wider font-bold"
            >
              Request a Security Assessment
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="btn-secondary text-xs py-3.5 px-6"
            >
              Schedule a Consultation
            </Link>
          </div>

          <p className="text-xs text-[#5A6468] font-mono">
            All testing strictly governed by Mutual NDA &amp; explicit authorization.
          </p>
        </div>
      </section>
    </div>
  );
}
