'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { AlertCircle, CheckCircle2, ArrowRight, Loader2, Lock } from 'lucide-react';

interface AssessmentFormProps {
  initialService?: string;
}

const ASSESSMENT_OPTIONS = [
  'Comprehensive Penetration Testing',
  'Web Application Penetration Testing',
  'API Security Assessment',
  'Network Security Assessment',
  'Website Security Hardening',
  'Vulnerability Assessment',
  'Security Consulting & Advisory',
  'IT Support & Technical Services',
] as const;

const SERVICE_ALIAS_MAP: Record<string, string> = {
  'penetration testing': 'Comprehensive Penetration Testing',
  'comprehensive penetration testing': 'Comprehensive Penetration Testing',
  'web application security': 'Web Application Penetration Testing',
  'web application penetration testing': 'Web Application Penetration Testing',
  'api security assessment': 'API Security Assessment',
  'network security': 'Network Security Assessment',
  'network security assessment': 'Network Security Assessment',
  'website hardening': 'Website Security Hardening',
  'website security & hardening': 'Website Security Hardening',
  'website security hardening': 'Website Security Hardening',
  'vulnerability assessment': 'Vulnerability Assessment',
  'security consulting': 'Security Consulting & Advisory',
  'security consultation': 'Security Consulting & Advisory',
  'security consulting & advisory': 'Security Consulting & Advisory',
  'security consultation & posture review': 'Security Consulting & Advisory',
  'it support': 'IT Support & Technical Services',
  'it support & hardening': 'IT Support & Technical Services',
  'it support & technical services': 'IT Support & Technical Services',
};

function resolveAssessmentType(raw: string | null | undefined): string {
  if (!raw) return 'Web Application Penetration Testing';
  const trimmed = raw.trim();
  if (!trimmed) return 'Web Application Penetration Testing';
  return SERVICE_ALIAS_MAP[trimmed.toLowerCase()] || '';
}

const DOMAIN_OR_HOST_REGEX =
  /^(?:\*\.)?(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$|^(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)(?:\.(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)){3}(?:\/(?:[0-9]|[12]\d|3[0-2]))?$/;

function validateDomainList(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return 'In-Scope Domain or Hostnames is required and cannot be spaces only.';
  }
  const items = trimmed.split(',').map((item) => item.trim());
  if (items.some((item) => !item || item.includes('://') || item.includes('/') && !DOMAIN_OR_HOST_REGEX.test(item) || /\s/.test(item) || !DOMAIN_OR_HOST_REGEX.test(item))) {
    return 'In-Scope Domain or Hostnames must be a comma-separated list of valid domains, hostnames, or IPv4 addresses (e.g. app.techcorp.com, api.techcorp.com) without URL paths or schemes.';
  }
  return undefined;
}

interface FieldErrors {
  name?: string;
  company?: string;
  email?: string;
  domain?: string;
  assessmentType?: string;
  scope?: string;
}

