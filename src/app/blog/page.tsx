'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { BlogPostItem } from '@/lib/types';
import { blogPostsData } from '@/lib/data';
import { Badge } from '@/components/Badge';
import { Search, Clock, ArrowRight, BookOpen } from 'lucide-react';

const categories = [
  'All',
  'Security Awareness',
  'Ethical Hacking',
  'Web Security',
  'Linux',
  'Networking',
  'Cybersecurity News',
  'Tutorials',
  'Research',
] as const;

function BlogListingContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialCategory = searchParams.get('category') || 'All';
  const initialQuery = searchParams.get('q') || '';

  const [posts, setPosts] = useState<BlogPostItem[]>(blogPostsData);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);

  useEffect(() => {
    fetch('/api/admin/blog', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data) => {
        if (data?.posts && Array.isArray(data.posts)) {
          setPosts(data.posts);
        }
      })
      .catch(() => {});
  }, []);

  // Sync state when navigating Back/Forward
  useEffect(() => {
    const paramCat = searchParams.get('category') || 'All';
    const paramQ = searchParams.get('q') || '';
    setSelectedCategory(paramCat);
    setSearchQuery(paramQ);
  }, [searchParams]);

  const updateUrlParams = (category: string, query: string) => {
    const params = new URLSearchParams();
    if (category && category !== 'All') params.set('category', category);
    if (query.trim()) params.set('q', query.trim());
    const qs = params.toString();
    router.replace(qs ? `/blog?${qs}` : '/blog', { scroll: false });
  };

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    updateUrlParams(cat, searchQuery);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    updateUrlParams(selectedCategory, value);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPosts = posts.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    if (!normalizedQuery) return matchesCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.excerpt.toLowerCase().includes(normalizedQuery) ||
      post.tags.some((t) => t.toLowerCase().includes(normalizedQuery));
    return matchesCategory && matchesSearch;
  });

  const showFeaturedBlock = selectedCategory === 'All' && !normalizedQuery;
  const featuredPost = showFeaturedBlock ? posts.find((p) => p.featured) || posts[0] : undefined;
  const gridPosts = featuredPost
    ? filteredPosts.filter((p) => p.id !== featuredPost.id)
    : filteredPosts;

  return (
    <div className="py-16 sm:py-24 space-y-16">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <Badge variant="lime">SECURITY RESEARCH &amp; INSIGHTS</Badge>
        <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-[#F4F7F4]">
          Cybersecurity Insights &amp; Analysis
        </h1>
        <p className="text-base text-[#929B9E] max-w-2xl leading-relaxed">
          Technical breakdowns, vulnerability research, defensive architecture guides, and pragmatic security awareness for engineering teams and business leaders.
        </p>

        {/* Search & Filter Controls */}
        <div className="pt-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="relative max-w-md w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#929B9E]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search articles, CVEs, OWASP, Linux..."
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-[#14191C] border border-[#242B2E] text-sm text-[#F4F7F4] placeholder:text-[#5A6468] focus:border-[#B7FF3C] focus:outline-none transition-colors"
            />
          </div>

          <div className="text-xs font-mono text-[#929B9E]">
            Showing {filteredPosts.length} of {posts.length} articles
          </div>
        </div>
      </section>

      {/* Category Pills */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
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

      {/* Featured Spotlight (shown once; excluded from grid below to prevent duplicates) */}
      {featuredPost && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#14191C] border border-[#242B2E] p-8 sm:p-12 hover:border-[#B7FF3C]/40 transition-colors group">
            <div className="max-w-3xl space-y-4">
              <div className="flex items-center gap-3 text-xs font-mono">
                <Badge variant="lime">FEATURED ARTICLE</Badge>
                <span className="text-[#35D49A]">{featuredPost.category}</span>
                <span className="text-[#929B9E] flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {featuredPost.readTime}
                </span>
              </div>

              <Link href={`/blog/${featuredPost.slug}`}>
                <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#F4F7F4] group-hover:text-[#B7FF3C] transition-colors leading-tight">
                  {featuredPost.title}
                </h2>
              </Link>

              <p className="text-sm text-[#929B9E] leading-relaxed">
                {featuredPost.excerpt}
              </p>

              <div className="pt-2 flex items-center gap-4 text-xs font-mono text-[#929B9E]">
                <span>By {featuredPost.author}</span>
                <span>•</span>
                <span>{featuredPost.publishedAt}</span>
              </div>

              <div className="pt-4">
                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="btn-primary text-xs py-2 px-4 font-mono uppercase inline-flex items-center gap-2"
                >
                  Read Full Article
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {gridPosts.map((post) => (
            <article
              key={post.id}
              className="cyber-card rounded-xl p-6 flex flex-col justify-between space-y-5 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <Badge variant="emerald" size="sm">
                    {post.category}
                  </Badge>
                  <span className="text-[#929B9E] flex items-center gap-1 text-[11px]">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </span>
                </div>

                <Link href={`/blog/${post.slug}`}>
                  <h3 className="font-heading font-bold text-lg text-[#F4F7F4] group-hover:text-[#B7FF3C] transition-colors leading-snug">
                    {post.title}
                  </h3>
                </Link>

                <p className="text-xs text-[#929B9E] leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-1 pt-1">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-[#101418] border border-[#242B2E] text-[10px] font-mono text-[#929B9E]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#242B2E] flex items-center justify-between text-xs font-mono text-[#929B9E]">
                <span>{post.publishedAt}</span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-[#F4F7F4] hover:text-[#B7FF3C] flex items-center gap-1 font-sans font-medium"
                >
                  Read Post <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="py-16 text-center space-y-4 rounded-2xl bg-[#14191C] border border-[#242B2E]">
            <BookOpen className="w-8 h-8 text-[#929B9E] mx-auto" />
            <div className="space-y-1">
              <div className="text-sm text-[#F4F7F4] font-semibold">No articles found</div>
              <p className="text-xs text-[#929B9E]">Try adjusting your search query or category filter.</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
                updateUrlParams('All', '');
              }}
              className="btn-secondary text-xs py-2 px-4"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export default function BlogPage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 max-w-7xl mx-auto px-4 text-center text-xs font-mono text-[#929B9E]">
          Loading insights...
        </div>
      }
    >
      <BlogListingContent />
    </Suspense>
  );
}
