import React from 'react';
import { Lock, Shield, Layers, KeyRound, Server } from 'lucide-react';

/**
 * Abstract architectural illustration representing scoped web application
 * security review layers. Intentionally static — no fake live telemetry or scanning data.
 */
export const WebAppSecurityIllustration = () => {
  const layers = [
    {
      label: '01 · Authentication & Session Layer',
      detail: 'Identity verification, MFA, cookies & token lifecycle',
      icon: KeyRound,
      accent: 'text-[#35D49A] border-[#35D49A]/30 bg-[#35D49A]/5',
    },
    {
      label: '02 · Authorization & Access Control',
      detail: 'Role boundaries, tenant isolation & privilege checks',
      icon: Lock,
      accent: 'text-[#B7FF3C] border-[#B7FF3C]/30 bg-[#B7FF3C]/5',
    },
    {
      label: '03 · Application Workflows & Logic',
      detail: 'Input handling, state transitions & business rules',
      icon: Layers,
      accent: 'text-[#35D49A] border-[#35D49A]/30 bg-[#35D49A]/5',
    },
    {
      label: '04 · API & Transport Surface',
      detail: 'Agreed REST/GraphQL endpoints, headers & TLS posture',
      icon: Server,
      accent: 'text-[#B7FF3C] border-[#B7FF3C]/30 bg-[#B7FF3C]/5',
    },
  ];

  return (
    <div className="relative w-full max-w-lg mx-auto lg:max-w-none">
      {/* Subtle ambient glow */}
      <div
        className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-[#35D49A]/12 via-transparent to-[#B7FF3C]/10 blur-2xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative rounded-2xl bg-[#101418] border border-[#242B2E] p-6 sm:p-7 overflow-hidden shadow-2xl">
        {/* Subtle inner grid */}
        <div
          className="absolute inset-0 bg-grid-cyber opacity-25 pointer-events-none"
          aria-hidden="true"
        />

        {/* Header label */}
        <div className="relative flex items-center justify-between border-b border-[#242B2E] pb-4 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#14191C] border border-[#35D49A]/40 flex items-center justify-center">
              <Shield className="w-4 h-4 text-[#35D49A]" />
            </div>
            <div>
              <div className="text-xs font-mono font-semibold text-[#F4F7F4] tracking-wide">
                Application Security Architecture
              </div>
              <div className="text-[10px] font-mono text-[#929B9E] uppercase tracking-wider">
                Conceptual Review Layers
              </div>
            </div>
          </div>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#14191C] border border-[#242B2E] text-[#35D49A]">
            Scoped Review
          </span>
        </div>

        {/* Stacked Security Layers */}
        <div className="relative space-y-3">
          {layers.map((layer) => {
            const Icon = layer.icon;
            return (
              <div
                key={layer.label}
                className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#14191C]/95 border border-[#242B2E] hover:border-[#35D49A]/40 transition-colors"
              >
                <div
                  className={`mt-0.5 w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${layer.accent}`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-mono font-semibold text-[#F4F7F4]">
                    {layer.label}
                  </div>
                  <div className="text-[11px] text-[#929B9E] mt-0.5 leading-relaxed">
                    {layer.detail}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Boundary Bar */}
        <div className="relative mt-5 pt-4 border-t border-[#242B2E] flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono text-[#929B9E]">
          <span className="text-[#F4F7F4]">Illustrative diagram — no live scanning</span>
          <span className="text-[#35D49A]">OWASP-Aligned Checks</span>
        </div>
      </div>
    </div>
  );
};
