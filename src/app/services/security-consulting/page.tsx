import React from 'react';
import Link from 'next/link';
import { Badge } from '@/components/Badge';
import { Compass, CheckCircle2, ArrowRight, ShieldCheck, MapPin, Target, Users, BookOpen } from 'lucide-react';

export const metadata = {
  title: 'Security Consulting & Advisory',
  description: 'Security decisions should be clear, practical, and actionable. Pragmatic cybersecurity advisory for startups, businesses, and engineering teams.',
};

export default function SecurityConsultingPage() {
  const steps = [
    { num: '01', title: 'Understand the Business', desc: 'Identify your operational goals, business model, customer promises, and compliance requirements.' },
    { num: '02', title: 'Identify Important Assets', desc: 'Map your critical data assets, customer databases, intellectual property, and core dependencies.' },
    { num: '03', title: 'Review Existing Controls', desc: 'Evaluate what security tools, password rules, backup strategies, and access controls are currently in place.' },
    { num: '04', title: 'Prioritize Risks', desc: 'Rank realistic threat vectors by likelihood and business impact rather than abstract theoretical risks.' },
    { num: '05', title: 'Build an Improvement Plan', desc: 'Deliver an achievable 30/60/90-day technical roadmap tailored to your specific budget and resources.' }
  ];

  const services = [
    { title: 'Security Posture Review', desc: 'Comprehensive, high-level evaluation of your organization’s digital footprint and defensive controls.' },
    { title: 'Security Improvement Roadmap', desc: 'Clear, milestone-based action plan showing which technical controls to implement first for maximum risk reduction.' },
    { title: 'Risk Prioritization & Triage', desc: 'Separating low-impact noise from genuine operational risks to focus developer attention where it matters most.' },
    { title: 'Basic Security Policy Guidance', desc: 'Practical, concise security hygiene policies covering password managers, MFA, device loss, and acceptable use.' },
    { title: 'Small Business Security Consulting', desc: 'Cost-effective security architectures designed for startups and growing teams without enterprise overhead.' },
    { title: 'Security Awareness Planning', desc: 'Educational frameworks to train employees against phishing lures, social engineering, and invoice fraud.' },
    { title: 'Infrastructure & Cloud Recommendations', desc: 'Pragmatic configuration guidance for AWS, GCP, Azure, or VPS environments enforcing least privilege.' }
  ];

  return (
    <div className="py-16 sm:py-24 space-y-20">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-6">
          <Badge variant="lime">STRATEGIC CYBERSECURITY ADVISORY</Badge>
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-[#F4F7F4] leading-[1.15]">
            Security Decisions Should Be Clear, Practical, and Actionable.
          </h1>
          <p className="text-base sm:text-lg text-[#929B9E] leading-relaxed">
            You don&apos;t need complex enterprise security jargon to protect your business. ZenX Security provides straightforward, actionable consulting that helps organizations build resilient defenses without unnecessary friction.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/contact?service=Security%20Consulting"
              className="btn-primary text-xs py-3 px-6 font-mono uppercase tracking-wider font-bold"
            >
              Discuss Your Security Goals
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* From Confusion to a Clear Roadmap */}
      <section className="bg-[#101418] border-y border-[#242B2E] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <Badge variant="emerald">PROVEN ADVISORY FRAMEWORK</Badge>
            <h2 className="text-3xl font-heading font-bold text-[#F4F7F4]">
              From Confusion to a Clear Security Roadmap
            </h2>
            <p className="text-xs sm:text-sm text-[#929B9E]">
              A 5-step collaborative process designed to eliminate guesswork and replace anxiety with clarity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {steps.map((step) => (
              <div
                key={step.num}
                className="p-5 rounded-xl bg-[#14191C] border border-[#242B2E] space-y-3 hover:border-[#35D49A]/50 transition-colors"
              >
                <div className="font-mono text-xs font-bold text-[#35D49A]">
                  STEP {step.num}
                </div>
                <h3 className="font-heading font-bold text-sm text-[#F4F7F4]">
                  {step.title}
                </h3>
                <p className="text-[11px] text-[#929B9E] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2">
          <Badge variant="lime">ADVISORY SERVICES</Badge>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F4F7F4]">
            How We Support Your Organization
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item) => (
            <div
              key={item.title}
              className="cyber-card rounded-xl p-6 space-y-3"
            >
              <div className="w-9 h-9 rounded-lg bg-[#101418] border border-[#242B2E] flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-[#B7FF3C]" />
              </div>
              <h3 className="font-heading font-bold text-base text-[#F4F7F4]">
                {item.title}
              </h3>
              <p className="text-xs text-[#929B9E] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#14191C] border border-[#242B2E] p-8 sm:p-12 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F4F7F4]">
            Take the First Step Toward Resilient Security
          </h2>
          <p className="text-xs sm:text-sm text-[#929B9E] max-w-md mx-auto leading-relaxed">
            Get an objective evaluation of your security risks and a clear technical blueprint to strengthen your posture.
          </p>
          <div className="pt-2">
            <Link
              href="/contact?service=Security%20Consulting"
              className="btn-primary text-xs py-3 px-8 font-mono uppercase font-bold"
            >
              Schedule an Advisory Session
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
