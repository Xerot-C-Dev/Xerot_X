'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RotateCcw, ArrowLeft } from 'lucide-react';
import { Badge } from '@/components/Badge';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error boundary caught:', error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-20">
      <div className="max-w-lg w-full rounded-2xl bg-[#14191C] border border-[#FF5F65]/30 p-8 sm:p-10 text-center space-y-6 shadow-panel">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#FF5F65]/10 border border-[#FF5F65]/30 flex items-center justify-center text-[#FF5F65]">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <Badge variant="danger">RUNTIME EXCEPTION</Badge>
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#F4F7F4] pt-2">
            Something Went Wrong
          </h1>
          <p className="text-sm text-[#929B9E] leading-relaxed">
            An unexpected error occurred while rendering this view. No sensitive data was exposed.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={reset}
            className="btn-primary text-xs font-mono uppercase font-bold w-full sm:w-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Try Again
          </button>
          <Link href="/" className="btn-secondary text-xs w-full sm:w-auto">
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
