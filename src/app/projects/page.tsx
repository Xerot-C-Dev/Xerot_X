'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ProjectItem } from '@/lib/types';
import { Badge } from '@/components/Badge';
import { labProjectsData } from '@/lib/data';
import { Shield, Github, ArrowRight, ExternalLink, AlertTriangle, Layers, Code2 } from 'lucide-react';

const categories = [
  'All',
  'Web Security',
  'Network Security',
  'Linux',
  'Python',
  'Security Automation',
  'Research',
  'Defensive Security',
] as const;

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [projects, setProjects] = useState<ProjectItem[]>(labProjectsData);

  useEffect(() => {
    fetch('/api/admin/projects')
      .then((res) => res.json())
      .then((data) => {
        if (data?.projects && Array.isArray(data.projects)) {
          setProjects(data.projects);
        }
      })
      .catch(() => {});
  }, []);

  const filtered = selectedCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="py-16 sm:py-24 space-y-16">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <Badge variant="lime">PORTFOLIO & TECHNICAL LABS</Badge>
        <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-[#F4F7F4]">
          Projects & Controlled Lab Research
        </h1>
        <p className="text-base text-[#929B9E] max-w-2xl leading-relaxed">
          Explore our hands-on engineering projects, simulated vulnerability assessments, automation playbooks, and research tooling developed in sandboxed environments.
        </p>

        {/* Mandatory Lab Environment Notice */}
        <div className="pt-2">
          <div className="inline-flex items-center gap-2 p-3 rounded-lg bg-[#14191C] border border-[#242B2E] text-xs text-[#929B9E]">
            <AlertTriangle className="w-4 h-4 text-[#FF8E3C] flex-shrink-0" />
            <span>
              <strong className="text-[#F4F7F4] uppercase font-mono">LAB PROJECT — EDUCATIONAL ENVIRONMENT:</strong> The projects displayed below represent research, simulation benchmarks, and tool development conducted in isolated lab clusters.
            </span>
          </div>
        </div>
      </section>

      {/* Category Filter Pills */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#B7FF3C] text-[#080A0C] font-bold shadow-glow-lime'
                  : 'bg-[#14191C] text-[#929B9E] hover:text-[#F4F7F4] border border-[#242B2E]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((proj) => (
            <div
              key={proj.id}
              className="cyber-card rounded-xl p-6 flex flex-col justify-between space-y-5 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="emerald" size="sm">
                    {proj.category}
                  </Badge>
                  <span className="text-[10px] font-mono text-[#929B9E] uppercase">
                    LAB PROJECT
                  </span>
                </div>

                <h3 className="font-heading font-bold text-lg text-[#F4F7F4] group-hover:text-[#B7FF3C] transition-colors leading-snug">
                  {proj.title}
                </h3>

                <p className="text-xs text-[#929B9E] leading-relaxed line-clamp-3">
                  {proj.summary}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proj.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-[#101418] border border-[#242B2E] text-[10px] font-mono text-[#929B9E]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Links */}
              <div className="pt-4 border-t border-[#242B2E] flex items-center justify-between text-xs">
                <Link
                  href={`/projects/${proj.slug}`}
                  className="font-medium text-[#F4F7F4] hover:text-[#B7FF3C] flex items-center gap-1 transition-colors"
                >
                  View Project <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                {proj.githubUrl && (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#929B9E] hover:text-[#F4F7F4] flex items-center gap-1 font-mono text-[11px]"
                  >
                    <Github className="w-3.5 h-3.5" />
                    Source
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
