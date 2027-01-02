'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  ShieldCheck,
  Copy,
  Check,
} from 'lucide-react';

const BUSINESS_EMAIL = 'xerot_c@zenxsecurity.in';

interface FormState {
  fullName: string;
  businessEmail: string;
  companyName: string;
  companyWebsite: string;
  applicationUrl: string;
  applicationType: string;
  userRoles: string;
  apiTesting: string;
  preferredTimeline: string;
  budgetRange: string;
  projectDescription: string;
  authorizationConfirmed: boolean;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  businessEmail: '',
  companyName: '',
  companyWebsite: '',
  applicationUrl: '',
  applicationType: '',
  userRoles: '',
  apiTesting: '',
  preferredTimeline: '',
  budgetRange: '',
  projectDescription: '',
  authorizationConfirmed: false,
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

function buildSummaryText(data: FormState): string {
  return [
    'ZenX Security — Web Application Security Assessment Enquiry',
    '------------------------------------------------------------',
    `Full Name: ${data.fullName.trim()}`,
    `Business Email: ${data.businessEmail.trim()}`,
    `Company Name: ${data.companyName.trim()}`,
    `Company Website: ${data.companyWebsite.trim()}`,
    `Application URL: ${data.applicationUrl.trim() || 'Not provided'}`,
    `Application Type: ${data.applicationType}`,
    `Number of User Roles: ${data.userRoles}`,
    `API Testing Required: ${data.apiTesting}`,
    `Preferred Timeline: ${data.preferredTimeline}`,
    `Budget Range: ${data.budgetRange || 'Not specified'}`,
    `Authorization Confirmed: ${data.authorizationConfirmed ? 'Yes — Owner / Authorized to request assessment' : 'No'}`,
    '',
    'Project Description:',
    data.projectDescription.trim(),
    '',
    'Note: Do not reply with passwords, API keys, or sensitive credentials via email.',
  ].join('\n');
}

export const WebAppAssessmentEnquiryForm = () => {
  const [formData, setFormData] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);
  const [submittedHref, setSubmittedHref] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string>('');
  const [lastSubmitHash, setLastSubmitHash] = useState<string>('');
  const [formError, setFormError] = useState('');
  const [copied, setCopied] = useState(false);

