import Link from 'next/link';
import { ShieldAlert, ArrowLeft, Terminal, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/Badge';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-20">
      <div className="max-w-lg w-full rounded-2xl bg-[#14191C] border border-[#242B2E] p-8 sm:p-10 text-center space-y-6 shadow-panel">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#101418] border border-[#242B2E] flex items-center justify-center text-[#B7FF3C]">
          <ShieldAlert className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <Badge variant="danger">HTTP 404 // ROUTE NOT FOUND</Badge>
          <h1 className="text-3xl font-heading font-extrabold text-[#F4F7F4] pt-2">
            Target Endpoint Not Found
          </h1>
          <p className="text-sm text-[#929B9E] leading-relaxed">
            The resource you requested does not exist, was moved, or lies outside the active application scope.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link href="/" className="btn-primary text-xs font-mono uppercase font-bold w-full sm:w-auto">
            <ArrowLeft className="w-3.5 h-3.5" />
            Return Home
          </Link>
          <Link href="/services" className="btn-secondary text-xs w-full sm:w-auto">
            <Terminal className="w-3.5 h-3.5 text-[#35D49A]" />
            Explore Services
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
