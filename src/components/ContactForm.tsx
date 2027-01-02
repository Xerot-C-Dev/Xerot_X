'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import Link from 'next/link';

const SERVICE_OPTIONS = [
  'Comprehensive Penetration Testing',
  'Web Application Penetration Testing',
  'Network Security Assessment',
  'Vulnerability Assessment',
  'Website Security & Hardening',
  'Security Consulting & Advisory',
  'IT Support & Technical Services',
  'Zen Academy (Education & Courses)',
  'ZenX Labs (Research & Demos)',
  'Other Security Enquiry',
] as const;

const SERVICE_ALIAS_MAP: Record<string, string> = {
  'penetration testing': 'Comprehensive Penetration Testing',
  'comprehensive penetration testing': 'Comprehensive Penetration Testing',
  'web application security': 'Web Application Penetration Testing',
  'web application penetration testing': 'Web Application Penetration Testing',
  'network security': 'Network Security Assessment',
  'network security assessment': 'Network Security Assessment',
  'vulnerability assessment': 'Vulnerability Assessment',
  'website hardening': 'Website Security & Hardening',
  'website security & hardening': 'Website Security & Hardening',
  'website security hardening': 'Website Security & Hardening',
  'security consulting': 'Security Consulting & Advisory',
  'security consulting & advisory': 'Security Consulting & Advisory',
  'security consultation': 'Security Consulting & Advisory',
  'security consultation & posture review': 'Security Consulting & Advisory',
  'it support': 'IT Support & Technical Services',
  'it support & maintenance': 'IT Support & Technical Services',
  'it support & hardening': 'IT Support & Technical Services',
  'it support & technical services': 'IT Support & Technical Services',
  'zen academy': 'Zen Academy (Education & Courses)',
  'zen academy (education & courses)': 'Zen Academy (Education & Courses)',
  'zenx labs': 'ZenX Labs (Research & Demos)',
  'other': 'Other Security Enquiry',
  'other security enquiry': 'Other Security Enquiry',
};

function resolveServiceParam(param: string | null): string {
  if (!param) return '';
  const trimmed = param.trim();
  if (!trimmed) return '';
  return SERVICE_ALIAS_MAP[trimmed.toLowerCase()] || '';
}

