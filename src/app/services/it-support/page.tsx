import React from 'react';
import Link from 'next/link';
import { Badge } from '@/components/Badge';
import { Wrench, CheckCircle2, ArrowRight, Monitor, Wifi, Settings, Laptop, HelpCircle, HardDrive } from 'lucide-react';

export const metadata = {
  title: 'IT Support & Technical Services',
  description: 'Reliable non-security technical services: Windows troubleshooting, system optimization, Wi-Fi networking, software configuration, and workstation setup.',
};

export default function ITSupportPage() {
  const services = [
    { title: 'Windows & OS Troubleshooting', desc: 'Diagnose blue-screen errors, driver conflicts, update failures, and system stability issues across Windows and Linux workstations.' },
    { title: 'Software Installation & Configuration', desc: 'Clean installation, license activation, and secure baseline configuration for office and engineering software suites.' },
    { title: 'System Diagnostics & Optimization', desc: 'Identify resource bottlenecks, resolve high CPU/disk utilization, clean startup items, and improve boot hygiene.' },
    { title: 'Office Wi-Fi & Network Support', desc: 'Configure office routers, resolve IP address collisions, optimize Wi-Fi channel coverage, and troubleshoot connectivity drops.' },
    { title: 'Computer & Workstation Setup', desc: 'Assemble, format, configure, and secure new desktops and laptops for employees and remote team members.' },
    { title: 'Data Backup & Recovery Setup', desc: 'Implement automated local NAS and cloud backup schedules so critical business files are continuously protected.' },
    { title: 'Website Maintenance & Minor Fixes', desc: 'Assistance with domain DNS records, SSL certificate renewals, hosting panel migrations, and basic HTML/JS fixes.' },
    { title: 'Remote Technical Assistance', desc: 'On-demand screen-share sessions via secure software to troubleshoot urgent technical problems quickly.' }
  ];

  return (
    <div className="py-16 sm:py-24 space-y-20">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-6">
          <Badge variant="lime">DEPENDABLE IT SERVICES</Badge>
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-[#F4F7F4] leading-[1.15]">
            Practical IT Support & Technical Services.
          </h1>
          <p className="text-base sm:text-lg text-[#929B9E] leading-relaxed">
            A resilient organization depends on computers and networks that function reliably. ZenX Security provides dependable, transparent technical assistance, workstation configuration, and troubleshooting for businesses and individuals.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/contact?service=IT%20Support"
              className="btn-primary text-xs py-3 px-6 font-mono uppercase tracking-wider font-bold"
            >
              Request IT Assistance
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Scope Disclaimer */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-4 rounded-xl bg-[#14191C] border border-[#242B2E] flex items-center gap-3 text-xs text-[#929B9E]">
          <Settings className="w-5 h-5 text-[#35D49A] flex-shrink-0" />
          <div>
            <strong className="text-[#F4F7F4]">Professional Service &amp; Authorization Notice:</strong> All IT support—including remote screen-share assistance, workstation setup, and website, DNS, SSL, or hosting changes—requires explicit legal ownership or verified written authorization from the system owner. We troubleshoot and optimize your devices using safe, industry-standard practices and do not make exaggerated or fabricated claims of guaranteed performance gains or miracle fixes.
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2">
          <Badge variant="emerald">SERVICE CATALOG</Badge>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F4F7F4]">
            Technical Services We Provide
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((item) => (
            <div
              key={item.title}
              className="cyber-card rounded-xl p-6 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-9 h-9 rounded-lg bg-[#101418] border border-[#242B2E] flex items-center justify-center">
                  <Wrench className="w-4 h-4 text-[#B7FF3C]" />
                </div>
                <h3 className="font-heading font-bold text-base text-[#F4F7F4]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#929B9E] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-[#242B2E]">
                <Link
                  href={`/contact?service=IT%20Support&details=${encodeURIComponent(item.title)}`}
                  className="text-xs font-mono text-[#B7FF3C] hover:underline flex items-center gap-1"
                >
                  Book Service <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#14191C] border border-[#242B2E] p-8 sm:p-12 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F4F7F4]">
            Need Reliable Technical Assistance?
          </h2>
          <p className="text-xs sm:text-sm text-[#929B9E] max-w-md mx-auto leading-relaxed">
            Reach out with your specific computer, software, or network setup requirements for straightforward support.
          </p>
          <div className="pt-2">
            <Link
              href="/contact?service=IT%20Support"
              className="btn-primary text-xs py-3 px-8 font-mono uppercase font-bold"
            >
              Get Technical Help
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
