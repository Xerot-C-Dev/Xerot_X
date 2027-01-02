import React from 'react';
import Link from 'next/link';
import { servicesData } from '@/lib/data';
import { Badge } from '@/components/Badge';
import { Shield, ArrowRight, CheckCircle2, Globe, Network, ShieldAlert, Compass, Wrench, Lock } from 'lucide-react';

export const metadata = {
  title: 'Cybersecurity Services',
  description: 'Explore ZenX Security services: Penetration Testing, Web Application Security, Network Exposure Audits, Security Consulting, and IT Support.',
};

const iconMap: Record<string, any> = {
  Globe: Globe,
  Network: Network,
  ShieldAlert: ShieldAlert,
  Compass: Compass,
  Wrench: Wrench,
  Lock: Lock,
};

export default function ServicesPage() {
  return (
    <div className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <Badge variant="lime">CAPABILITIES & SCOPE</Badge>
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-[#F4F7F4]">
            Cybersecurity Services Built Around Real Technical Risks
          </h1>
          <p className="text-base text-[#929B9E] leading-relaxed">
            Practical security testing and advisory designed to identify vulnerabilities, eliminate misconfigurations, and strengthen resilience across applications, networks, and operational workflows.
          </p>
        </div>

        {/* Flagship Service Spotlight */}
        <div className="rounded-2xl bg-gradient-to-r from-[#14191C] via-[#101418] to-[#14191C] border border-[#35D49A]/40 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <Badge variant="emerald" dot>FLAGSHIP SERVICE</Badge>
            <h2 className="text-2xl font-heading font-bold text-[#F4F7F4]">
              Web Application Security Assessment
            </h2>
            <p className="text-xs sm:text-sm text-[#929B9E] leading-relaxed">
              Our structured, authorized assessment for one web application, staging environment, up to two user roles, 8–10 workflows, and up to 10 agreed API endpoints. Estimated delivery: 5–7 working days.
            </p>
          </div>
          <Link
            href="/services/web-application-security-assessment"
            className="btn-primary text-xs py-3 px-6 font-mono uppercase font-bold whitespace-nowrap self-start lg:self-center"
          >
            View Flagship Service
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Services List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicesData.map((service) => {
            const Icon = iconMap[service.icon] || Shield;
            return (
              <div
                key={service.id}
                className="cyber-card rounded-2xl p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-[#101418] border border-[#242B2E] flex items-center justify-center">
                      <Icon className="w-6 h-6 text-[#B7FF3C]" />
                    </div>
                    <Badge variant="neutral">{service.features.slice(0, 4).length} Key Highlights • {service.deliverables.length} Deliverables</Badge>
                  </div>

                  <h2 className="text-2xl font-heading font-bold text-[#F4F7F4]">
                    {service.title}
                  </h2>

                  <p className="text-sm text-[#929B9E] leading-relaxed">
                    {service.fullDescription}
                  </p>

                  <div className="pt-2 space-y-2">
                    <div className="text-xs font-mono uppercase text-[#F4F7F4] font-semibold">
                      Key Highlights:
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#929B9E]">
                      {service.features.slice(0, 4).map((f, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#35D49A] flex-shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#242B2E] flex flex-wrap items-center justify-between gap-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="btn-secondary text-xs"
                  >
                    Dedicated Service Details & Methodology
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <Link
                    href={`/assessment?service=${encodeURIComponent(service.title)}`}
                    className="btn-primary text-xs font-mono uppercase"
                  >
                    Scope Audit
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Methodology Strip */}
        <div className="rounded-2xl bg-[#101418] border border-[#242B2E] p-8 sm:p-10 space-y-6">
          <div className="space-y-2">
            <Badge variant="emerald">STANDARD OPERATING PROCEDURE</Badge>
            <h2 className="text-2xl font-heading font-bold text-[#F4F7F4]">
              Transparent, Low-Impact Engagement Lifecycle
            </h2>
            <p className="text-xs sm:text-sm text-[#929B9E] max-w-2xl leading-relaxed">
              Every security engagement with ZenX Security begins with explicit legal ownership or verified written authorization, mutual non-disclosure agreements, and signed Rules of Engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-4 font-mono text-xs">
            <div className="p-4 rounded-lg bg-[#14191C] border border-[#242B2E] space-y-1">
              <span className="text-[#B7FF3C] font-bold">1. Mutual NDA</span>
              <p className="text-[11px] text-[#929B9E]">Strict confidentiality regarding target assets and finding details.</p>
            </div>
            <div className="p-4 rounded-lg bg-[#14191C] border border-[#242B2E] space-y-1">
              <span className="text-[#35D49A] font-bold">2. Rules of Engagement</span>
              <p className="text-[11px] text-[#929B9E]">Defined testing boundaries, excluded assets, and contact hotlines.</p>
            </div>
            <div className="p-4 rounded-lg bg-[#14191C] border border-[#242B2E] space-y-1">
              <span className="text-[#FF5F65] font-bold">3. Disruption Prevention</span>
              <p className="text-[11px] text-[#929B9E]">Controlled manual probing designed to minimize risk of service disruption.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