interface FieldErrors {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

export const ContactForm = () => {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get('service');
  const detailsParam = searchParams.get('details');

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: '',
    budget: '',
    message: '',
    consent: false,
  });

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [unmatchedServiceNotice, setUnmatchedServiceNotice] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);
  const [emailSent, setEmailSent] = useState<boolean | null>(null);

  // Sync URL query params on mount and on Back/Forward navigation
  useEffect(() => {
    const resolved = resolveServiceParam(serviceParam);
    if (serviceParam && serviceParam.trim() && !resolved) {
      setUnmatchedServiceNotice(
        `The requested service "${serviceParam.trim().slice(0, 60)}" is not listed — please select the closest option below.`
      );
      setFormData((prev) => ({ ...prev, service: '' }));
    } else {
      setUnmatchedServiceNotice('');
      setFormData((prev) => ({ ...prev, service: resolved }));
    }

    if (detailsParam && detailsParam.trim()) {
      const cleanDetails = detailsParam.trim().slice(0, 120);
      setFormData((prev) =>
        prev.message.trim()
          ? prev
          : { ...prev, message: `Interested in: ${cleanDetails}\n` }
      );
    }
  }, [serviceParam, detailsParam]);

  const validateField = (field: keyof FieldErrors, value: string): string | undefined => {
    const trimmed = value.trim();
    if (field === 'name') {
      if (!trimmed) return 'Full Name is required and cannot be empty or spaces only.';
    }
    if (field === 'email') {
      if (!trimmed) return 'Email Address is required.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return 'Please enter a valid Email Address (e.g. name@company.com).';
      }
    }
    if (field === 'service') {
      if (!trimmed) return 'Please select a Service Required.';
    }
    if (field === 'message') {
      if (!trimmed) return 'Your Message / Technical Scope is required and cannot be spaces only.';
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
      email: validateField('email', formData.email),
      service: validateField('service', formData.service),
      message: validateField('message', formData.message),
    };
    setFieldErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      setErrorMsg('Please correct the highlighted required fields before submitting.');
      return;
    }

    if (!formData.consent) {
      setErrorMsg('You must check the privacy consent box to proceed.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          name: formData.name.trim(),
          company: formData.company.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          message: formData.message.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit enquiry.');
      }

      setEmailSent(Boolean(data?.emailSent));
      setSuccess(true);
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'An unexpected error occurred.';
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    const mailtoHref = `mailto:xerot_c@zenxsecurity.in?subject=${encodeURIComponent(
      `[ZenX Enquiry] ${formData.service} — ${formData.name.trim()}`
    )}&body=${encodeURIComponent(
      [
        `Name: ${formData.name.trim()}`,
        `Organization: ${formData.company.trim() || 'Not provided'}`,
        `Email: ${formData.email.trim()}`,
        `Phone / WhatsApp: ${formData.phone.trim() || 'Not provided'}`,
        `Service Required: ${formData.service}`,
        `Estimated Budget: ${formData.budget || 'Not provided'}`,
        '',
        'Message / Technical Scope:',
        formData.message.trim(),
      ].join('\n')
    )}`;

    return (
      <div className="rounded-xl bg-[#14191C] border border-[#35D49A]/40 p-8 text-center space-y-4 shadow-panel animate-fade-in">
        <div className="w-14 h-14 mx-auto rounded-full bg-[#35D49A]/10 border border-[#35D49A] flex items-center justify-center">
          <CheckCircle2 className="w-7 h-7 text-[#35D49A]" />
        </div>
        <h3 className="font-heading text-xl font-bold text-[#F4F7F4]">
          {emailSent ? 'Enquiry Sent Successfully' : 'Enquiry Logged — Please Confirm via Email'}
        </h3>
        <p className="text-xs text-[#929B9E] max-w-sm mx-auto leading-relaxed">
          {emailSent ? (
            <>
              Thank you for reaching out to ZenX Security. Our engineering team has received your details and will follow up directly at{' '}
              <span className="text-[#35D49A] font-mono">{formData.email.trim()}</span> within 24 business hours.
            </>
          ) : (
            <>
              Your enquiry was logged in our console, but automatic email delivery is not active yet. Click below to send your pre-filled enquiry directly to{' '}
              <span className="text-[#B7FF3C] font-mono">xerot_c@zenxsecurity.in</span> from your email app.
            </>
          )}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
          <a href={mailtoHref} className="btn-primary text-xs py-2.5 px-5 font-mono uppercase font-bold">
            Open in Email App
          </a>
          <button
            type="button"
            onClick={() => {
              setSuccess(false);
              setEmailSent(null);
              setFieldErrors({});
              setFormData({
                name: '',
                company: '',
                email: '',
                phone: '',
                service: '',
                budget: '',
                message: '',
                consent: false,
              });
            }}
            className="btn-secondary text-xs"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {errorMsg && (
        <div className="p-3.5 rounded-lg bg-[#FF5F65]/10 border border-[#FF5F65]/30 text-[#FF5F65] text-xs flex items-center gap-2 animate-fade-in">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {unmatchedServiceNotice && (
        <div className="p-3 rounded-lg bg-[#F7D038]/10 border border-[#F7D038]/30 text-[#F7D038] text-xs">
          {unmatchedServiceNotice}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Full Name <span className="text-[#B7FF3C]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            aria-invalid={Boolean(fieldErrors.name)}
            value={formData.name}
            onChange={(e) => {
              setFormData({ ...formData, name: e.target.value });
              if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: validateField('name', e.target.value) }));
            }}
            onBlur={() => handleBlur('name')}
            placeholder="John Doe"
            className="cyber-input"
          />
          {fieldErrors.name && (
            <p className="mt-1 text-[11px] text-[#FF5F65]" role="alert">{fieldErrors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-company" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Business / Organization (Optional)
          </label>
          <input
            id="contact-company"
            type="text"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            placeholder="Company or Startup Name"
            className="cyber-input"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Email Address <span className="text-[#B7FF3C]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            aria-invalid={Boolean(fieldErrors.email)}
            value={formData.email}
            onChange={(e) => {
              setFormData({ ...formData, email: e.target.value });
              if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: validateField('email', e.target.value) }));
            }}
            onBlur={() => handleBlur('email')}
            placeholder="john@example.com"
            className="cyber-input"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-[11px] text-[#FF5F65]" role="alert">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Phone / WhatsApp (Optional)
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+91 98765 43210"
            className="cyber-input font-mono"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-service" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Service Required <span className="text-[#B7FF3C]">*</span>
          </label>
          <select
            id="contact-service"
            required
            aria-invalid={Boolean(fieldErrors.service)}
            value={formData.service}
            onChange={(e) => {
              setUnmatchedServiceNotice('');
              setFormData({ ...formData, service: e.target.value });
              if (fieldErrors.service) setFieldErrors((p) => ({ ...p, service: validateField('service', e.target.value) }));
            }}
            onBlur={() => handleBlur('service')}
            className="cyber-input"
          >
            <option value="">Select a service...</option>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.service && (
            <p className="mt-1 text-[11px] text-[#FF5F65]" role="alert">{fieldErrors.service}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-budget" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Estimated Budget (Optional)
          </label>
          <select
            id="contact-budget"
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            className="cyber-input"
          >
            <option value="">Prefer not to say / Select budget</option>
            <option value="Under ₹25,000 / $300">Under ₹25,000 / $300</option>
            <option value="₹25,000 - ₹50,000 / $300 - $600">
              ₹25,000 - ₹50,000 / $300 - $600
            </option>
            <option value="₹50,000 - ₹1,50,000 / $600 - $1,800">
              ₹50,000 - ₹1,50,000 / $600 - $1,800
            </option>
            <option value="₹1,50,000+ / $1,800+">₹1,50,000+ / $1,800+</option>
            <option value="Undetermined / Exploring">Undetermined / Exploring</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
          Your Message / Technical Scope <span className="text-[#B7FF3C]">*</span>
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          aria-invalid={Boolean(fieldErrors.message)}
          value={formData.message}
          onChange={(e) => {
            setFormData({ ...formData, message: e.target.value });
            if (fieldErrors.message) setFieldErrors((p) => ({ ...p, message: validateField('message', e.target.value) }));
          }}
          onBlur={() => handleBlur('message')}
          placeholder="Tell us about your systems, timelines, or security questions..."
          className="cyber-input"
        />
        {fieldErrors.message && (
          <p className="mt-1 text-[11px] text-[#FF5F65]" role="alert">{fieldErrors.message}</p>
        )}
      </div>

      <p className="text-[11px] text-[#929B9E] leading-relaxed">
        All technical work—including security testing, remote assistance, and website or DNS maintenance—is performed only on systems for which you hold explicit legal ownership or verified written authorization.
      </p>

      <div className="flex items-start gap-2.5 pt-1">
        <input
          type="checkbox"
          id="consent-check"
          required
          checked={formData.consent}
          onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
          className="mt-1 w-4 h-4 rounded border-[#242B2E] bg-[#14191C] text-[#B7FF3C] focus:ring-[#B7FF3C]"
        />
        <label htmlFor="consent-check" className="text-xs text-[#929B9E] leading-relaxed">
          I agree that ZenX Security may store and process the submitted information in accordance with its{' '}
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
            Sending Message...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Send Enquiry
          </>
        )}
      </button>
    </form>
  );
};
