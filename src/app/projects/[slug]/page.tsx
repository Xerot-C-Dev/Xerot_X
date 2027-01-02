import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { dbStore } from '@/lib/storage';
import { Badge } from '@/components/Badge';
import { ArrowLeft, Github, Calendar, AlertTriangle, CheckCircle2, Shield } from 'lucide-react';

export const dynamic = 'force-dynamic';

interface ProjectDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const project = dbStore.getProjectBySlug(params.slug);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: `${project.title} | ZenX Security Labs`,
    description: project.summary,
  };
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const project = dbStore.getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="py-16 sm:py-24 space-y-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Back Link */}
      <div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs font-mono text-[#929B9E] hover:text-[#B7FF3C] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to All Projects
        </Link>
      </div>

      {/* Lab Project Notice Banner */}
      <div className="p-4 rounded-xl bg-[#14191C] border-l-4 border-l-[#FF8E3C] border-y border-r border-[#242B2E] flex items-center gap-3">
        <AlertTriangle className="w-5 h-5 text-[#FF8E3C] flex-shrink-0" />
        <div className="text-xs text-[#929B9E] leading-relaxed">
          <strong className="text-[#F4F7F4] uppercase font-mono tracking-wider">
            LAB PROJECT — EDUCATIONAL ENVIRONMENT:
          </strong>{' '}
          Conducted strictly within isolated sandbox environments or against deliberately vulnerable test topologies for security research and benchmarking.
        </div>
      </div>

      {/* Main Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
          <Badge variant="lime">{project.category}</Badge>
          <span className="text-[#929B9E] flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {project.date}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#F4F7F4] leading-tight">
          {project.title}
        </h1>

        <p className="text-base text-[#929B9E] leading-relaxed">
          {project.summary}
        </p>

        {project.githubUrl && (
          <div className="pt-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-xs py-2 px-4 font-mono inline-flex items-center gap-2"
            >
              <Github className="w-4 h-4" />
              View Source Repository on GitHub
            </a>
          </div>
        )}
      </div>

      {/* Technologies Used */}
      <div className="p-6 rounded-xl bg-[#14191C] border border-[#242B2E] space-y-3">
        <h2 className="text-xs font-mono uppercase text-[#F4F7F4] font-semibold tracking-wider">
          Technologies & Tooling Involved
        </h2>
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <span
              key={t}
              className="px-3 py-1 rounded-md bg-[#101418] border border-[#242B2E] text-xs font-mono text-[#35D49A]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Project Content / Narrative */}
      <div className="space-y-6 text-[#F4F7F4] text-sm leading-relaxed border-t border-[#242B2E] pt-8">
        <h2 className="text-xl font-heading font-bold text-[#F4F7F4]">
          Technical Overview & Methodology
        </h2>
        <p className="text-[#929B9E] leading-relaxed whitespace-pre-line">
          {project.content}
        </p>

        <div className="p-5 rounded-xl bg-[#101418] border border-[#242B2E] space-y-3 font-mono text-xs">
          <div className="text-[#B7FF3C] font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            Key Research Outcomes:
          </div>
          <ul className="space-y-1.5 text-[#929B9E] list-disc list-inside">
            {(project.researchOutcomes && project.researchOutcomes.length > 0
              ? project.researchOutcomes
              : [
                  `Documented controlled laboratory methodology for ${project.category}.`,
                  `Evaluated tooling and baseline defenses using ${project.technologies.slice(0, 3).join(', ')}.`,
                ]
            ).map((outcome, idx) => (
              <li key={idx}>{outcome}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="p-8 rounded-2xl bg-[#14191C] border border-[#242B2E] text-center space-y-4">
        <h3 className="font-heading font-bold text-lg text-[#F4F7F4]">
          Interested in a Scoped Assessment for Your Infrastructure?
        </h3>
        <p className="text-xs text-[#929B9E] max-w-md mx-auto">
          We bring the same rigorous, structured methodology from our research lab directly to authorized client environments.
        </p>
        <Link
          href="/assessment"
          className="btn-primary text-xs py-2.5 px-6 font-mono uppercase font-bold"
        >
          Scope an Assessment
        </Link>
      </div>
    </div>
  );
}
