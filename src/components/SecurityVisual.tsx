'use client';

import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, Lock, Radio, ChevronDown, ShieldCheck } from 'lucide-react';
import { Badge } from './Badge';

interface FindingItem {
  id: string;
  title: string;
  badge: string;
  variant: 'danger' | 'emerald' | 'lime';
  summary: string;
  vector: string;
  remediation: string;
}

const FINDINGS: FindingItem[] = [
  {
    id: 'idor',
    title: 'IDOR in /api/v1/billing/export',
    badge: 'HIGH 8.6',
    variant: 'danger',
    summary: 'Missing authorization predicate on object identifier parameter.',
    vector: 'CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:C/C:H/I:N/A:N',
    remediation: 'Enforce server-side tenant ownership check on authenticated session context.',
  },
  {
    id: 'tls',
    title: 'TLS 1.0/1.1 Deprecation Verified',
    badge: 'HARDENED',
    variant: 'emerald',
    summary: 'Cipher suites restricted to TLS 1.3 ECDHE-RSA-AES256-GCM.',
    vector: 'PROTOCOL: TLS 1.3 • HSTS: PRELOAD ACTIVE',
    remediation: 'Verified compliant with PCI-DSS 4.0 and NIST SP 800-52 Rev. 2.',
  },
  {
    id: 'csp',
    title: 'Content-Security-Policy Strict Mode',
    badge: 'RESOLVED',
    variant: 'lime',
    summary: 'Script nonces active. Inline eval execution blocked at runtime.',
    vector: 'DIRECTIVE: default-src \'self\'; object-src \'none\'',
    remediation: 'Retested and confirmed mitigated across all production routes.',
  },
];

const NODES = [
  { id: 'router', label: 'ROUTER', x: 60, y: 75, r: 15, stroke: '#929B9E', text: '#929B9E', detail: 'Edge Gateway • 443/tcp & 22/tcp filtered' },
  { id: 'webapp', label: 'WEB APP', x: 160, y: 40, r: 17, stroke: '#35D49A', text: '#35D49A', detail: 'Next.js Frontend • CSP & HSTS Enforced' },
  { id: 'api', label: 'REST API', x: 160, y: 110, r: 17, stroke: '#B7FF3C', text: '#B7FF3C', detail: 'Auth & Billing API • OAuth2 / JWT Scoped' },
  { id: 'audit', label: 'AUDIT', x: 275, y: 75, r: 19, stroke: '#B7FF3C', text: '#B7FF3C', detail: 'ZenX Telemetry • Active Scoped Inspection' },
  { id: 'remediate', label: 'FIX', x: 358, y: 75, r: 15, stroke: '#FF5F65', text: '#FF5F65', detail: 'Remediation Gate • 30-Day Retest Verified' },
];

