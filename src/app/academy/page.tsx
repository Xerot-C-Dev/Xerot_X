'use client';

import React, { useState, useEffect } from 'react';
import { CourseItem } from '@/lib/types';
import { academyCoursesData } from '@/lib/data';
import { Badge } from '@/components/Badge';
import { CourseEnrollModal } from '@/components/CourseEnrollModal';
import { BookOpen, CheckCircle2, Clock, Tag, ArrowRight, ShieldCheck, Terminal, Award } from 'lucide-react';

export default function ZenAcademyPage() {
  const [courses, setCourses] = useState<CourseItem[]>(academyCoursesData);
  const [selectedCourse, setSelectedCourse] = useState<CourseItem | null>(null);

  useEffect(() => {
    fetch('/api/admin/courses')
      .then((res) => res.json())
      .then((data) => {
        if (data?.courses && Array.isArray(data.courses)) {
          setCourses(data.courses);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="py-16 sm:py-24 space-y-16">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Badge variant="lime">CYBERSECURITY EDUCATION</Badge>
        <div className="max-w-3xl space-y-3">
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-[#F4F7F4]">
            Zen Academy
          </h1>
          <p className="text-xl font-medium text-[#B7FF3C]">
            Learn the Fundamentals. Build Real Skills.
          </p>
          <p className="text-sm sm:text-base text-[#929B9E] leading-relaxed">
            Practical technical classes, foundational courses, and hands-on laboratory demonstrations. Designed for beginners, developers, and aspiring practitioners seeking authentic, practical knowledge without marketing hype.
          </p>
        </div>

        {/* Realistic Academy Principles */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
          <div className="p-4 rounded-xl bg-[#14191C] border border-[#242B2E] space-y-1">
            <div className="text-xs font-mono font-bold text-[#F4F7F4] flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-[#B7FF3C]" />
              Hands-On Laboratories
            </div>
            <p className="text-xs text-[#929B9E]">
              Terminal-based exercises in safe, containerized Docker sandboxes.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#14191C] border border-[#242B2E] space-y-1">
            <div className="text-xs font-mono font-bold text-[#F4F7F4] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#35D49A]" />
              Ethical & Legal Grounding
            </div>
            <p className="text-xs text-[#929B9E]">
              Emphasis on legal authorization, responsible disclosure, and defense.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#14191C] border border-[#242B2E] space-y-1">
            <div className="text-xs font-mono font-bold text-[#F4F7F4] flex items-center gap-1.5">
              <Award className="w-4 h-4 text-[#FF8E3C]" />
              Zero Gimmicks Policy
            </div>
            <p className="text-xs text-[#929B9E]">
              No fabricated placement promises or fake certification guarantees.
            </p>
          </div>
        </div>
      </section>

      {/* Courses List Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2">
          <Badge variant="emerald">CURRICULUM</Badge>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#F4F7F4]">
            Available Training Modules
          </h2>
          <p className="text-xs sm:text-sm text-[#929B9E]">
            Step-by-step cohorts and self-paced programs designed to build technical competence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div
              key={course.id}
              className="cyber-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <Badge variant="lime">{course.level}</Badge>
                  <span className="text-[#929B9E] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {course.duration}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-xl text-[#F4F7F4]">
                  {course.title}
                </h3>

                <p className="text-xs text-[#929B9E] leading-relaxed">
                  {course.description}
                </p>

                <div className="pt-2 space-y-2">
                  <div className="text-xs font-mono uppercase text-[#F4F7F4] font-semibold">
                    Core Topics Covered:
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#929B9E]">
                    {course.topics.map((t, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#35D49A] flex-shrink-0 mt-0.5" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Price & Enrol Button */}
              <div className="pt-6 border-t border-[#242B2E] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#929B9E]">Investment:</span>
                  <span className="font-heading font-bold text-sm text-[#B7FF3C]">
                    {course.price}
                  </span>
                </div>

                <button
                  onClick={() => setSelectedCourse(course)}
                  className="w-full btn-primary py-2.5 text-xs font-mono uppercase font-bold justify-center"
                >
                  Enrol / Register Interest
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Enrollment Modal */}
      <CourseEnrollModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />
    </div>
  );
}
