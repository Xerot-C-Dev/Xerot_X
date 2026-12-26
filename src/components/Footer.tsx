import React from 'react';
import Link from 'next/link';
import { Shield, ArrowUpRight, Lock, CheckCircle2, FileCheck2 } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="w-full bg-[#0C1013] border-t border-[#242B2E] text-[#929B9E] text-sm">
      {/* Top Banner / Verification Notice */}
      <div className="border-b border-[#242B2E]/70 bg-[#080A0C]/80 py-3.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs gap-3">
          <div className="flex items-center gap-2.5 text-[#929B9E]">
            <CheckCircle2 className="w-4 h-4 text-[#35D49A] flex-shrink-0" />
            <span>
              <strong className="text-[#F4F7F4]">Legal &amp; Ethical Commitment:</strong> ZenX Security conducts assessments strictly under written authorization and explicit Rules of Engagement.
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[11px] text-[#929B9E] whitespace-nowrap">
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#14191C] border border-[#242B2E]">
              <span className="w-2 h-2 rounded-full bg-[#35D49A] animate-pulse" />
              <span className="text-[#F4F7F4]">STATUS: OPERATIONAL</span>
            </span>
            <Link
              href="/sample-report"
              className="text-[#B7FF3C] hover:underline flex items-center gap-1 font-semibold"
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              Sample Report
              <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-lg bg-[#14191C] border border-[#242B2E] group-hover:border-[#B7FF3C]/60 flex items-center justify-center transition-colors">
                <Shield className="w-4.5 h-4.5 text-[#B7FF3C]" />
              </div>
              <span className="font-heading font-extrabold text-xl tracking-tight text-[#F4F7F4]">
                ZEN<span className="text-[#B7FF3C]">X</span> SECURITY
              </span>
            </Link>

            <p className="text-sm text-[#929B9E] max-w-sm leading-relaxed">
              <span className="text-[#F4F7F4] font-semibold">Secure. Test. Strengthen.</span>
              <br />
              An independent cybersecurity practice delivering scoped penetration testing, web &amp; API security reviews, pragmatic advisory, and technical education.
            </p>

            <div className="pt-1 flex flex-wrap gap-2">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono px-3 py-1.5 rounded-lg bg-[#14191C] border border-[#242B2E] text-[#F4F7F4]">
                <Lock className="w-3.5 h-3.5 text-[#B7FF3C]" />
                Zero-tolerance for unauthorized testing.
              </div>
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="space-y-3.5">
            <h3 className="font-mono text-[11px] uppercase tracking-widest text-[#F4F7F4] font-semibold">
              Services
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/services/penetration-testing" className="hover:text-[#B7FF3C] transition-colors">
                  Penetration Testing
                </Link>
              </li>
              <li>
                <Link href="/services/web-application-security" className="hover:text-[#B7FF3C] transition-colors">
                  Web Application Security
                </Link>
              </li>
              <li>
                <Link href="/services/network-security" className="hover:text-[#B7FF3C] transition-colors">
                  Network Security Assessment
                </Link>
              </li>
              <li>
                <Link href="/services/security-consulting" className="hover:text-[#B7FF3C] transition-colors">
                  Security Consulting &amp; Roadmap
                </Link>
              </li>
              <li>
                <Link href="/services/it-support" className="hover:text-[#B7FF3C] transition-colors">
                  IT Support &amp; Hardening
                </Link>
              </li>
              <li className="pt-1">
                <Link href="/services" className="text-[#B7FF3C] hover:underline inline-flex items-center gap-1 font-medium">
                  All Capabilities <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Explore */}
          <div className="space-y-3.5">
            <h3 className="font-mono text-[11px] uppercase tracking-widest text-[#F4F7F4] font-semibold">
              Explore &amp; Learn
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/projects" className="hover:text-[#B7FF3C] transition-colors">
                  Lab Projects &amp; Portfolio
                </Link>
              </li>
              <li>
                <Link href="/academy" className="hover:text-[#B7FF3C] transition-colors">
                  Zen Academy (Courses)
                </Link>
              </li>
              <li>
                <Link href="/labs" className="hover:text-[#B7FF3C] transition-colors">
                  ZenX Labs (Research &amp; Tools)
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#B7FF3C] transition-colors">
                  Security Insights (Blog)
                </Link>
              </li>
              <li>
                <Link href="/sample-report" className="hover:text-[#B7FF3C] transition-colors">
                  Sample Assessment Report
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#B7FF3C] transition-colors">
                  About ZenX Security
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div className="space-y-3.5">
            <h3 className="font-mono text-[11px] uppercase tracking-widest text-[#F4F7F4] font-semibold">
              Connect
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/contact" className="hover:text-[#B7FF3C] transition-colors">
                  General Contact Form
                </Link>
              </li>
              <li>
                <Link href="/assessment" className="text-[#B7FF3C] hover:underline font-medium">
                  Request Security Assessment
                </Link>
              </li>
              <li>
                <a
                  href="https://linkedin.com/company/zenx-security"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F4F7F4] inline-flex items-center gap-1 transition-colors"
                >
                  LinkedIn <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/zenx-security"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F4F7F4] inline-flex items-center gap-1 transition-colors"
                >
                  GitHub <ArrowUpRight className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal bar */}
        <div className="mt-12 pt-8 border-t border-[#242B2E] flex flex-col md:flex-row items-center justify-between text-xs text-[#929B9E] gap-4">
          <div>
            © {new Date().getFullYear()} ZenX Security. All rights reserved. Built for a safer digital ecosystem.
          </div>
          <div className="flex items-center space-x-6">
            <Link href="/privacy" className="hover:text-[#F4F7F4] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#F4F7F4] transition-colors">
              Terms of Service
            </Link>
            <Link href="/assessment" className="text-[#B7FF3C] hover:underline font-medium">
              Scope an Audit
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
