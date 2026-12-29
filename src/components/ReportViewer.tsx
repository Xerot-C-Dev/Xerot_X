'use client';

import React, { useState } from 'react';
import { sampleReportData } from '@/lib/data';
import { Shield, Printer, AlertTriangle, FileText, CheckCircle2, Copy, Check } from 'lucide-react';
import { Badge } from './Badge';

export const ReportViewer = () => {
  const [severityFilter, setSeverityFilter] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyEvidence = async (id: string, text: string) => {
    let copied = false;
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.top = '-9999px';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        textarea.setSelectionRange(0, text.length);
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2000);
    }
  };

  const filteredFindings =
    severityFilter === 'All'
      ? sampleReportData.findings
      : sampleReportData.findings.filter((f) => f.severity === severityFilter);

  const severities = ['All', 'Critical', 'High', 'Medium', 'Low', 'Informational'];

  return (
    <div className="space-y-6">
      {/* Action / Control Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#14191C] border border-[#242B2E] no-print">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-[#B7FF3C]/10 border border-[#B7FF3C]/20 text-[#B7FF3C]">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#F4F7F4]">
              {sampleReportData.metadata.title}
            </h2>
            <p className="text-xs text-[#929B9E] font-mono">
              Document Ref: ZENX-LAB-AUDIT-2024-V1 • Published: {sampleReportData.metadata.date}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrint}
            className="btn-primary text-xs py-2 px-3.5 font-mono flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5" />
            Print / Save as PDF
          </button>
        </div>
      </div>

      {/* Mandatory Disclaimer Banner */}
      <div className="p-4 rounded-xl bg-[#14191C] border-l-4 border-l-[#FF8E3C] border-y border-r border-[#242B2E] flex items-center gap-3">
        <AlertTriangle className="w-5 h-5 text-[#FF8E3C] flex-shrink-0" />
        <div className="text-xs text-[#929B9E] leading-relaxed">
          <strong className="text-[#F4F7F4] uppercase font-mono tracking-wider">
            {sampleReportData.metadata.disclaimer}
          </strong>
          <br />
          All domains, IP addresses, payloads, and simulated accounts are fictional or confined to sandboxed container labs.
        </div>
      </div>

      {/* The Printable Report Document Body */}
      <div className="rounded-2xl bg-[#101418] border border-[#242B2E] shadow-panel p-6 sm:p-10 space-y-8 font-sans print:bg-white print:text-black print:border-none print:shadow-none">
        {/* Cover / Document Header */}
        <div className="border-b border-[#242B2E] pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 print:border-gray-300">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#B7FF3C] print:text-black mb-1">
              <Shield className="w-4 h-4" />
              ZENX SECURITY RESEARCH DELIVERABLE
            </div>
            <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#F4F7F4] print:text-black">
              Security Assessment Report
            </h1>
            <p className="text-xs text-[#929B9E] print:text-gray-600 mt-1">
              Prepared by: {sampleReportData.metadata.leadAssessor}
            </p>
          </div>
          <div className="md:text-right font-mono text-xs text-[#929B9E] print:text-gray-600 space-y-0.5">
            <div>Target: {sampleReportData.metadata.client}</div>
            <div>Date: {sampleReportData.metadata.date}</div>
            <div className="text-[#35D49A] print:text-gray-800 font-semibold">STATUS: FINAL DELIVERABLE</div>
          </div>
        </div>

        {/* 1. Executive Summary */}
        <div className="space-y-3">
          <h2 className="text-base font-bold font-heading text-[#F4F7F4] print:text-black uppercase tracking-wider flex items-center gap-2">
            <span className="text-[#B7FF3C] font-mono text-sm print:text-gray-700">01.</span> Executive Summary
          </h2>
          <p className="text-sm text-[#929B9E] print:text-gray-700 leading-relaxed">
            {sampleReportData.executiveSummary}
          </p>
        </div>

        {/* 2. Vulnerability Risk Breakdown */}
        <div className="space-y-4">
          <h2 className="text-base font-bold font-heading text-[#F4F7F4] print:text-black uppercase tracking-wider flex items-center gap-2">
            <span className="text-[#B7FF3C] font-mono text-sm print:text-gray-700">02.</span> Severity Metrics Matrix
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {sampleReportData.riskMetrics.map((metric) => (
              <div
                key={metric.severity}
                className="p-3.5 rounded-xl bg-[#14191C] border border-[#242B2E] text-center print:border-gray-300 print:bg-gray-50"
              >
                <div className="text-2xl font-heading font-bold" style={{ color: metric.color }}>
                  {metric.count}
                </div>
                <div className="text-[11px] font-mono text-[#929B9E] print:text-gray-600 uppercase mt-0.5">
                  {metric.severity}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Detailed Findings List */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-base font-bold font-heading text-[#F4F7F4] print:text-black uppercase tracking-wider flex items-center gap-2">
              <span className="text-[#B7FF3C] font-mono text-sm print:text-gray-700">03.</span> Identified Vulnerabilities &amp; Remediation
            </h2>

            {/* Severity Filter Pills */}
            <div className="flex items-center gap-1.5 font-mono text-[11px] no-print">
              {severities.map((sev) => (
                <button
                  key={sev}
                  type="button"
                  onClick={() => setSeverityFilter(sev)}
                  className={`px-2.5 py-1 rounded-md border transition-colors ${
                    severityFilter === sev
                      ? 'bg-[#B7FF3C]/15 text-[#B7FF3C] border-[#B7FF3C]/40 font-semibold'
                      : 'bg-[#14191C] text-[#929B9E] border-[#242B2E] hover:text-[#F4F7F4]'
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredFindings.map((vuln) => (
              <div
                key={vuln.id}
                className="rounded-xl bg-[#14191C] border border-[#242B2E] p-5 space-y-4 print:border-gray-300 print:bg-white"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#242B2E] pb-3 print:border-gray-200">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs text-[#929B9E] print:text-gray-500 font-bold">{vuln.id}</span>
                    <h3 className="font-semibold text-sm text-[#F4F7F4] print:text-black">{vuln.title}</h3>
                  </div>
                  <Badge
                    variant={
                      vuln.severity === 'Critical' || vuln.severity === 'High'
                        ? 'danger'
                        : vuln.severity === 'Medium'
                        ? 'lime'
                        : vuln.severity === 'Low'
                        ? 'emerald'
                        : 'neutral'
                    }
                  >
                    {vuln.severity} ({vuln.cvssScore.split(' ')[0]})
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[#929B9E] print:text-gray-500 font-mono">OWASP Category:</span>{' '}
                    <span className="text-[#F4F7F4] print:text-black font-medium">{vuln.category}</span>
                  </div>
                  <div>
                    <span className="text-[#929B9E] print:text-gray-500 font-mono">Affected Asset:</span>{' '}
                    <span className="text-[#35D49A] print:text-gray-800 font-mono">{vuln.affectedAsset}</span>
                  </div>
                </div>

                <div className="text-xs space-y-1">
                  <span className="text-[#929B9E] print:text-gray-500 font-mono uppercase font-semibold">Description:</span>
                  <p className="text-[#F4F7F4] print:text-gray-800 leading-relaxed">{vuln.description}</p>
                </div>

                <div className="text-xs space-y-1">
                  <span className="text-[#929B9E] print:text-gray-500 font-mono uppercase font-semibold">Business Impact:</span>
                  <p className="text-[#FF5F65] print:text-red-700 leading-relaxed">{vuln.impact}</p>
                </div>

                <div className="text-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[#929B9E] print:text-gray-500 font-mono uppercase font-semibold">
                      Evidence / Reproduction:
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyEvidence(vuln.id, vuln.evidence)}
                      className="no-print inline-flex items-center gap-1 text-[10px] font-mono text-[#929B9E] hover:text-[#B7FF3C] px-2 py-0.5 rounded bg-[#101418] border border-[#242B2E] transition-colors"
                    >
                      {copiedId === vuln.id ? (
                        <>
                          <Check className="w-3 h-3 text-[#35D49A]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          Copy PoC
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-3.5 rounded-lg bg-[#080A0C] border border-[#242B2E] text-[11px] text-[#35D49A] overflow-x-auto print:bg-gray-100 print:text-black print:border-gray-300">
                    {vuln.evidence}
                  </pre>
                </div>

                <div className="text-xs space-y-2 p-3.5 rounded-lg bg-[#101418] border border-[#35D49A]/30 print:bg-green-50 print:border-green-200">
                  <span className="text-[#35D49A] print:text-green-800 font-mono uppercase font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Recommended Remediation:
                  </span>
                  <p className="text-[#F4F7F4] print:text-gray-800 leading-relaxed">{vuln.remediation}</p>
                  {'codeFix' in vuln && vuln.codeFix && (
                    <div className="pt-2 space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#929B9E] print:text-gray-600">
                        Developer Code Fix:
                      </span>
                      <pre className="p-3 rounded-lg bg-[#080A0C] border border-[#242B2E] text-[11px] text-[#B7FF3C] overflow-x-auto print:bg-gray-100 print:text-black print:border-gray-300">
                        {vuln.codeFix}
                      </pre>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Methodology & Conclusion */}
        <div className="border-t border-[#242B2E] pt-6 space-y-2 text-xs text-[#929B9E] print:text-gray-600 print:border-gray-300">
          <div className="font-mono text-[#F4F7F4] print:text-black uppercase font-semibold">
            Assessment Sign-Off &amp; Verification Retest Policy
          </div>
          <p className="leading-relaxed">
            ZenX Security provides a complimentary 30-day retesting window for all verified high and critical findings. Remediation verification should be requested once developer patches are promoted to staging.
          </p>
        </div>
      </div>
    </div>
  );
};
