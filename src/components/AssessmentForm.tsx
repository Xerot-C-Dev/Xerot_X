'use client';

import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, ArrowRight, Loader2, Lock } from 'lucide-react';

interface AssessmentFormProps {
  initialService?: string;
}

const SERVICE_MAP: Record<string, string> = {
  'Web Application Security': 'Web Application Penetration Testing',
  'Web Application Penetration Testing': 'Web Application Penetration Testing',
  'Penetration Testing': 'Web Application Penetration Testing',
  'API Security Assessment': 'API Security Assessment',
  'Network Security': 'Network Security Assessment',
  'Network Security Assessment': 'Network Security Assessment',
  'Website Hardening': 'Website Security Hardening',
  'Website Security Hardening': 'Website Security Hardening',
  'Vulnerability Assessment': 'Vulnerability Assessment',
  'Security Consulting': 'Security Consultation',
  'Security Consultation': 'Security Consultation',
  'IT Support': 'Security Consultation',
};

export const AssessmentForm: React.FC<AssessmentFormProps> = ({ initialService }) => {
  const defaultType =
    (initialService && SERVICE_MAP[initialService]) || 'Web Application Penetration Testing';

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    domain: '',
    assessmentType: defaultType,
    scope: '',
    timeline: 'Within 2-3 weeks',
    budget: '₹50,000 - ₹1,50,000 / $600 - $1,800',
    authorizationConfirmed: false,
    notes: '',
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successData, setSuccessData] = useState<{ success: boolean; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.authorizationConfirmed) {
      setErrorMsg(
        'You must certify ownership or authorized legal permission to test the designated target systems.'
      );
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit assessment request.');
      }

      setSuccessData({
        success: true,
        message: data.message,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'An unexpected network error occurred.';
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  if (successData) {
    return (
      <div className="rounded-xl bg-[#14191C] border border-[#B7FF3C]/40 p-8 text-center space-y-6 shadow-panel animate-fade-in">
        <div className="w-16 h-16 mx-auto rounded-full bg-[#B7FF3C]/10 border border-[#B7FF3C] flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8 text-[#B7FF3C]" />
        </div>
        <div className="space-y-2">
          <h3 className="font-heading text-2xl font-bold text-[#F4F7F4]">
            Assessment Scoping Received
          </h3>
          <p className="text-sm text-[#929B9E] max-w-md mx-auto leading-relaxed">
            {successData.message}
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#101418] border border-[#242B2E] text-left text-xs space-y-2 font-mono max-w-md mx-auto">
          <div className="text-[#35D49A] font-semibold flex items-center gap-1.5">
            <Lock className="w-4 h-4" />
            Next Steps in the Scoping Lifecycle:
          </div>
          <ol className="list-decimal list-inside space-y-1 text-[#929B9E]">
            <li>Mutual NDA execution protecting proprietary client assets</li>
            <li>Formal Rules of Engagement (RoE) &amp; scope sign-off</li>
            <li>IP address whitelisting &amp; safe testing window scheduling</li>
          </ol>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => {
              setSuccessData(null);
              setFormData({
                name: '',
                company: '',
                email: '',
                domain: '',
                assessmentType: defaultType,
                scope: '',
                timeline: 'Within 2-3 weeks',
                budget: '₹50,000 - ₹1,50,000 / $600 - $1,800',
                authorizationConfirmed: false,
                notes: '',
              });
            }}
            className="btn-secondary text-xs"
          >
            Submit Another Scoping Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {errorMsg && (
        <div className="p-4 rounded-lg bg-[#FF5F65]/10 border border-[#FF5F65]/30 text-[#FF5F65] text-xs flex items-center gap-2 animate-fade-in">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Contact & Company Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Full Name <span className="text-[#B7FF3C]">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g. Alex Mercer"
            className="cyber-input"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Organization / Company <span className="text-[#B7FF3C]">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            placeholder="e.g. TechCorp Solutions"
            className="cyber-input"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Business Email <span className="text-[#B7FF3C]">*</span>
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="alex@techcorp.com"
            className="cyber-input"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            In-Scope Domain or Hostnames <span className="text-[#B7FF3C]">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.domain}
            onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
            placeholder="e.g. app.techcorp.com, api.techcorp.com"
            className="cyber-input font-mono"
          />
        </div>
      </div>

      {/* Assessment Specifications */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Assessment Type <span className="text-[#B7FF3C]">*</span>
          </label>
          <select
            value={formData.assessmentType}
            onChange={(e) => setFormData({ ...formData, assessmentType: e.target.value })}
            className="cyber-input"
          >
            <option value="Web Application Penetration Testing">
              Web Application Penetration Testing
            </option>
            <option value="API Security Assessment">API Security Assessment</option>
            <option value="Network Security Assessment">Network Security Assessment</option>
            <option value="Website Security Hardening">Website Security Hardening</option>
            <option value="Vulnerability Assessment">Vulnerability Assessment</option>
            <option value="Security Consultation">Security Consultation &amp; Posture Review</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Preferred Timeline
          </label>
          <select
            value={formData.timeline}
            onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
            className="cyber-input"
          >
            <option value="Immediately (Within 7 Days)">Immediately (Within 7 Days)</option>
            <option value="Within 2-3 weeks">Within 2-3 weeks</option>
            <option value="Next Month">Next Month</option>
            <option value="Flexible / Exploratory">Flexible / Exploratory</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Target Budget Range
          </label>
          <select
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            className="cyber-input"
          >
            <option value="Under ₹50,000 / $600">Under ₹50,000 / $600</option>
            <option value="₹50,000 - ₹1,50,000 / $600 - $1,800">
              ₹50,000 - ₹1,50,000 / $600 - $1,800
            </option>
            <option value="₹1,50,000 - ₹3,00,000 / $1,800 - $3,500">
              ₹1,50,000 - ₹3,00,000 / $1,800 - $3,500
            </option>
            <option value="Enterprise / Custom Scope">Enterprise / Custom Scope</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
          Detailed Scope Description <span className="text-[#B7FF3C]">*</span>
        </label>
        <textarea
          required
          rows={3}
          value={formData.scope}
          onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
          placeholder="Describe your architecture: number of dynamic web pages, endpoints, user roles (e.g. Admin vs Customer), whether testing is black-box or authenticated gray-box."
          className="cyber-input"
        />
      </div>

      <div>
        <label className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
          Additional Notes or Operational Constraints (Optional)
        </label>
        <textarea
          rows={2}
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="e.g. Off-peak testing required, staging server available, third-party hosting constraints."
          className="cyber-input"
        />
      </div>

      {/* Mandatory Authorization Confirmation Checkbox */}
      <div className="p-4 rounded-xl bg-[#101418] border border-[#B7FF3C]/30 space-y-2">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            required
            checked={formData.authorizationConfirmed}
            onChange={(e) =>
              setFormData({ ...formData, authorizationConfirmed: e.target.checked })
            }
            className="mt-1 w-4 h-4 rounded border-[#242B2E] bg-[#14191C] text-[#B7FF3C] focus:ring-[#B7FF3C] focus:ring-offset-[#080A0C]"
          />
          <div className="text-xs text-[#F4F7F4] leading-relaxed">
            <span className="font-semibold text-[#B7FF3C]">
              MANDATORY AUTHORIZATION CONFIRMATION:
            </span>{' '}
            &ldquo;I confirm that I am the owner of the systems listed above or have explicit written authority to request security testing of those systems.&rdquo;
          </div>
        </label>
        <p className="text-[11px] text-[#929B9E] pl-7">
          Submitting this form does NOT initiate automated attacks or live scanning. Testing begins only after a bilateral Agreement and formal Rules of Engagement are signed.
        </p>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full btn-primary py-3 font-mono uppercase tracking-wider text-xs font-bold"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Validating &amp; Logging Scope...
          </>
        ) : (
          <>
            Submit Security Assessment Request
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
};
