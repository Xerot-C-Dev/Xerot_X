import React, { Suspense } from 'react';
import Link from 'next/link';
import { Badge } from '@/components/Badge';
import { ContactForm } from '@/components/ContactForm';
import { dbStore } from '@/lib/storage';
import { Mail, MessageSquare, Linkedin, Github, Shield, Clock, Lock, ArrowUpRight } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Contact ZenX Security',
  description: 'Get in touch with ZenX Security for penetration testing scoping, security consulting, IT support, or Zen Academy enquiries.',
};

export default function ContactPage() {
  const settings = dbStore.getSettings();
  const whatsappDigits = settings.whatsappNumber.replace(/[^0-9]/g, '');
  const whatsappHref = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    settings.whatsappPrefill || 'Hello ZenX Security, I am interested in learning more about your security services.'
  )}`;

  return (
    <div className="py-16 sm:py-24 space-y-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Contact Channels & Context */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <Badge variant="lime">DIRECT DISPATCH</Badge>
              <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-[#F4F7F4] leading-[1.15]">
                Let&apos;s Discuss Your Security Posture.
              </h1>
              <p className="text-sm sm:text-base text-[#929B9E] leading-relaxed">
                Have a technical question, require an authorized penetration testing scope, or seeking consulting? Reach out directly using the form or our official communication channels.
              </p>
            </div>

            {/* Direct Channels */}
            <div className="space-y-4 text-xs font-mono">
              <a
                href={`mailto:${settings.businessEmail}`}
                className="flex items-center gap-4 p-4 rounded-xl bg-[#14191C] border border-[#242B2E] hover:border-[#B7FF3C]/50 transition-colors group"
              >
                <div className="p-2.5 rounded-lg bg-[#101418] text-[#B7FF3C] group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] text-[#929B9E] uppercase">Official Business Email</div>
                  <div className="text-sm font-semibold text-[#F4F7F4] group-hover:text-[#B7FF3C] transition-colors">
                    {settings.businessEmail}
                  </div>
                </div>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-[#14191C] border border-[#242B2E] hover:border-[#35D49A]/50 transition-colors group"
              >
                <div className="p-2.5 rounded-lg bg-[#101418] text-[#35D49A] group-hover:scale-110 transition-transform">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="text-[10px] text-[#929B9E] uppercase">WhatsApp Direct Support</div>
                  <div className="text-sm font-semibold text-[#F4F7F4] group-hover:text-[#35D49A] transition-colors">
                    {settings.whatsappNumber}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#929B9E] group-hover:text-[#35D49A]" />
              </a>

              <a
                href={settings.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl bg-[#14191C] border border-[#242B2E] hover:border-[#F4F7F4]/50 transition-colors group"
              >
                <div className="p-2.5 rounded-lg bg-[#101418] text-[#F4F7F4] group-hover:scale-110 transition-transform">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="text-[10px] text-[#929B9E] uppercase">LinkedIn Company Page</div>
                  <div className="text-sm font-semibold text-[#F4F7F4]">
                    {settings.businessName}
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#929B9E]" />
              </a>
            </div>

            {/* Response Promise */}
            <div className="p-4 rounded-xl bg-[#101418] border border-[#242B2E] space-y-2 text-xs">
              <div className="flex items-center gap-2 text-[#35D49A] font-semibold">
                <Clock className="w-4 h-4" />
                Response Time Guarantee:
              </div>
              <p className="text-[#929B9E] leading-relaxed">
                We review inbound security queries continuously and respond to all authorized requests within 24 business hours.
              </p>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 rounded-2xl bg-[#14191C] border border-[#242B2E] p-6 sm:p-10 shadow-2xl space-y-6">
            <div>
              <h2 className="text-xl font-heading font-bold text-[#F4F7F4]">
                Send an Enquiry
              </h2>
              <p className="text-xs text-[#929B9E] mt-1">
                Fill in your details below and an engineer will follow up with you directly.
              </p>
            </div>

            <Suspense
              fallback={
                <div className="py-8 text-center text-xs font-mono text-[#929B9E]">
                  Loading contact form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
