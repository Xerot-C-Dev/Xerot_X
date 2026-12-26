import React from 'react';
import { Badge } from '@/components/Badge';
import { ReportViewer } from '@/components/ReportViewer';
import { Shield, FileCheck2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Sample Security Assessment Report | ZenX Security Deliverables',
  description: 'Inspect our standardized security assessment report structure: executive summaries, CVSS severity metrics, proof-of-concept evidence, and remediation steps.',
};

export default function SampleReportPage() {
  return (
    <div className="py-16 sm:py-24 space-y-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-4">
          <Badge variant="lime">TRANSPARENT DELIVERABLES</Badge>
          <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#F4F7F4]">
            Sample Security Assessment Report
          </h1>
          <p className="text-sm sm:text-base text-[#929B9E] max-w-3xl leading-relaxed">
            We believe organizations should know exactly what technical deliverables they will receive before commissioning a security assessment. Review our standardized report format below—featuring executive overviews, CVSS v3.1 scoring, and developer code fixes.
          </p>
        </div>

        {/* Report Viewer Component */}
        <ReportViewer />

        {/* Bottom Scoping Prompt */}
        <div className="p-8 rounded-2xl bg-[#14191C] border border-[#242B2E] flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-heading font-bold text-lg text-[#F4F7F4]">
              Ready to Scope an Assessment for Your Systems?
            </h3>
            <p className="text-xs text-[#929B9E]">
              Get a tailored assessment proposal and strict written rules of engagement.
            </p>
          </div>
          <Link
            href="/assessment"
            className="btn-primary text-xs py-3 px-6 font-mono uppercase font-bold whitespace-nowrap"
          >
            Request Security Assessment
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
