import React from 'react';
import Link from 'next/link';
import { Badge } from '@/components/Badge';
import { Shield, Target, Compass, BookOpen, Lock, Terminal, CheckCircle2, User, Linkedin, Github, Mail, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'About ZenX Security | Building a Safer Digital Environment',
  description: 'Learn about ZenX Security: our mission, values, founder profile, and dedication to responsible, permission-based security testing and education.',
};

export default function AboutPage() {
  const values = [
    { title: 'Responsible Security', desc: 'We only conduct testing with explicit, verified written authorization and clear rules of engagement.' },
    { title: 'Transparency', desc: 'No fear-mongering or confusing enterprise jargon. We explain risks honestly and deliver clear proof.' },
    { title: 'Continuous Learning', desc: 'Cyber threats evolve daily. We continually research emerging attack surfaces, tooling, and defenses.' },
    { title: 'Practical Solutions', desc: 'A finding is only useful if it can be fixed. We provide practical remediation blueprints developers can use.' },
    { title: 'Privacy First', desc: 'Client systems and proprietary data are treated with absolute confidentiality under binding NDAs.' },
    { title: 'Ethical Testing', desc: 'We operate strictly as white-hat security researchers dedicated to defending organizations, not harming them.' }
  ];

  return (
    <div className="py-16 sm:py-24 space-y-20">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Badge variant="lime">ABOUT ZENX SECURITY</Badge>
        <div className="max-w-3xl space-y-4">
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-[#F4F7F4] leading-[1.15]">
            Building a Safer Digital Environment.
          </h1>
          <p className="text-base sm:text-lg text-[#929B9E] leading-relaxed">
            ZenX Security is an emerging independent cybersecurity initiative focused on practical security testing, technical services, research, and cybersecurity education. Our goal is to make security understandable, actionable, and accessible.
          </p>
        </div>
      </section>

      {/* Mission & Approach */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl bg-[#14191C] border border-[#242B2E] space-y-4">
            <div className="w-10 h-10 rounded-lg bg-[#101418] border border-[#242B2E] flex items-center justify-center">
              <Target className="w-5 h-5 text-[#B7FF3C]" />
            </div>
            <h2 className="text-2xl font-heading font-bold text-[#F4F7F4]">
              Our Mission
            </h2>
            <p className="text-sm text-[#929B9E] leading-relaxed">
              Help businesses, startups, website owners, and individuals understand their cybersecurity risks, improve their security posture, and protect their digital assets through responsible security testing, technical services, and education.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-[#14191C] border border-[#242B2E] space-y-4">
            <div className="w-10 h-10 rounded-lg bg-[#101418] border border-[#242B2E] flex items-center justify-center">
              <Compass className="w-5 h-5 text-[#35D49A]" />
            </div>
            <h2 className="text-2xl font-heading font-bold text-[#F4F7F4]">
              Our Approach
            </h2>
            <p className="text-sm text-[#929B9E] leading-relaxed">
              We reject the illusion that security requires expensive enterprise retainers or fear-based sales tactics. We focus on real-world threat models, automated and manual analysis, verifiable evidence, and transparent client partnerships.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#101418] border-y border-[#242B2E] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <Badge variant="emerald">GUIDING PRINCIPLES</Badge>
            <h2 className="text-3xl font-heading font-bold text-[#F4F7F4]">
              Our Core Values
            </h2>
            <p className="text-xs sm:text-sm text-[#929B9E]">
              Every assessment, course, and technical consultation is guided by these six pillars.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="p-6 rounded-xl bg-[#14191C] border border-[#242B2E] space-y-2 hover:border-[#B7FF3C]/30 transition-colors"
              >
                <div className="font-heading font-bold text-base text-[#F4F7F4] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#B7FF3C]" />
                  {v.title}
                </div>
                <p className="text-xs text-[#929B9E] leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Profile Section (Fully editable placeholder without fake claims) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#14191C] border border-[#242B2E] p-8 sm:p-12 space-y-6">
          <Badge variant="lime">LEADERSHIP & PRACTICE LEAD</Badge>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-4 space-y-4">
              <div className="w-24 h-24 rounded-2xl bg-[#101418] border border-[#242B2E] flex items-center justify-center text-[#B7FF3C]">
                <User className="w-12 h-12" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-xl text-[#F4F7F4]">
                  Practice Lead & Founder
                </h3>
                <p className="text-xs font-mono text-[#35D49A]">
                  ZenX Security Initiative
                </p>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://linkedin.com/company/zenx-security"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-[#101418] border border-[#242B2E] text-[#929B9E] hover:text-[#B7FF3C] transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://github.com/zenx-security"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-[#101418] border border-[#242B2E] text-[#929B9E] hover:text-[#B7FF3C] transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <Link
                  href="/contact"
                  className="p-2 rounded-lg bg-[#101418] border border-[#242B2E] text-[#929B9E] hover:text-[#B7FF3C] transition-colors"
                  aria-label="Contact Email"
                >
                  <Mail className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="md:col-span-8 space-y-4 text-xs sm:text-sm text-[#929B9E] leading-relaxed">
              <p>
                ZenX Security was founded with a straightforward conviction: digital security should be grounded in rigorous technical testing and authentic defensive hygiene, not corporate theater.
              </p>
              <p>
                Focusing on web application security, perimeter vulnerability discovery, and technical education, our research and assessments bridge the gap between abstract vulnerability metrics and practical developer remediation.
              </p>
              
              <div className="pt-2">
                <div className="text-xs font-mono uppercase text-[#F4F7F4] font-semibold mb-2">
                  Technical Core Competencies:
                </div>
                <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                  {['Web App Penetration Testing', 'OWASP Top 10', 'API Security (REST/GraphQL)', 'Network Scanning & Recon', 'Linux Hardening (CIS)', 'Python Automation', 'Technical Documentation'].map((skill) => (
                    <span key={skill} className="px-2.5 py-1 rounded bg-[#101418] border border-[#242B2E] text-[#F4F7F4]">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 rounded-2xl bg-gradient-to-r from-[#14191C] to-[#101418] border border-[#242B2E] text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F4F7F4]">
            Let&apos;s Strengthen Your Digital Posture
          </h2>
          <p className="text-xs sm:text-sm text-[#929B9E] max-w-md mx-auto">
            Discuss your security goals, schedule a technical consultation, or scope an assessment.
          </p>
          <div className="pt-2 flex justify-center gap-4">
            <Link href="/contact" className="btn-secondary text-xs py-2.5 px-6">
              Contact Us
            </Link>
            <Link href="/assessment" className="btn-primary text-xs py-2.5 px-6 font-mono uppercase font-bold">
              Scope an Assessment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
