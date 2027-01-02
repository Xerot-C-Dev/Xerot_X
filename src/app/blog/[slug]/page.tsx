import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { dbStore } from '@/lib/storage';
import { Badge } from '@/components/Badge';
import { ArrowLeft, Clock, Calendar, User } from 'lucide-react';

export const dynamic = 'force-dynamic';

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const post = dbStore.getBlogPostBySlug(params.slug);
  if (!post) return { title: 'Post Not Found' };
  return {
    title: `${post.title} | ZenX Security Insights`,
    description: post.excerpt,
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const decodedSlug = decodeURIComponent(params.slug || '').trim().toLowerCase();
  const post = dbStore.getBlogPostBySlug(decodedSlug) || dbStore.getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const safeTags = Array.isArray(post.tags) ? post.tags.filter(Boolean) : [];
  const safeContent = typeof post.content === 'string' ? post.content : '';

  // Find 2 related posts
  const allPosts = dbStore.getBlogPosts();
  const relatedPosts = allPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <div className="py-16 sm:py-24 space-y-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Back button */}
      <div>
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-xs font-mono text-[#929B9E] hover:text-[#B7FF3C] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to All Insights
        </Link>
      </div>

      {/* Article Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
          <Badge variant="lime">{post.category}</Badge>
          <span className="text-[#929B9E] flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {post.readTime}
          </span>
          <span className="text-[#929B9E] flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {post.publishedAt}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-[#F4F7F4] leading-[1.2]">
          {post.title}
        </h1>

        <p className="text-base sm:text-lg text-[#929B9E] leading-relaxed border-l-2 border-[#B7FF3C] pl-4 italic">
          {post.excerpt}
        </p>

        <div className="pt-2 flex items-center justify-between border-t border-b border-[#242B2E] py-3 text-xs font-mono text-[#929B9E]">
          <div className="flex items-center gap-2">
            <User className="w-3.5 h-3.5 text-[#35D49A]" />
            <span>Author: <strong className="text-[#F4F7F4]">{post.author}</strong></span>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {safeTags.map((t) => (
              <span key={t} className="text-[#929B9E]">#{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Article Markdown / Prose Content */}
      <div className="prose prose-invert max-w-none text-[#F4F7F4] space-y-6 text-sm sm:text-base leading-relaxed">
        {safeContent.split(/\r?\n\r?\n/).filter((p) => p.trim()).map((paragraph, idx) => {
          if (paragraph.startsWith('### ')) {
            return (
              <h3 key={idx} className="text-xl font-heading font-bold text-[#F4F7F4] pt-4">
                {paragraph.replace('### ', '')}
              </h3>
            );
          } else if (paragraph.startsWith('*Solution:*')) {
            return (
              <div key={idx} className="p-4 rounded-lg bg-[#14191C] border-l-4 border-l-[#35D49A] border-y border-r border-[#242B2E] text-xs font-mono text-[#35D49A]">
                {paragraph}
              </div>
            );
          } else if (paragraph.startsWith('- ')) {
            return (
              <ul key={idx} className="space-y-1 list-disc list-inside text-xs sm:text-sm text-[#929B9E]">
                {paragraph.split('\n').map((item, i) => (
                  <li key={i}>{item.replace('- ', '')}</li>
                ))}
              </ul>
            );
          }
          return (
            <p key={idx} className="text-[#929B9E] leading-relaxed">
              {paragraph}
            </p>
          );
        })}
      </div>

      {/* Related Posts */}
      <div className="border-t border-[#242B2E] pt-12 space-y-6">
        <h2 className="text-xl font-heading font-bold text-[#F4F7F4]">
          Related Security Insights
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {relatedPosts.map((rel) => (
            <div
              key={rel.id}
              className="p-5 rounded-xl bg-[#14191C] border border-[#242B2E] space-y-2 hover:border-[#B7FF3C]/40 transition-colors"
            >
              <div className="text-[11px] font-mono text-[#B7FF3C]">{rel.category}</div>
              <h3 className="font-heading font-bold text-sm text-[#F4F7F4]">
                <Link href={`/blog/${rel.slug}`} className="hover:text-[#B7FF3C]">
                  {rel.title}
                </Link>
              </h3>
              <p className="text-xs text-[#929B9E] line-clamp-2">
                {rel.excerpt}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
