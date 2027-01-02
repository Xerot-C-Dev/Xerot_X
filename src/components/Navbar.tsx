'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Shield,
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  Globe,
  Network,
  ShieldAlert,
  Compass,
  Wrench,
  Layers,
  FileCheck2,
} from 'lucide-react';
import { cn } from '@/lib/utils';

export const Navbar = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
    setServicesDropdown(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesDropdown(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '/' },
    {
      name: 'Services',
      href: '/services',
      hasDropdown: true,
      subItems: [
        {
          name: 'All Capabilities',
          href: '/services',
          desc: 'Complete cybersecurity service catalog',
          icon: Layers,
        },
        {
          name: 'Web Application Security Assessment',
          href: '/services/web-application-security-assessment',
          desc: 'Flagship scoped web app & API assessment',
          icon: Globe,
        },
        {
          name: 'Comprehensive Penetration Testing',
          href: '/services/penetration-testing',
          desc: 'Scoped offensive security assessments',
          icon: ShieldAlert,
        },
        {
          name: 'Web Application Penetration Testing',
          href: '/services/web-application-security',
          desc: 'OWASP-aligned web & API testing',
          icon: Globe,
        },
        {
          name: 'Network Security Assessment',
          href: '/services/network-security',
          desc: 'Exposure, port & perimeter analysis',
          icon: Network,
        },
        {
          name: 'Security Consulting & Advisory',
          href: '/services/security-consulting',
          desc: 'Pragmatic roadmaps & policy guidance',
          icon: Compass,
        },
        {
          name: 'IT Support & Technical Services',
          href: '/services/it-support',
          desc: 'Workstation, OS & technical hardening',
          icon: Wrench,
        },
      ],
    },
    { name: 'Projects', href: '/projects' },
    { name: 'Academy', href: '/academy' },
    { name: 'Labs', href: '/labs' },
    { name: 'Insights', href: '/blog' },
    { name: 'About', href: '/about' },
  ];

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 w-full transition-all duration-300 backdrop-blur-xl border-b',
          scrolled
            ? 'bg-[#080A0C]/92 border-[#242B2E] shadow-lg shadow-black/50 py-2.5'
            : 'bg-[#080A0C]/80 border-[#242B2E]/40 py-3.5'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2">
            {/* Brand Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 sm:gap-2.5 group focus-visible:outline-none shrink-0"
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#14191C] border border-[#242B2E] group-hover:border-[#B7FF3C]/70 group-hover:shadow-[0_0_16px_-4px_rgba(183,255,60,0.4)] flex items-center justify-center transition-all duration-200">
                <Shield className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#B7FF3C] transition-transform duration-200 group-hover:scale-105" />
              </div>
              <div className="flex items-center">
                <span className="font-heading font-extrabold text-lg sm:text-xl tracking-tight text-[#F4F7F4] flex items-center">
                  ZEN<span className="text-[#B7FF3C]">X</span>
                  <span className="ml-1.5 sm:ml-2 text-[9px] sm:text-[10px] px-1.5 py-0.5 rounded bg-[#14191C] border border-[#242B2E] text-[#929B9E] font-mono font-semibold uppercase tracking-widest">
                    SEC
                  </span>
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1" aria-label="Primary Navigation">
              {navLinks.map((link) => {
                const isActive = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);

                if (link.hasDropdown) {
                  return (
                    <div
                      key={link.name}
                      className="relative"
                      onMouseEnter={() => setServicesDropdown(true)}
                      onMouseLeave={() => setServicesDropdown(false)}
                    >
                      <Link
                        href={link.href}
                        aria-expanded={servicesDropdown}
                        aria-haspopup="true"
                        className={cn(
                          'flex items-center gap-1 px-3 py-1.5 text-sm font-medium rounded-md transition-colors',
                          isActive
                            ? 'text-[#B7FF3C] bg-[#14191C] border border-[#242B2E]'
                            : 'text-[#929B9E] hover:text-[#F4F7F4] hover:bg-[#101418] border border-transparent'
                        )}
                      >
                        {link.name}
                        <ChevronDown
                          className={cn(
                            'w-3.5 h-3.5 transition-transform duration-200',
                            servicesDropdown && 'rotate-180 text-[#B7FF3C]'
                          )}
                        />
                      </Link>

                      {/* Services Mega Dropdown */}
                      {servicesDropdown && (
                        <div className="absolute top-full left-0 pt-2 w-80 z-50 animate-slide-down">
                          <div className="rounded-xl bg-[#14191C] border border-[#242B2E] shadow-panel p-2 overflow-hidden">
                            <div className="px-2.5 py-1.5 text-[10px] font-mono uppercase tracking-wider text-[#5A6468] border-b border-[#242B2E]/60 mb-1">
                              Security Capabilities
                            </div>
                            <div className="space-y-0.5">
                              {link.subItems?.map((sub) => {
                                const SubIcon = sub.icon;
                                return (
                                  <Link
                                    key={sub.name}
                                    href={sub.href}
                                    className="flex items-start gap-2.5 p-2.5 rounded-lg hover:bg-[#101418] border border-transparent hover:border-[#242B2E] transition-all group"
                                  >
                                    <div className="mt-0.5 p-1.5 rounded-md bg-[#101418] border border-[#242B2E] text-[#929B9E] group-hover:text-[#B7FF3C] group-hover:border-[#B7FF3C]/30 transition-colors">
                                      <SubIcon className="w-3.5 h-3.5" />
                                    </div>
                                    <div>
                                      <div className="text-xs font-semibold text-[#F4F7F4] group-hover:text-[#B7FF3C] transition-colors">
                                        {sub.name}
                                      </div>
                                      <div className="text-[11px] text-[#929B9E] mt-0.5 leading-snug">
                                        {sub.desc}
                                      </div>
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>
                            <div className="mt-2 pt-2 border-t border-[#242B2E]/80 flex items-center justify-between px-2 pb-1">
                              <Link
                                href="/sample-report"
                                className="text-[11px] font-mono text-[#35D49A] hover:underline flex items-center gap-1"
                              >
                                <FileCheck2 className="w-3 h-3" />
                                Sample Report
                              </Link>
                              <Link
                                href="/assessment"
                                className="text-[11px] font-mono text-[#B7FF3C] hover:underline flex items-center gap-1"
                              >
                                Scope Audit <ArrowRight className="w-3 h-3" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={cn(
                      'px-3 py-1.5 text-sm font-medium rounded-md transition-colors border',
                      isActive
                        ? 'text-[#B7FF3C] bg-[#14191C] border-[#242B2E]'
                        : 'text-[#929B9E] hover:text-[#F4F7F4] hover:bg-[#101418] border-transparent'
                    )}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action Buttons (Desktop) */}
            <div className="hidden lg:flex items-center space-x-3">
              <Link
                href="/contact"
                className="text-sm font-medium text-[#929B9E] hover:text-[#F4F7F4] px-3 py-1.5 rounded-md hover:bg-[#101418] transition-colors"
              >
                Contact
              </Link>
              <Link
                href="/assessment"
                className="btn-primary text-xs py-2 px-4 uppercase tracking-wider font-mono font-bold"
              >
                Request Assessment
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2 shrink-0">
              <Link
                href="/assessment"
                className="btn-primary text-[11px] py-1.5 px-3 font-mono uppercase font-bold"
              >
                Assess
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="p-2 rounded-lg text-[#F4F7F4] bg-[#14191C] hover:bg-[#1C2225] border border-[#242B2E] transition-colors"
                aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Drawer — rendered outside <header> so backdrop-filter never clips position:fixed */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="lg:hidden fixed inset-0 z-[100] flex flex-col bg-[#080A0C] text-[#F4F7F4] h-dvh w-screen overflow-hidden animate-fade-in"
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-[#242B2E] bg-[#0C1013] shrink-0">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2"
            >
              <div className="w-8 h-8 rounded-lg bg-[#14191C] border border-[#242B2E] flex items-center justify-center">
                <Shield className="w-4 h-4 text-[#B7FF3C]" />
              </div>
              <span className="font-heading font-extrabold text-lg tracking-tight text-[#F4F7F4] flex items-center">
                ZEN<span className="text-[#B7FF3C]">X</span>
                <span className="ml-1.5 text-[9px] px-1.5 py-0.5 rounded bg-[#14191C] border border-[#242B2E] text-[#929B9E] font-mono font-semibold uppercase tracking-widest">
                  SEC
                </span>
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-lg text-[#F4F7F4] bg-[#14191C] hover:bg-[#1C2225] border border-[#242B2E] transition-colors"
              aria-label="Close Navigation Menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Scrollable Links */}
          <nav className="flex-1 overflow-y-auto px-4 py-5 space-y-2" aria-label="Mobile Navigation Links">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#5A6468] px-3 pb-1">
              Navigation
            </div>

            {navLinks.map((link) => {
              const isActive = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);

              if (link.hasDropdown) {
                return (
                  <div key={link.name} className="space-y-1">
                    <div className="flex items-center gap-1">
                      <Link
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          'flex-1 px-3.5 py-3 text-base font-medium rounded-lg transition-colors',
                          isActive
                            ? 'text-[#B7FF3C] bg-[#14191C] border border-[#242B2E]'
                            : 'text-[#F4F7F4] hover:bg-[#101418]'
                        )}
                      >
                        {link.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        className="p-3 rounded-lg bg-[#101418] border border-[#242B2E] text-[#929B9E] hover:text-[#B7FF3C]"
                        aria-label="Toggle Services Submenu"
                        aria-expanded={mobileServicesOpen}
                      >
                        <ChevronDown
                          className={cn(
                            'w-4 h-4 transition-transform duration-200',
                            mobileServicesOpen && 'rotate-180 text-[#B7FF3C]'
                          )}
                        />
                      </button>
                    </div>

                    {mobileServicesOpen && (
                      <div className="pl-3 mt-1 space-y-1 border-l border-[#242B2E] ml-4">
                        {link.subItems?.map((sub) => (
                          <Link
                            key={sub.name}
                            href={sub.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-2 px-3 rounded-md text-sm text-[#929B9E] hover:text-[#B7FF3C] hover:bg-[#101418] transition-colors"
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'block px-3.5 py-3 text-base font-medium rounded-lg transition-colors',
                    isActive
                      ? 'text-[#B7FF3C] bg-[#14191C] border border-[#242B2E]'
                      : 'text-[#F4F7F4] hover:bg-[#101418]'
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Drawer Sticky Bottom CTAs */}
          <div className="p-4 border-t border-[#242B2E] bg-[#0C1013] space-y-2.5 shrink-0">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full btn-secondary text-center justify-center text-sm py-2.5"
            >
              General Contact
            </Link>
            <Link
              href="/assessment"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full btn-primary text-center justify-center text-sm py-2.5 font-mono uppercase font-bold"
            >
              Request Security Assessment
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </>
  );
};