  const validate = (data: FormState): FieldErrors => {
    const next: FieldErrors = {};
    if (!data.fullName.trim()) next.fullName = 'Full Name is required.';
    if (!data.businessEmail.trim()) {
      next.businessEmail = 'Business Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.businessEmail.trim())) {
      next.businessEmail = 'Enter a valid business email address.';
    }
    if (!data.companyName.trim()) next.companyName = 'Company Name is required.';
    if (!data.companyWebsite.trim()) next.companyWebsite = 'Company Website is required.';
    if (!data.applicationType) next.applicationType = 'Select an application type.';
    if (!data.userRoles) next.userRoles = 'Select the number of user roles.';
    if (!data.apiTesting) next.apiTesting = 'Specify whether API testing is required.';
    if (!data.preferredTimeline) next.preferredTimeline = 'Select a preferred timeline.';
    if (!data.projectDescription.trim()) {
      next.projectDescription = 'Please provide a brief project description.';
    }
    if (!data.authorizationConfirmed) {
      next.authorizationConfirmed =
        'You must confirm ownership or authority to request this assessment.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (loading) return;

    const validationErrors = validate(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setFormError('Please review the highlighted fields before continuing.');
      return;
    }

    const summary = buildSummaryText(formData);
    const submitHash = `${formData.businessEmail.trim().toLowerCase()}|${formData.companyName.trim().toLowerCase()}|${formData.projectDescription.trim()}`;

    if (submitHash === lastSubmitHash && submittedHref) {
      setFormError('This enquiry summary was already prepared. Use the email button below or edit your details.');
      return;
    }

    setLoading(true);

    // Prepare encoded mailto URL (no fake server-storage claim)
    const subject = `[ZenX Web App Assessment] ${formData.companyName.trim()} — ${formData.fullName.trim()}`;
    const mailtoUrl = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(summary)}`;

    setTimeout(() => {
      setLastSubmitHash(submitHash);
      setSubmittedSummary(summary);
      setSubmittedHref(mailtoUrl);
      setLoading(false);
    }, 250);
  };

  const handleCopySummary = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = submittedSummary;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (submittedHref) {
    return (
      <div className="rounded-2xl bg-[#101418] border border-[#35D49A]/40 p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#35D49A]/10 border border-[#35D49A]/40 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 text-[#35D49A]" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-heading font-bold text-[#F4F7F4]">
              Enquiry Email Ready to Send
            </h3>
            <p className="text-xs sm:text-sm text-[#929B9E] leading-relaxed">
              This form prepares a non-sensitive enquiry summary locally in your browser—it does{' '}
              <strong className="text-[#F4F7F4]">not</strong> transmit data to a server or start any testing automatically. Click below to open your email client addressed to{' '}
              <span className="font-mono text-[#35D49A]">{BUSINESS_EMAIL}</span>.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={submittedHref}
            className="btn-primary text-xs py-3 px-6 font-mono uppercase font-bold justify-center"
          >
            <Mail className="w-4 h-4" />
            Open in Email Client
          </a>
          <button
            type="button"
            onClick={handleCopySummary}
            className="btn-secondary text-xs py-3 px-5 font-mono justify-center"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#35D49A]" />
                Summary Copied
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Summary
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setSubmittedHref(null);
              setSubmittedSummary('');
              setFormError('');
            }}
            className="text-xs text-[#929B9E] hover:text-[#F4F7F4] px-3 py-2 font-mono transition-colors"
          >
            Edit Details
          </button>
        </div>

        <pre className="p-4 rounded-xl bg-[#080A0C] border border-[#242B2E] text-[11px] font-mono text-[#929B9E] overflow-x-auto whitespace-pre-wrap">
          {submittedSummary}
        </pre>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Privacy / Credentials Safety Banner */}
      <div className="p-3.5 rounded-xl bg-[#101418] border border-[#242B2E] flex items-start gap-2.5 text-xs text-[#929B9E]">
        <ShieldCheck className="w-4 h-4 text-[#35D49A] shrink-0 mt-0.5" />
        <span>
          <strong className="text-[#F4F7F4]">Do not include secrets:</strong> Never submit passwords, API keys, session tokens, or private credentials in this form. Access details are exchanged securely only after written scope approval and NDA.
        </span>
      </div>

      {formError && (
        <div
          role="alert"
          className="p-3.5 rounded-lg bg-[#FF5F65]/10 border border-[#FF5F65]/30 text-[#FF5F65] text-xs flex items-center gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{formError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="wa-full-name" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Full Name <span className="text-[#B7FF3C]">*</span>
          </label>
          <input
            id="wa-full-name"
            type="text"
            required
            aria-invalid={Boolean(errors.fullName)}
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            placeholder="Your full name"
            className="cyber-input"
          />
          {errors.fullName && <p className="mt-1 text-[11px] text-[#FF5F65]">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="wa-email" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Business Email <span className="text-[#B7FF3C]">*</span>
          </label>
          <input
            id="wa-email"
            type="email"
            required
            aria-invalid={Boolean(errors.businessEmail)}
            value={formData.businessEmail}
            onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })}
            placeholder="name@company.com"
            className="cyber-input"
          />
          {errors.businessEmail && <p className="mt-1 text-[11px] text-[#FF5F65]">{errors.businessEmail}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="wa-company" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Company Name <span className="text-[#B7FF3C]">*</span>
          </label>
          <input
            id="wa-company"
            type="text"
            required
            aria-invalid={Boolean(errors.companyName)}
            value={formData.companyName}
            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
            placeholder="Company or Organization"
            className="cyber-input"
          />
          {errors.companyName && <p className="mt-1 text-[11px] text-[#FF5F65]">{errors.companyName}</p>}
        </div>

        <div>
          <label htmlFor="wa-website" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Company Website <span className="text-[#B7FF3C]">*</span>
          </label>
          <input
            id="wa-website"
            type="text"
            required
            aria-invalid={Boolean(errors.companyWebsite)}
            value={formData.companyWebsite}
            onChange={(e) => setFormData({ ...formData, companyWebsite: e.target.value })}
            placeholder="https://company.com"
            className="cyber-input font-mono"
          />
          {errors.companyWebsite && <p className="mt-1 text-[11px] text-[#FF5F65]">{errors.companyWebsite}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="wa-app-url" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Application URL (Optional)
          </label>
          <input
            id="wa-app-url"
            type="text"
            value={formData.applicationUrl}
            onChange={(e) => setFormData({ ...formData, applicationUrl: e.target.value })}
            placeholder="https://staging.company.com"
            className="cyber-input font-mono"
          />
        </div>

        <div>
          <label htmlFor="wa-app-type" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Application Type <span className="text-[#B7FF3C]">*</span>
          </label>
          <select
            id="wa-app-type"
            required
            aria-invalid={Boolean(errors.applicationType)}
            value={formData.applicationType}
            onChange={(e) => setFormData({ ...formData, applicationType: e.target.value })}
            className="cyber-input"
          >
            <option value="">Select application type...</option>
            <option value="SaaS Web Application">SaaS Web Application</option>
            <option value="E-Commerce Platform">E-Commerce Platform</option>
            <option value="Customer / Client Portal">Customer / Client Portal</option>
            <option value="Internal Web Dashboard">Internal Web Dashboard</option>
            <option value="Web App + REST/GraphQL API">Web App + REST/GraphQL API</option>
            <option value="Other Web Application">Other Web Application</option>
          </select>
          {errors.applicationType && <p className="mt-1 text-[11px] text-[#FF5F65]">{errors.applicationType}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label htmlFor="wa-roles" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            User Roles <span className="text-[#B7FF3C]">*</span>
          </label>
          <select
            id="wa-roles"
            required
            aria-invalid={Boolean(errors.userRoles)}
            value={formData.userRoles}
            onChange={(e) => setFormData({ ...formData, userRoles: e.target.value })}
            className="cyber-input"
          >
            <option value="">Select...</option>
            <option value="1 role">1 role</option>
            <option value="2 roles">2 roles</option>
            <option value="3–5 roles">3–5 roles</option>
            <option value="6+ roles">6+ roles</option>
          </select>
          {errors.userRoles && <p className="mt-1 text-[11px] text-[#FF5F65]">{errors.userRoles}</p>}
        </div>

        <div>
          <label htmlFor="wa-api" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            API Testing? <span className="text-[#B7FF3C]">*</span>
          </label>
          <select
            id="wa-api"
            required
            aria-invalid={Boolean(errors.apiTesting)}
            value={formData.apiTesting}
            onChange={(e) => setFormData({ ...formData, apiTesting: e.target.value })}
            className="cyber-input"
          >
            <option value="">Select...</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
            <option value="Unsure">Unsure</option>
          </select>
          {errors.apiTesting && <p className="mt-1 text-[11px] text-[#FF5F65]">{errors.apiTesting}</p>}
        </div>

        <div>
          <label htmlFor="wa-timeline" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Preferred Timeline <span className="text-[#B7FF3C]">*</span>
          </label>
          <select
            id="wa-timeline"
            required
            aria-invalid={Boolean(errors.preferredTimeline)}
            value={formData.preferredTimeline}
            onChange={(e) => setFormData({ ...formData, preferredTimeline: e.target.value })}
            className="cyber-input"
          >
            <option value="">Select...</option>
            <option value="Within 2 weeks">Within 2 weeks</option>
            <option value="Within 1 month">Within 1 month</option>
            <option value="This quarter">This quarter</option>
            <option value="Exploratory / Planning">Exploratory / Planning</option>
          </select>
          {errors.preferredTimeline && <p className="mt-1 text-[11px] text-[#FF5F65]">{errors.preferredTimeline}</p>}
        </div>

        <div>
          <label htmlFor="wa-budget" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Budget Range (Optional)
          </label>
          <select
            id="wa-budget"
            value={formData.budgetRange}
            onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
            className="cyber-input"
          >
            <option value="">Prefer to discuss</option>
            <option value="Under ₹50,000 / $600">Under ₹50,000 / $600</option>
            <option value="₹50,000 – ₹1,50,000 / $600 – $1,800">₹50,000 – ₹1,50,000 / $600 – $1,800</option>
            <option value="₹1,50,000+ / $1,800+">₹1,50,000+ / $1,800+</option>
            <option value="Custom Scope">Custom Scope</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="wa-desc" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
          Project Description <span className="text-[#B7FF3C]">*</span>
        </label>
        <textarea
          id="wa-desc"
          required
          rows={4}
          aria-invalid={Boolean(errors.projectDescription)}
          value={formData.projectDescription}
          onChange={(e) => setFormData({ ...formData, projectDescription: e.target.value })}
          placeholder="Briefly outline key workflows, staging environment availability, and any compliance or security goals (do not include credentials)."
          className="cyber-input"
        />
        {errors.projectDescription && (
          <p className="mt-1 text-[11px] text-[#FF5F65]">{errors.projectDescription}</p>
        )}
      </div>

      {/* Mandatory Written Authorization Confirmation */}
      <div className="p-4 rounded-xl bg-[#101418] border border-[#35D49A]/30 space-y-2">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            required
            checked={formData.authorizationConfirmed}
            onChange={(e) =>
              setFormData({ ...formData, authorizationConfirmed: e.target.checked })
            }
            className="mt-1 w-4 h-4 rounded border-[#242B2E] bg-[#14191C] text-[#35D49A] focus:ring-[#35D49A]"
          />
          <span className="text-xs text-[#F4F7F4] leading-relaxed">
            &ldquo;I confirm that I am the owner of the specified systems or have authority to request their security assessment.&rdquo;
          </span>
        </label>
        {errors.authorizationConfirmed && (
          <p className="text-[11px] text-[#FF5F65] pl-7">{errors.authorizationConfirmed}</p>
        )}
      </div>

      <p className="text-[11px] text-[#929B9E] leading-relaxed">
        Submitting this form prepares a pre-filled email addressed to{' '}
        <span className="font-mono text-[#35D49A]">{BUSINESS_EMAIL}</span> using your email client. No data is stored on the server by this form and no testing starts automatically. See our{' '}
        <Link href="/privacy" className="text-[#B7FF3C] underline hover:text-[#c9ff6a]">
          Privacy Policy
        </Link>
        .
      </p>

      <button
        type="submit"
        disabled={loading}
        className="w-full btn-primary py-3 font-mono uppercase tracking-wider text-xs font-bold"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Preparing Enquiry Email...
          </>
        ) : (
          <>
            <Mail className="w-4 h-4" />
            Prepare Assessment Enquiry Email
          </>
        )}
      </button>
    </form>
  );
};