export const AssessmentForm: React.FC<AssessmentFormProps> = ({ initialService }) => {
  const searchParams = useSearchParams();
  const urlService = searchParams.get('service');
  const activeServiceParam = urlService ?? initialService ?? null;

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    domain: '',
    permittedIps: '',
    excludedSystems: '',
    assessmentType: resolveAssessmentType(activeServiceParam) || 'Web Application Penetration Testing',
    scope: '',
    timeline: 'Within 2-3 weeks',
    budget: '',
    authorizationConfirmed: false,
    privacyConsent: false,
    notes: '',
  });

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [unmatchedServiceNotice, setUnmatchedServiceNotice] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successData, setSuccessData] = useState<{ success: boolean; message: string; emailSent?: boolean } | null>(null);

  // Keep Assessment Type synced with URL query string (including browser Back/Forward)
  useEffect(() => {
    const raw = urlService ?? initialService ?? null;
    if (!raw || !raw.trim()) {
      setUnmatchedServiceNotice('');
      setFormData((prev) => ({
        ...prev,
        assessmentType: 'Web Application Penetration Testing',
      }));
      return;
    }

    const matched = resolveAssessmentType(raw);
    if (!matched) {
      setUnmatchedServiceNotice(
        `The requested service "${raw.trim().slice(0, 60)}" is not on the Assessment Type list — please choose the closest option below.`
      );
      setFormData((prev) => ({ ...prev, assessmentType: '' }));
    } else {
      setUnmatchedServiceNotice('');
      setFormData((prev) => ({ ...prev, assessmentType: matched }));
    }
  }, [urlService, initialService]);

  const validateField = (field: keyof FieldErrors, value: string): string | undefined => {
    const trimmed = value.trim();
    if (field === 'name') {
      if (!trimmed) return 'Full Name is required and cannot be empty or spaces only.';
    }
    if (field === 'company') {
      if (!trimmed) return 'Organization / Company is required and cannot be empty or spaces only.';
    }
    if (field === 'email') {
      if (!trimmed) return 'Business Email is required.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return 'Please enter a valid Business Email address (e.g. name@company.com).';
      }
    }
    if (field === 'domain') {
      return validateDomainList(value);
    }
    if (field === 'assessmentType') {
      if (!trimmed) return 'Please select an Assessment Type.';
    }
    if (field === 'scope') {
      if (!trimmed) return 'Detailed Scope Description is required and cannot be spaces only.';
    }
    return undefined;
  };

  const handleBlur = (field: keyof FieldErrors) => {
    const err = validateField(field, formData[field]);
    setFieldErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const nextErrors: FieldErrors = {
      name: validateField('name', formData.name),
      company: validateField('company', formData.company),
      email: validateField('email', formData.email),
      domain: validateField('domain', formData.domain),
      assessmentType: validateField('assessmentType', formData.assessmentType),
      scope: validateField('scope', formData.scope),
    };
    setFieldErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      setErrorMsg('Please fix the highlighted required fields before submitting.');
      return;
    }

    if (!formData.authorizationConfirmed) {
      setErrorMsg(
        'You must certify explicit legal ownership or verified written authorization to test the designated target systems.'
      );
      return;
    }

    if (!formData.privacyConsent) {
      setErrorMsg(
        'You must agree to the Privacy Policy before submitting your scoping request.'
      );
      return;
    }

    setLoading(true);

    const extraNotes = [
      formData.permittedIps.trim() ? `Permitted IPs/CIDRs: ${formData.permittedIps.trim()}` : '',
      formData.excludedSystems.trim() ? `Excluded Systems: ${formData.excludedSystems.trim()}` : '',
      formData.notes.trim(),
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const res = await fetch('/api/assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          company: formData.company.trim(),
          email: formData.email.trim(),
          domain: formData.domain.trim(),
          assessmentType: formData.assessmentType,
          scope: formData.scope.trim(),
          timeline: formData.timeline,
          budget: formData.budget || 'Prefer not to say',
          authorizationConfirmed: formData.authorizationConfirmed,
          notes: extraNotes,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit assessment request.');
      }

      setSuccessData({
        success: true,
        message: data.message,
        emailSent: Boolean(data?.emailSent),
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
            <li>Formal Rules of Engagement (RoE) confirming IPs, domains, test windows &amp; excluded systems</li>
            <li>Verified written authorization sign-off &amp; safe testing window scheduling</li>
          </ol>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          {!successData.emailSent && (
            <a
              href={`mailto:xerot_c@zenxsecurity.in?subject=${encodeURIComponent(
                `[ZenX Assessment] ${formData.assessmentType} — ${formData.company.trim()}`
              )}&body=${encodeURIComponent(
                [
                  `Name: ${formData.name.trim()}`,
                  `Organization: ${formData.company.trim()}`,
                  `Business Email: ${formData.email.trim()}`,
                  `In-Scope Domains: ${formData.domain.trim()}`,
                  `Assessment Type: ${formData.assessmentType}`,
                  `Timeline: ${formData.timeline}`,
                  `Budget: ${formData.budget || 'Not specified'}`,
                  `Authorization Confirmed: Yes`,
                  '',
                  'Scope Description:',
                  formData.scope.trim(),
                ].join('\n')
              )}`}
              className="btn-primary text-xs py-2.5 px-5 font-mono uppercase font-bold"
            >
              Send Copy via Email App
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              setSuccessData(null);
              setFieldErrors({});
              setFormData({
                name: '',
                company: '',
                email: '',
                domain: '',
                permittedIps: '',
                excludedSystems: '',
                assessmentType: resolveAssessmentType(urlService ?? initialService) || 'Web Application Penetration Testing',
                scope: '',
                timeline: 'Within 2-3 weeks',
                budget: '',
                authorizationConfirmed: false,
                privacyConsent: false,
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
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {errorMsg && (
        <div className="p-4 rounded-lg bg-[#FF5F65]/10 border border-[#FF5F65]/30 text-[#FF5F65] text-xs flex items-center gap-2 animate-fade-in">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {unmatchedServiceNotice && (
        <div className="p-3.5 rounded-lg bg-[#F7D038]/10 border border-[#F7D038]/30 text-[#F7D038] text-xs">
          {unmatchedServiceNotice}
        </div>
      )}

      {/* Contact & Company Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="assess-name" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Full Name <span className="text-[#B7FF3C]">*</span>
          </label>
          <input
            id="assess-name"
            type="text"
            required
            aria-invalid={Boolean(fieldErrors.name)}
            value={formData.name}
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value });
              if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: validateField('name', e.target.value) }));
            }}
            onBlur={() => handleBlur('name')}
            placeholder="e.g. Alex Mercer"
            className="cyber-input"
          />
          {fieldErrors.name && (
            <p className="mt-1 text-[11px] text-[#FF5F65]" role="alert">{fieldErrors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="assess-company" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Organization / Company <span className="text-[#B7FF3C]">*</span>
          </label>
          <input
            id="assess-company"
            type="text"
            required
            aria-invalid={Boolean(fieldErrors.company)}
            value={formData.company}
            onChange={(e) => {
              setFormData({ ...formData, company: e.target.value });
              if (fieldErrors.company) setFieldErrors((p) => ({ ...p, company: validateField('company', e.target.value) }));
            }}
            onBlur={() => handleBlur('company')}
            placeholder="e.g. TechCorp Solutions"
            className="cyber-input"
          />
          {fieldErrors.company && (
            <p className="mt-1 text-[11px] text-[#FF5F65]" role="alert">{fieldErrors.company}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="assess-email" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Business Email <span className="text-[#B7FF3C]">*</span>
          </label>
          <input
            id="assess-email"
            type="email"
            required
            aria-invalid={Boolean(fieldErrors.email)}
            value={formData.email}
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });
              if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: validateField('email', e.target.value) }));
            }}
            onBlur={() => handleBlur('email')}
            placeholder="alex@techcorp.com"
            className="cyber-input"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-[11px] text-[#FF5F65]" role="alert">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="assess-domain" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            In-Scope Domain or Hostnames <span className="text-[#B7FF3C]">*</span>
          </label>
          <input
            id="assess-domain"
            type="text"
            required
            aria-invalid={Boolean(fieldErrors.domain)}
            value={formData.domain}
            onChange={(e) => {
              setFormData({ ...formData, domain: e.target.value });
              if (fieldErrors.domain) setFieldErrors((p) => ({ ...p, domain: validateField('domain', e.target.value) }));
            }}
            onBlur={() => handleBlur('domain')}
            placeholder="e.g. app.techcorp.com, api.techcorp.com"
            className="cyber-input font-mono"
          />
          {fieldErrors.domain && (
            <p className="mt-1 text-[11px] text-[#FF5F65]" role="alert">{fieldErrors.domain}</p>
          )}
        </div>
      </div>

      {/* Rules of Engagement Specific Scope Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="assess-ips" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Permitted IP Addresses / CIDRs (Optional)
          </label>
          <input
            id="assess-ips"
            type="text"
            value={formData.permittedIps}
            onChange={(e) => setFormData({ ...formData, permittedIps: e.target.value })}
            placeholder="e.g. 203.0.113.10, 198.51.100.0/24"
            className="cyber-input font-mono"
          />
        </div>

        <div>
          <label htmlFor="assess-excluded" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Excluded Systems / Out-of-Scope (Optional)
          </label>
          <input
            id="assess-excluded"
            type="text"
            value={formData.excludedSystems}
            onChange={(e) => setFormData({ ...formData, excludedSystems: e.target.value })}
            placeholder="e.g. legacy-db.local, third-party payment gateway"
            className="cyber-input font-mono"
          />
        </div>
      </div>

      {/* Assessment Specifications */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="assess-type" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Assessment Type <span className="text-[#B7FF3C]">*</span>
          </label>
          <select
            id="assess-type"
            required
            aria-invalid={Boolean(fieldErrors.assessmentType)}
            value={formData.assessmentType}
            onChange={(e) => {
              setUnmatchedServiceNotice('');
              setFormData({ ...formData, assessmentType: e.target.value });
              if (fieldErrors.assessmentType) {
                setFieldErrors((p) => ({ ...p, assessmentType: validateField('assessmentType', e.target.value) }));
              }
            }}
            onBlur={() => handleBlur('assessmentType')}
            className="cyber-input"
          >
            <option value="">Select an assessment type...</option>
            {ASSESSMENT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.assessmentType && (
            <p className="mt-1 text-[11px] text-[#FF5F65]" role="alert">{fieldErrors.assessmentType}</p>
          )}
        </div>

        <div>
          <label htmlFor="assess-timeline" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Preferred Timeline / Test Window
          </label>
          <select
            id="assess-timeline"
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
          <label htmlFor="assess-budget" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Target Budget Range (Optional)
          </label>
          <select
            id="assess-budget"
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            className="cyber-input"
          >
            <option value="">Prefer not to say / Select budget</option>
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
        <label htmlFor="assess-scope" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
          Detailed Scope Description <span className="text-[#B7FF3C]">*</span>
        </label>
        <textarea
          id="assess-scope"
          required
          rows={3}
          aria-invalid={Boolean(fieldErrors.scope)}
          value={formData.scope}
          onChange={(e) => {
            setFormData({ ...formData, scope: e.target.value });
            if (fieldErrors.scope) setFieldErrors((p) => ({ ...p, scope: validateField('scope', e.target.value) }));
          }}
          onBlur={() => handleBlur('scope')}
          placeholder="Describe your architecture: number of dynamic web pages, API endpoints, user roles, and whether testing is black-box or authenticated gray-box."
          className="cyber-input"
        />
        {fieldErrors.scope && (
          <p className="mt-1 text-[11px] text-[#FF5F65]" role="alert">{fieldErrors.scope}</p>
        )}
      </div>

      <div>
        <label htmlFor="assess-notes" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
          Additional Notes, Test Windows &amp; Constraints (Optional)
        </label>
        <textarea
          id="assess-notes"
          rows={2}
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          placeholder="e.g. Off-peak testing window, staging server availability, or emergency contacts. Any missing RoE items will be collected prior to signing."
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
            &ldquo;I confirm that I have explicit legal ownership or verified written authorization to request security testing of all systems, domains, and IP addresses listed above.&rdquo;
          </div>
        </label>
        <p className="text-[11px] text-[#929B9E] pl-7">
          Submitting this form does NOT initiate automated attacks or live scanning. Testing begins only after verified written authorization, a Mutual NDA, and formal Rules of Engagement are signed by both parties.
        </p>
      </div>

      {/* Privacy Consent Checkbox */}
      <div className="flex items-start gap-2.5 pt-1">
        <input
          type="checkbox"
          id="assess-privacy-consent"
          required
          checked={formData.privacyConsent}
          onChange={(e) =>
            setFormData({ ...formData, privacyConsent: e.target.checked })
          }
          className="mt-1 w-4 h-4 rounded border-[#242B2E] bg-[#14191C] text-[#B7FF3C] focus:ring-[#B7FF3C]"
        />
        <label htmlFor="assess-privacy-consent" className="text-xs text-[#929B9E] leading-relaxed">
          I agree that ZenX Security may store and process the submitted contact, organization, domain, IP, and scope information strictly for scoping and engagement coordination in accordance with its{' '}
          <Link href="/privacy" className="text-[#B7FF3C] underline hover:text-[#c9ff6a]">
            Privacy Policy
          </Link>
          .
        </label>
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
