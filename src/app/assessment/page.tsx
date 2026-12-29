import React, { Suspense } from 'react';
import { Badge } from '@/components/Badge';
import { AssessmentForm } from '@/components/AssessmentForm';
import { Lock } from 'lucide-react';

export const metadata = {
  title: 'Request a Security Assessment | ZenX Security',
  description:
    'Initiate a scoped, permission-based security assessment. Full written authorization and explicit rules of engagement required.',
};

export default function AssessmentPage({
  searchParams,
}: {
  searchParams?: { service?: string };
}) {
  return (
    <div className="py-16 sm:py-24 space-y-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <Badge variant="lime">FORMAL ENGAGEMENT SCOPING</Badge>
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-[#F4F7F4] tracking-tight">
            Request a Security Assessment
          </h1>
          <p className="text-sm sm:text-base text-[#929B9E] max-w-2xl mx-auto leading-relaxed">
            Provide your target environment specifications below to begin the assessment scoping lifecycle. All testing is conducted strictly under verified written authorization.
          </p>
        </div>

        {/* Safety & Legal Gate Callout */}
        <div className="p-5 rounded-xl bg-[#14191C] border border-[#242B2E] space-y-2.5 text-xs leading-relaxed">
          <div className="flex items-center gap-2 text-[#35D49A] font-semibold font-mono uppercase">
            <Lock className="w-4 h-4" />
            Zero-Surprise Engagement Guarantee
          </div>
          <p className="text-[#929B9E]">
            Submitting this request does <strong className="text-[#F4F7F4]">not</strong> trigger any automated network traffic, attacks, or vulnerability probes against your assets. After receiving your scope, a ZenX consultant will review your specifications, verify target domain ownership, and coordinate a formal Mutual Non-Disclosure Agreement (NDA) and Rules of Engagement (RoE).
          </p>
        </div>

        {/* The Assessment Scoping Form */}
        <div className="rounded-2xl bg-[#14191C] border border-[#242B2E] p-6 sm:p-10 shadow-panel">
          <Suspense
            fallback={
              <div className="py-8 text-center text-xs font-mono text-[#929B9E]">
                Loading assessment form...
              </div>
            }
          >
            <AssessmentForm initialService={searchParams?.service} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
