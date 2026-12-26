'use client';

import React, { useState } from 'react';
import { CheckCircle2, AlertCircle, Loader2, Send } from 'lucide-react';
import Link from 'next/link';

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: 'Penetration Testing',
    budget: '₹25,000 - ₹50,000 / $300 - $600',
    message: '',
    consent: false,
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.consent) {
      setErrorMsg('You must check the privacy consent box to proceed.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit enquiry.');
      }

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
    return (
      <div className="rounded-xl bg-[#14191C] border border-[#35D49A]/40 p-8 text-center space-y-4 shadow-panel animate-fade-in">
        <div className="w-14 h-14 mx-auto rounded-full bg-[#35D49A]/10 border border-[#35D49A] flex items-center justify-center">
          <CheckCircle2 className="w-7 h-7 text-[#35D49A]" />
        </div>
        <h3 className="font-heading text-xl font-bold text-[#F4F7F4]">
          Message Sent Successfully
        </h3>
        <p className="text-xs text-[#929B9E] max-w-sm mx-auto leading-relaxed">
          Thank you for reaching out to ZenX Security. Our engineering team has received your details and will follow up directly at{' '}
          <span className="text-[#35D49A] font-mono">{formData.email}</span> within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setSuccess(false);
            setFormData({
              name: '',
              company: '',
              email: '',
              phone: '',
              service: 'Penetration Testing',
              budget: '₹25,000 - ₹50,000 / $300 - $600',
              message: '',
              consent: false,
            });
          }}
          className="btn-secondary text-xs"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errorMsg && (
        <div className="p-3.5 rounded-lg bg-[#FF5F65]/10 border border-[#FF5F65]/30 text-[#FF5F65] text-xs flex items-center gap-2 animate-fade-in">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Full Name <span className="text-[#B7FF3C]">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="John Doe"
            className="cyber-input"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Business / Organization (Optional)
          </label>
          <input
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
          <label className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Email Address <span className="text-[#B7FF3C]">*</span>
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="john@example.com"
            className="cyber-input"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Phone / WhatsApp (Optional)
          </label>
          <input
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
          <label className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Service Required <span className="text-[#B7FF3C]">*</span>
          </label>
          <select
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            className="cyber-input"
          >
            <option value="Penetration Testing">Penetration Testing</option>
            <option value="Web Application Security">Web Application Security</option>
            <option value="Network Security">Network Security</option>
            <option value="Vulnerability Assessment">Vulnerability Assessment</option>
            <option value="IT Support">IT Support &amp; Maintenance</option>
            <option value="Security Consulting">Security Consulting</option>
            <option value="Zen Academy">Zen Academy (Education &amp; Courses)</option>
            <option value="Other">Other Security Enquiry</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
            Estimated Budget (Optional)
          </label>
          <select
            value={formData.budget}
            onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            className="cyber-input"
          >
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
        <label className="block text-xs font-mono uppercase tracking-wider text-[#929B9E] mb-1.5">
          Your Message / Technical Scope <span className="text-[#B7FF3C]">*</span>
        </label>
        <textarea
          required
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Tell us about your systems, timelines, or security questions..."
          className="cyber-input"
        />
      </div>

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
