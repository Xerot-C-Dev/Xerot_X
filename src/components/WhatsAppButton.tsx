'use client';

import React, { useState, useEffect } from 'react';
import { MessageSquare, X, ArrowUpRight } from 'lucide-react';

interface WhatsAppButtonProps {
  customMessage?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ customMessage }) => {
  const [phoneNumber, setPhoneNumber] = useState('+919876543210');
  const [prefill, setPrefill] = useState(
    'Hello ZenX Security, I am interested in learning more about your security services.'
  );
  const [isOpen, setIsOpen] = useState(false);
  const [hasDismissed, setHasDismissed] = useState(false);

  useEffect(() => {
    fetch('/api/admin/settings', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data?.settings?.whatsappNumber) {
          setPhoneNumber(data.settings.whatsappNumber);
        }
        if (data?.settings?.whatsappPrefill) {
          setPrefill(data.settings.whatsappPrefill);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const message = customMessage || prefill;

  const whatsappUrl = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end no-print">
      {/* Tooltip / Prompt popup */}
      {!hasDismissed && isOpen && (
        <div className="mb-3 w-72 rounded-xl bg-[#14191C] border border-[#242B2E] p-4 shadow-panel animate-slide-up">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#35D49A] animate-pulse" />
              <span className="text-xs font-mono font-semibold text-[#F4F7F4] uppercase tracking-wider">
                ZenX Direct Dispatch
              </span>
            </div>
            <button
              onClick={() => {
                setIsOpen(false);
                setHasDismissed(true);
              }}
              className="text-[#929B9E] hover:text-[#F4F7F4] p-0.5 rounded transition-colors"
              aria-label="Dismiss chat prompt"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="mt-2 text-xs text-[#929B9E] leading-relaxed">
            Have a question regarding security scoping, Zen Academy, or technical support? Connect with our engineering desk on WhatsApp.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-lg bg-[#35D49A] hover:bg-[#2bc28a] text-[#080A0C] font-semibold text-xs transition-colors"
          >
            Start WhatsApp Chat
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {/* Main Trigger Button */}
      <div className="relative group">
        <button
          type="button"
          onClick={() => {
            setHasDismissed(false);
            setIsOpen((prev) => !prev);
          }}
          onMouseEnter={() => !hasDismissed && setIsOpen(true)}
          className="flex items-center justify-center w-14 h-14 rounded-full bg-[#14191C] border border-[#35D49A]/40 text-[#35D49A] shadow-lg shadow-black/70 hover:scale-105 hover:border-[#35D49A] hover:shadow-[0_0_24px_rgba(53,212,154,0.35)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35D49A]"
          aria-label="Chat with ZenX Security on WhatsApp"
          aria-expanded={isOpen}
        >
          <MessageSquare className="w-6 h-6 fill-[#35D49A]/15" />
          <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-[#35D49A] rounded-full ring-2 ring-[#080A0C] animate-ping" />
          <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-[#35D49A] rounded-full ring-2 ring-[#080A0C]" />
        </button>
      </div>
    </div>
  );
};
