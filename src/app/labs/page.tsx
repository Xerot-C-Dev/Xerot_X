import React from 'react';
import Link from 'next/link';
import { Badge } from '@/components/Badge';
import { InteractiveTerminal } from '@/components/InteractiveTerminal';
import { Terminal, Shield, Cpu, Code2, AlertTriangle, ArrowRight, CheckCircle2, Network, ExternalLink } from 'lucide-react';

export const metadata = {
  title: 'ZenX Labs | Research & Defensive Engineering',
  description: 'A dedicated space for cybersecurity research, educational experiments, security demonstrations, tool development, and controlled testing.',
};

export default function LabsPage() {
  const labSections = [
    {
      title: 'Lab Projects',
      desc: 'Simulated penetration tests and security assessments in Docker-based, multi-tier vulnerable enterprise topologies.',
      tag: 'Sandboxed Labs',
      icon: Shield,
    },
    {
      title: 'Security Experiments',
      desc: 'Benchmarking WAF bypass edge cases, evaluating token entropy, and testing browser CSP nonces against DOM XSS vectors.',
      tag: 'Benchmarking',
      icon: Terminal,
    },
    {
      title: 'Python Tools',
      desc: 'Open-source command-line utilities for automated port reconnaissance, hash verification, and TLS cipher analysis.',
      tag: 'Automation',
      icon: Code2,
    },
    {
      title: 'Network Simulations',
      desc: 'Virtualized pfSense firewalls, isolated VLAN DMZs, and Active Directory lab topologies designed to test segmentation.',
      tag: 'Infrastructure',
      icon: Network,
    },
    {
      title: 'Vulnerability Research',
      desc: 'Investigating real-world logic bugs such as BOLA/IDOR, mass assignment, and JWT signature exclusion in staging clusters.',
      tag: 'Research',
      icon: Cpu,
    },
    {
      title: 'Defensive Hardening Tools',
      desc: 'Ansible playbooks and Bash scripts enforcing CIS benchmark compliance, fail2ban rules, and UFW firewall configurations.',
      tag: 'Hardening',
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="py-16 sm:py-24 space-y-16">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Badge variant="lime">SECURITY RESEARCH & EXPERIMENTATION</Badge>
        <div className="max-w-3xl space-y-3">
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-[#F4F7F4]">
            ZenX Labs
          </h1>
          <p className="text-base sm:text-lg text-[#929B9E] leading-relaxed">
            A dedicated space for cybersecurity research, educational experiments, security demonstrations, tool development, and controlled testing.
          </p>
        </div>

        {/* Mandatory Authorization Disclaimer */}
        <div className="p-4 rounded-xl bg-[#14191C] border-l-4 border-l-[#35D49A] border-y border-r border-[#242B2E] flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-[#35D49A] flex-shrink-0" />
          <div className="text-xs text-[#929B9E] leading-relaxed">
            <strong className="text-[#F4F7F4] uppercase font-mono">
              STRICT AUTHORIZATION NOTICE:
            </strong>{' '}
            All demonstrations, scans, and experiments are conducted in isolated virtual laboratories or against systems for which explicit written authorization has been obtained.
          </div>
        </div>
      </section>

      {/* Interactive Terminal Console */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-heading font-bold text-[#F4F7F4] flex items-center gap-2">
            <Terminal className="w-5 h-5 text-[#B7FF3C]" />
            Live Research Terminal Emulator
          </h2>
          <p className="text-xs text-[#929B9E]">
            Interact directly with the simulated ZenX diagnostic toolset. Try commands like <code className="text-[#B7FF3C]">help</code>, <code className="text-[#B7FF3C]">scan-demo</code>, or <code className="text-[#B7FF3C]">headers-check</code>.
          </p>
        </div>

        <InteractiveTerminal />
      </section>

      {/* Lab Divisions / Sections Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2">
          <Badge variant="emerald">DIVISIONS</Badge>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F4F7F4]">
            Research & Tooling Focus Areas
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {labSections.map((sec) => {
            const Icon = sec.icon;
            return (
              <div
                key={sec.title}
                className="cyber-card rounded-xl p-6 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-[#101418] border border-[#242B2E] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#B7FF3C]" />
                    </div>
                    <Badge variant="outline" size="sm">{sec.tag}</Badge>
                  </div>

                  <h3 className="font-heading font-bold text-lg text-[#F4F7F4]">
                    {sec.title}
                  </h3>

                  <p className="text-xs text-[#929B9E] leading-relaxed">
                    {sec.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#242B2E]">
                  <Link
                    href="/projects"
                    className="text-xs font-mono text-[#B7FF3C] hover:underline flex items-center gap-1"
                  >
                    Explore Related Projects <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