export const SecurityVisual = () => {
  const [activeTab, setActiveTab] = useState<'matrix' | 'nodes' | 'scope'>('matrix');
  const [expandedId, setExpandedId] = useState<string>('idor');
  const [selectedNode, setSelectedNode] = useState(NODES[3]);

  return (
    <div className="relative w-full max-w-lg mx-auto lg:max-w-none">
      {/* Ambient background glow behind card */}
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#B7FF3C]/15 via-[#35D49A]/10 to-[#B7FF3C]/15 blur-xl opacity-70 pointer-events-none" />

      {/* Main Container */}
      <div className="relative rounded-xl bg-[#14191C] border border-[#242B2E] shadow-panel overflow-hidden font-mono text-xs">
        {/* Window Chrome / Title bar */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#101418] border-b border-[#242B2E]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F65]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F7D038]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#35D49A]" />
            <span className="ml-2 text-[11px] text-[#929B9E] font-medium tracking-wider truncate">
              zenx-telemetry // assessment-engine v2.4
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2 h-2 rounded-full bg-[#35D49A] animate-pulse" />
            <span className="text-[10px] text-[#35D49A] uppercase tracking-wider font-semibold">
              Scope Active
            </span>
          </div>
        </div>

        {/* Tab switchers */}
        <div className="flex border-b border-[#242B2E] bg-[#0C1012] text-[11px]">
          <button
            type="button"
            onClick={() => setActiveTab('matrix')}
            className={`flex-1 py-2.5 px-3 text-center transition-colors border-r border-[#242B2E] ${
              activeTab === 'matrix'
                ? 'bg-[#14191C] text-[#B7FF3C] border-b-2 border-b-[#B7FF3C] font-semibold'
                : 'text-[#929B9E] hover:text-[#F4F7F4]'
            }`}
          >
            Vulnerability Matrix
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('nodes')}
            className={`flex-1 py-2.5 px-3 text-center transition-colors border-r border-[#242B2E] ${
              activeTab === 'nodes'
                ? 'bg-[#14191C] text-[#35D49A] border-b-2 border-b-[#35D49A] font-semibold'
                : 'text-[#929B9E] hover:text-[#F4F7F4]'
            }`}
          >
            Attack Surface
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('scope')}
            className={`flex-1 py-2.5 px-3 text-center transition-colors ${
              activeTab === 'scope'
                ? 'bg-[#14191C] text-[#F4F7F4] border-b-2 border-b-[#F4F7F4] font-semibold'
                : 'text-[#929B9E] hover:text-[#F4F7F4]'
            }`}
          >
            Rules of Engagement
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 space-y-4">
          {activeTab === 'matrix' && (
            <div className="space-y-3 animate-fade-in">
              <div className="flex items-center justify-between text-[#929B9E] text-[11px]">
                <span>TARGET: api.scoped-client.local</span>
                <span className="text-[#B7FF3C] font-semibold">CVSS v3.1 AUDIT</span>
              </div>

              <div className="space-y-2">
                {FINDINGS.map((item) => {
                  const isExpanded = expandedId === item.id;
                  const Icon =
                    item.variant === 'danger'
                      ? ShieldAlert
                      : item.variant === 'emerald'
                      ? Lock
                      : CheckCircle2;
                  const titleColor =
                    item.variant === 'danger'
                      ? 'text-[#FF5F65]'
                      : item.variant === 'emerald'
                      ? 'text-[#35D49A]'
                      : 'text-[#B7FF3C]';

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? '' : item.id)}
                      className="w-full text-left p-2.5 rounded-lg bg-[#101418] border border-[#242B2E] hover:border-[#2E373B] transition-all"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`${titleColor} font-semibold flex items-center gap-1.5 text-[11px]`}>
                          <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                          <span className="truncate">{item.title}</span>
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <Badge variant={item.variant} size="sm">
                            {item.badge}
                          </Badge>
                          <ChevronDown
                            className={`w-3.5 h-3.5 text-[#5A6468] transition-transform ${
                              isExpanded ? 'rotate-180 text-[#F4F7F4]' : ''
                            }`}
                          />
                        </div>
                      </div>
                      <div className="mt-1 text-[11px] text-[#929B9E]">
                        {item.summary}
                      </div>
                      {isExpanded && (
                        <div className="mt-2.5 pt-2 border-t border-[#242B2E]/80 space-y-1 text-[10px] animate-fade-in">
                          <div className="text-[#5A6468]">{item.vector}</div>
                          <div className="text-[#F4F7F4]">
                            <span className="text-[#35D49A]">Fix:</span> {item.remediation}
                          </div>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'nodes' && (
            <div className="space-y-3 animate-fade-in">
              <div className="h-44 relative bg-[#0C1013] rounded-lg border border-[#242B2E] p-3 flex flex-col justify-between overflow-hidden">
                <div className="absolute inset-0 bg-grid-cyber opacity-30 pointer-events-none" />

                <svg className="w-full h-full relative z-10" viewBox="0 0 400 150">
                  {/* Animated Connectors */}
                  <line x1="60" y1="75" x2="160" y2="40" stroke="#2E373B" strokeWidth="2" strokeDasharray="4 4" className="animate-packet-flow" />
                  <line x1="60" y1="75" x2="160" y2="110" stroke="#2E373B" strokeWidth="2" strokeDasharray="4 4" className="animate-packet-flow" />
                  <line x1="160" y1="40" x2="275" y2="75" stroke="#35D49A" strokeWidth="2" strokeOpacity="0.65" strokeDasharray="6 4" className="animate-packet-flow" />
                  <line x1="160" y1="110" x2="275" y2="75" stroke="#B7FF3C" strokeWidth="2" strokeOpacity="0.65" strokeDasharray="6 4" className="animate-packet-flow" />
                  <line x1="275" y1="75" x2="358" y2="75" stroke="#B7FF3C" strokeWidth="2" strokeOpacity="0.8" />

                  {/* Interactive Nodes */}
                  {NODES.map((node) => {
                    const isSelected = selectedNode.id === node.id;
                    return (
                      <g
                        key={node.id}
                        onClick={() => setSelectedNode(node)}
                        onMouseEnter={() => setSelectedNode(node)}
                        className="cursor-pointer"
                      >
                        {isSelected && (
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r={node.r + 6}
                            fill="none"
                            stroke={node.stroke}
                            strokeWidth="1"
                            strokeDasharray="3 3"
                            opacity="0.8"
                          />
                        )}
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={node.r}
                          fill={isSelected ? '#181F24' : '#14191C'}
                          stroke={node.stroke}
                          strokeWidth={isSelected ? '2.5' : '1.75'}
                        />
                        <text
                          x={node.x}
                          y={node.y + 3}
                          fill={node.text}
                          fontSize="8.5"
                          fontWeight="600"
                          textAnchor="middle"
                          fontFamily="monospace"
                        >
                          {node.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div className="flex items-center justify-between text-[10px] text-[#929B9E] border-t border-[#242B2E]/60 pt-2 z-10">
                  <span className="text-[#F4F7F4] truncate">{selectedNode.detail}</span>
                  <span className="text-[#35D49A] shrink-0 ml-2">Zero Downtime</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'scope' && (
            <div className="space-y-2.5 text-[#929B9E] animate-fade-in">
              <div className="p-2.5 rounded-lg bg-[#101418] border border-[#242B2E] space-y-1">
                <div className="flex items-center justify-between">
                  <div className="text-[#F4F7F4] font-semibold flex items-center gap-1.5 text-[11px]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#B7FF3C]" />
                    Written Authorization Gate
                  </div>
                  <Badge variant="lime" size="sm">SIGNED</Badge>
                </div>
                <p className="text-[11px] leading-relaxed">
                  Testing commences only after signed Mutual NDA and verified asset ownership.
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-[#101418] border border-[#242B2E] space-y-1">
                <div className="flex items-center justify-between">
                  <div className="text-[#F4F7F4] font-semibold flex items-center gap-1.5 text-[11px]">
                    <Radio className="w-3.5 h-3.5 text-[#35D49A]" />
                    Explicit Rules of Engagement
                  </div>
                  <Badge variant="emerald" size="sm">ENFORCED</Badge>
                </div>
                <p className="text-[11px] leading-relaxed">
                  Defined testing windows, emergency stop-switch, and safe exploitation thresholds.
                </p>
              </div>

              <div className="p-2.5 rounded-lg bg-[#101418] border border-[#242B2E] space-y-1">
                <div className="flex items-center justify-between">
                  <div className="text-[#F4F7F4] font-semibold flex items-center gap-1.5 text-[11px]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#B7FF3C]" />
                    30-Day Retest Verification
                  </div>
                  <Badge variant="neutral" size="sm">INCLUDED</Badge>
                </div>
                <p className="text-[11px] leading-relaxed">
                  Post-remediation validation included to confirm all critical &amp; high findings are closed.
                </p>
              </div>
            </div>
          )}

          {/* Bottom Capabilities Indicators */}
          <div className="pt-3 border-t border-[#242B2E] flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] text-[#F4F7F4] bg-[#101418] px-2.5 py-1 rounded-md border border-[#242B2E]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B7FF3C]" />
              Offensive Security
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-[#F4F7F4] bg-[#101418] px-2.5 py-1 rounded-md border border-[#242B2E]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#35D49A]" />
              Defensive Security
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-[#F4F7F4] bg-[#101418] px-2.5 py-1 rounded-md border border-[#242B2E]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5F65]" />
              Security Research
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
