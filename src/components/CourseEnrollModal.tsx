'use client';

import React, { useState, useEffect } from 'react';
import { CourseItem } from '@/lib/types';
import { X, CheckCircle2, Loader2, BookOpen, AlertCircle } from 'lucide-react';

interface CourseEnrollModalProps {
  course: CourseItem | null;
  onClose: () => void;
}

export const CourseEnrollModal: React.FC<CourseEnrollModalProps> = ({ course, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    background: 'Beginner / Student',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!course) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [course, onClose]);

  if (!course) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const res = await fetch('/api/academy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          courseTitle: course.title,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit registration.');
      }

      setSuccess(true);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'An error occurred.';
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-enroll-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-2xl bg-[#14191C] border border-[#242B2E] shadow-panel overflow-hidden p-6 sm:p-7 animate-slide-up"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close registration modal"
          className="absolute top-4 right-4 text-[#929B9E] hover:text-[#F4F7F4] p-1.5 rounded-lg hover:bg-[#101418] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#35D49A]/10 border border-[#35D49A] flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-[#35D49A]" />
            </div>
            <h3 className="font-heading text-xl font-bold text-[#F4F7F4]">
              Enrolment Interest Logged!
            </h3>
            <p className="text-xs text-[#929B9E] max-w-sm mx-auto leading-relaxed">
              We have received your interest for{' '}
              <span className="text-[#B7FF3C] font-semibold">{course.title}</span>. Our course coordinator will email you the upcoming cohort schedule and onboarding guide.
            </p>
            <button type="button" onClick={onClose} className="btn-primary text-xs py-2 px-6">
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#B7FF3C] bg-[#B7FF3C]/10 px-2.5 py-0.5 rounded-full border border-[#B7FF3C]/25 mb-2">
                <BookOpen className="w-3.5 h-3.5" />
                Zen Academy Registration
              </div>
              <h3 id="course-enroll-title" className="font-heading text-xl font-bold text-[#F4F7F4]">
                {course.title}
              </h3>
              <p className="text-xs text-[#929B9E] mt-1 font-mono">
                Duration: {course.duration} • Level: {course.level}
              </p>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-lg bg-[#FF5F65]/10 border border-[#FF5F65]/30 text-[#FF5F65] text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-mono uppercase text-[#929B9E] mb-1.5">
                Full Name <span className="text-[#B7FF3C]">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Jane Smith"
                className="cyber-input"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#929B9E] mb-1.5">
                Email Address <span className="text-[#B7FF3C]">*</span>
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="jane@example.com"
                className="cyber-input"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono uppercase text-[#929B9E] mb-1.5">
                  Phone (Optional)
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="cyber-input font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-[#929B9E] mb-1.5">
                  Technical Background
                </label>
                <select
                  value={formData.background}
                  onChange={(e) => setFormData({ ...formData, background: e.target.value })}
                  className="cyber-input"
                >
                  <option value="Beginner / Student">Beginner / Student</option>
                  <option value="IT Support / Sysadmin">IT Support / Sysadmin</option>
                  <option value="Software Developer">Software Developer</option>
                  <option value="Security Aspirant">Security Aspirant</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#929B9E] mb-1.5">
                Learning Goals or Questions (Optional)
              </label>
              <textarea
                rows={2}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="What do you hope to build or learn?"
                className="cyber-input"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary text-xs py-2 px-4"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="btn-primary text-xs py-2 px-5 font-mono uppercase font-bold"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Confirm Registration'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
