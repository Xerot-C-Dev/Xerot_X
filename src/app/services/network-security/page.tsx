import React from 'react';
import Link from 'next/link';
import { Badge } from '@/components/Badge';
import { Network, Shield, ArrowRight, CheckCircle2, Server, Router, Wifi, Lock, AlertTriangle } from 'lucide-react';

export const metadata = {
  title: 'Network Security Assessment',
  description: 'Know what is exposed. Reduce what is unnecessary. Authorized perimeter discovery, port exposure analysis, and infrastructure hardening guidance.',
};

export default function NetworkSecurityPage() {
  const services = [
    { title: 'Network Exposure Review', desc: 'Identify publicly accessible IP perimeters, unindexed hosts, and reachable cloud instances.' },
    { title: 'Authorized Port & Service Discovery', desc: 'Methodically discover listening daemons, analyze service banners, and identify deprecated protocols.' },
    { title: 'Infrastructure Configuration Review', desc: 'Audit server baselines, remote administration protocols (SSH, RDP, VPN), and cipher suites.' },
    { title: 'Firewall Configuration Review', desc: 'Verify ingress and egress filtering rules, rate-limiting rules, and DMZ isolation policies.' },
    { title: 'Network Segmentation Assessment', desc: 'Examine internal subnet isolation to ensure lateral movement is constrained if an endpoint is compromised.' },
    { title: 'Security Hardening Guidance', desc: 'Actionable steps to close unnecessary ports, enforce key-based access, and disable outdated protocols.' },
    { title: 'Risk Documentation & Topology Map', desc: 'Comprehensive technical documentation mapping identified exposure risks with CVSS scoring.' }
  ];

  return (
    <div className="py-16 sm:py-24 space-y-20">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-6">
          <Badge variant="lime">INFRASTRUCTURE AUDITING</Badge>
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-[#F4F7F4] leading-[1.15]">
            Know What&apos;s Exposed.{' '}
            <span className="text-[#35D49A]">Reduce What&apos;s Unnecessary.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#929B9E] leading-relaxed">
            Every exposed port and daemon is a potential entry point. ZenX Security provides rigorous, authorized network exposure reviews to eliminate configuration gaps and shrink your attack perimeter.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/assessment?service=Network%20Security%20Assessment"
              className="btn-primary text-xs py-3 px-6 font-mono uppercase tracking-wider font-bold"
            >
              Request Network Review
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Mandatory Disclaimer */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-4 rounded-xl bg-[#14191C] border border-[#242B2E] flex items-center gap-3 text-xs text-[#929B9E]">
          <AlertTriangle className="w-5 h-5 text-[#35D49A] flex-shrink-0" />
          <div>
            <strong className="text-[#F4F7F4]">Mandatory Educational & Legal Notice:</strong> Network scanning and exposure testing are conducted strictly against explicitly authorized target IP ranges and infrastructure owned or authorized by the client.
          </div>
        </div>
      </section>

      {/* Network Infrastructure Topology Visualization */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#14191C] border border-[#242B2E] p-8 sm:p-12 space-y-8">
          <div className="max-w-2xl space-y-2">
            <Badge variant="emerald">TOPOLOGY VISUALIZATION</Badge>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F4F7F4]">
              Protected Infrastructure Architecture
            </h2>
            <p className="text-xs sm:text-sm text-[#929B9E]">
              How proper segmentation and perimeter filtering isolate critical databases and internal services from internet exposure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
            <div className="p-6 rounded-xl bg-[#101418] border border-[#242B2E] space-y-3">
              <div className="flex items-center gap-2 text-[#929B9E]">
                <Wifi className="w-5 h-5 text-[#35D49A]" />
                <span className="font-bold text-[#F4F7F4]">Public Edge</span>
              </div>
              <p className="text-[#929B9E] text-[11px] leading-relaxed">
                Reachable internet boundary. Only Ports 80 & 443 with TLS 1.3 enabled. All admin management panels restricted by IP allowlists.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#101418] border border-[#B7FF3C]/30 space-y-3">
              <div className="flex items-center gap-2 text-[#B7FF3C]">
                <Router className="w-5 h-5 text-[#B7FF3C]" />
                <span className="font-bold text-[#F4F7F4]">Firewall & DMZ</span>
              </div>
              <p className="text-[#929B9E] text-[11px] leading-relaxed">
                Stateful packet inspection, ingress rate limiting, and VPN with hardware-based Multi-Factor Authentication.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#101418] border border-[#242B2E] space-y-3">
              <div className="flex items-center gap-2 text-[#929B9E]">
                <Server className="w-5 h-5 text-[#FF5F65]" />
                <span className="font-bold text-[#F4F7F4]">Isolated Core</span>
              </div>
              <p className="text-[#929B9E] text-[11px] leading-relaxed">
                Databases and internal microservices residing strictly in private subnets with no direct public route.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2">
          <Badge variant="lime">AUDIT SCOPE</Badge>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F4F7F4]">
            Network Assessment Services
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item) => (
            <div
              key={item.title}
              className="cyber-card rounded-xl p-6 space-y-3"
            >
              <div className="w-9 h-9 rounded-lg bg-[#101418] border border-[#242B2E] flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-[#35D49A]" />
              </div>
              <h3 className="font-heading font-bold text-base text-[#F4F7F4]">
                {item.title}
              </h3>
              <p className="text-xs text-[#929B9E] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#14191C] border border-[#242B2E] p-8 sm:p-12 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F4F7F4]">
            Identify Exposed Services Before Threat Actors Do
          </h2>
          <p className="text-xs sm:text-sm text-[#929B9E] max-w-md mx-auto leading-relaxed">
            Schedule an authorized network exposure and configuration audit tailored to your infrastructure.
          </p>
          <div className="pt-2">
            <Link
              href="/assessment?service=Network%20Security%20Assessment"
              className="btn-primary text-xs py-3 px-8 font-mono uppercase font-bold"
            >
              Request Network Assessment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
