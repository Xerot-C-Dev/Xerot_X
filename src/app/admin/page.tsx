'use client';

import React, { useState, useEffect } from 'react';
import { Badge } from '@/components/Badge';
import { Enquiry, AssessmentRequest, BlogPostItem, ProjectItem, CourseItem, SiteSettings } from '@/lib/types';
import {
  Shield,
  Lock,
  LogOut,
  Inbox,
  FileCheck2,
  BookOpen,
  FolderGit2,
  Settings as SettingsIcon,
  CheckCircle2,
  Clock,
  AlertCircle,
  Plus,
  Trash2,
  Edit,
  ExternalLink,
  Save,
  Loader2,
  Eye
} from 'lucide-react';
import Link from 'next/link';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // Active tab
  const [activeTab, setActiveTab] = useState<'overview' | 'enquiries' | 'assessments' | 'blog' | 'projects' | 'courses' | 'settings'>('overview');

  // Data states
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [assessments, setAssessments] = useState<AssessmentRequest[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPostItem[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [courses, setCourses] = useState<CourseItem[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  // New post modal state
  const [showNewPostModal, setShowNewPostModal] = useState(false);
  const [newPost, setNewPost] = useState({
    title: '',
    slug: '',
    category: 'Web Security' as BlogPostItem['category'],
    excerpt: '',
    content: '',
    author: 'ZenX Research Team',
    readTime: '5 min read',
    tags: 'Web Security, OWASP',
  });

  // Settings save state
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [settingsError, setSettingsError] = useState('');

  // Check auth on mount
  useEffect(() => {
    fetch('/api/admin/auth')
      .then((res) => res.json())
      .then((data) => {
        setIsAuthenticated(data.isAuthenticated);
        if (data.isAuthenticated) {
          loadAllData();
        }
      })
      .catch(() => setIsAuthenticated(false));
  }, []);

  const loadAllData = () => {
    fetch('/api/admin/enquiries')
      .then((r) => r.json())
      .then((d) => setEnquiries(d.enquiries || []));

    fetch('/api/admin/assessments')
      .then((r) => r.json())
      .then((d) => setAssessments(d.assessments || []));

    fetch('/api/admin/blog')
      .then((r) => r.json())
      .then((d) => setBlogPosts(d.posts || []));

    fetch('/api/admin/projects')
      .then((r) => r.json())
      .then((d) => setProjects(d.projects || []));

    fetch('/api/admin/courses')
      .then((r) => r.json())
      .then((d) => setCourses(d.courses || []));

    fetch('/api/admin/settings')
      .then((r) => r.json())
      .then((d) => setSettings(d.settings || null));
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError('');

    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed');
      }
      setIsAuthenticated(true);
      loadAllData();
    } catch (err: any) {
      setLoginError(err.message || 'Incorrect security key.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setIsAuthenticated(false);
  };

  const handleUpdateEnquiryStatus = async (id: string, status: Enquiry['status']) => {
    await fetch('/api/admin/enquiries', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    setEnquiries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const handleUpdateAssessmentStatus = async (id: string, status: AssessmentRequest['status']) => {
    await fetch('/api/admin/assessments', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    setAssessments((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    const slug = newPost.slug || newPost.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const postPayload: BlogPostItem = {
      id: `post-${Date.now()}`,
      title: newPost.title,
      slug,
      excerpt: newPost.excerpt,
      content: newPost.content,
      category: newPost.category,
      author: newPost.author,
      readTime: newPost.readTime,
      publishedAt: new Date().toISOString().split('T')[0],
      tags: newPost.tags.split(',').map((t) => t.trim()),
      published: true,
    };

    const res = await fetch('/api/admin/blog', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(postPayload),
    });

    if (res.ok) {
      setBlogPosts([postPayload, ...blogPosts]);
      setShowNewPostModal(false);
      setNewPost({
        title: '',
        slug: '',
        category: 'Web Security',
        excerpt: '',
        content: '',
        author: 'ZenX Research Team',
        readTime: '5 min read',
        tags: 'Web Security, OWASP',
      });
    }
  };

  const handleDeletePost = async (id: string) => {
    if (!confirm('Are you sure you want to delete this blog post?')) return;
    await fetch(`/api/admin/blog?id=${id}`, { method: 'DELETE' });
    setBlogPosts(blogPosts.filter((p) => p.id !== id));
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSettingsError('');
    setSettingsSaved(false);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok) {
        setSettingsError(data?.error || 'Failed to save settings.');
        return;
      }
      if (data?.settings) {
        setSettings(data.settings);
      }
      setSettingsSaved(true);
      setTimeout(() => setSettingsSaved(false), 3000);
    } catch {
      setSettingsError('Network error while saving settings.');
    }
  };

  if (isAuthenticated === null) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#B7FF3C] animate-spin" />
      </div>
    );
  }

  // Login Screen if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="py-20 max-w-md mx-auto px-4">
        <div className="rounded-2xl bg-[#14191C] border border-[#242B2E] p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-xl bg-[#101418] border border-[#242B2E] text-[#B7FF3C] mx-auto flex items-center justify-center">
              <Lock className="w-6 h-6" />
            </div>
            <h1 className="font-heading font-extrabold text-2xl text-[#F4F7F4]">
              ZenX Admin Portal
            </h1>
            <p className="text-xs text-[#929B9E]">
              Enter security access token to manage enquiries, assessments, and content.
            </p>
          </div>

          {loginError && (
            <div className="p-3 rounded-lg bg-[#FF5F65]/10 border border-[#FF5F65]/30 text-[#FF5F65] text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase text-[#929B9E] mb-1.5">
                Security Key / Admin Password
              </label>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin access key"
                className="w-full px-3.5 py-2.5 rounded bg-[#101418] border border-[#242B2E] text-sm text-[#F4F7F4] focus:border-[#B7FF3C] focus:outline-none font-mono"
              />
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full btn-primary py-2.5 text-xs font-mono uppercase font-bold"
            >
              {loginLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Authenticate Console'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Dashboard Metrics
  const totalEnquiries = enquiries.length;
  const newEnquiries = enquiries.filter((e) => e.status === 'New').length;
  const totalAssessments = assessments.length;
  const newAssessments = assessments.filter((a) => a.status === 'New').length;
  const publishedProjects = projects.length;
  const publishedBlogs = blogPosts.length;

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Top Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#14191C] border border-[#242B2E]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#101418] border border-[#242B2E] flex items-center justify-center text-[#B7FF3C]">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-heading font-extrabold text-base text-[#F4F7F4] flex items-center gap-2">
              ZenX Admin Console
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#35D49A]/10 text-[#35D49A] border border-[#35D49A]/20">
                LIVE
              </span>
            </h1>
            <p className="text-[11px] font-mono text-[#929B9E]">
              Role: System Administrator • Secure Session Active
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/" target="_blank" className="btn-secondary text-xs py-1.5 px-3 font-mono">
            View Live Site <ExternalLink className="w-3 h-3 ml-1" />
          </Link>
          <button
            onClick={handleLogout}
            className="px-3 py-1.5 rounded bg-[#101418] hover:bg-[#FF5F65]/20 text-[#FF5F65] border border-[#242B2E] text-xs font-mono flex items-center gap-1.5 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex items-center gap-2 overflow-x-auto border-b border-[#242B2E] pb-2 font-mono text-xs">
        {[
          { id: 'overview', label: 'Overview', icon: Shield },
          { id: 'enquiries', label: `Enquiries (${newEnquiries} New)`, icon: Inbox },
          { id: 'assessments', label: `Assessments (${newAssessments} New)`, icon: FileCheck2 },
          { id: 'blog', label: `Blog (${publishedBlogs})`, icon: BookOpen },
          { id: 'projects', label: `Projects (${publishedProjects})`, icon: FolderGit2 },
          { id: 'settings', label: 'Settings', icon: SettingsIcon },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#B7FF3C] text-[#080A0C] font-bold shadow-glow-lime'
                  : 'text-[#929B9E] hover:text-[#F4F7F4] hover:bg-[#14191C]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab: Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-5 rounded-xl bg-[#14191C] border border-[#242B2E] space-y-1">
              <span className="text-xs font-mono text-[#929B9E] uppercase">Total Enquiries</span>
              <div className="text-2xl font-heading font-extrabold text-[#F4F7F4]">
                {totalEnquiries}
              </div>
              <span className="text-[11px] font-mono text-[#B7FF3C]">{newEnquiries} Action Required</span>
            </div>

            <div className="p-5 rounded-xl bg-[#14191C] border border-[#242B2E] space-y-1">
              <span className="text-xs font-mono text-[#929B9E] uppercase">Assessment Scopes</span>
              <div className="text-2xl font-heading font-extrabold text-[#F4F7F4]">
                {totalAssessments}
              </div>
              <span className="text-[11px] font-mono text-[#35D49A]">{newAssessments} Pending Scoping</span>
            </div>

            <div className="p-5 rounded-xl bg-[#14191C] border border-[#242B2E] space-y-1">
              <span className="text-xs font-mono text-[#929B9E] uppercase">Published Blogs</span>
              <div className="text-2xl font-heading font-extrabold text-[#F4F7F4]">
                {publishedBlogs}
              </div>
              <span className="text-[11px] font-mono text-[#929B9E]">Active in CMS</span>
            </div>

            <div className="p-5 rounded-xl bg-[#14191C] border border-[#242B2E] space-y-1">
              <span className="text-xs font-mono text-[#929B9E] uppercase">Lab Projects</span>
              <div className="text-2xl font-heading font-extrabold text-[#F4F7F4]">
                {publishedProjects}
              </div>
              <span className="text-[11px] font-mono text-[#929B9E]">Portfolio Active</span>
            </div>
          </div>

          {/* Quick Recent Activity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-[#14191C] border border-[#242B2E] space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold font-heading text-[#F4F7F4]">Recent Contact Submissions</h3>
                <button onClick={() => setActiveTab('enquiries')} className="text-xs text-[#B7FF3C] hover:underline font-mono">
                  View All
                </button>
              </div>
              <div className="space-y-3">
                {enquiries.slice(0, 3).map((e) => (
                  <div key={e.id} className="p-3 rounded-lg bg-[#101418] border border-[#242B2E] text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#F4F7F4]">{e.name}</span>
                      <Badge variant="lime" size="sm">{e.status}</Badge>
                    </div>
                    <div className="text-[#929B9E]">{e.service} • {e.email}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-xl bg-[#14191C] border border-[#242B2E] space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold font-heading text-[#F4F7F4]">Recent Assessment Scoping Requests</h3>
                <button onClick={() => setActiveTab('assessments')} className="text-xs text-[#35D49A] hover:underline font-mono">
                  View All
                </button>
              </div>
              <div className="space-y-3">
                {assessments.slice(0, 3).map((a) => (
                  <div key={a.id} className="p-3 rounded-lg bg-[#101418] border border-[#242B2E] text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#F4F7F4]">{a.company} ({a.domain})</span>
                      <Badge variant="emerald" size="sm">{a.status}</Badge>
                    </div>
                    <div className="text-[#929B9E]">{a.assessmentType} • Timeline: {a.timeline}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Enquiries */}
      {activeTab === 'enquiries' && (
        <div className="space-y-4">
          <h2 className="text-lg font-heading font-bold text-[#F4F7F4]">Contact & Course Enquiries</h2>
          <div className="space-y-3">
            {enquiries.map((enq) => (
              <div key={enq.id} className="p-5 rounded-xl bg-[#14191C] border border-[#242B2E] space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#242B2E] pb-3">
                  <div>
                    <span className="text-sm font-bold text-[#F4F7F4]">{enq.name}</span>{' '}
                    {enq.company && <span className="text-xs text-[#929B9E]">({enq.company})</span>}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-[#929B9E]">Status:</span>
                    <select
                      value={enq.status}
                      onChange={(e) => handleUpdateEnquiryStatus(enq.id, e.target.value as any)}
                      className="px-2.5 py-1 rounded bg-[#101418] border border-[#242B2E] text-xs font-mono text-[#B7FF3C] focus:outline-none"
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="In Discussion">In Discussion</option>
                      <option value="Proposal Sent">Proposal Sent</option>
                      <option value="Won">Won</option>
                      <option value="Lost">Lost</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono text-[#929B9E]">
                  <div>Email: <a href={`mailto:${enq.email}`} className="text-[#35D49A] hover:underline">{enq.email}</a></div>
                  <div>Phone: {enq.phone || 'N/A'}</div>
                  <div>Service: <span className="text-[#F4F7F4]">{enq.service}</span></div>
                </div>

                <div className="p-3 rounded-lg bg-[#101418] border border-[#242B2E] text-xs text-[#F4F7F4] whitespace-pre-wrap">
                  {enq.message}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Assessments */}
      {activeTab === 'assessments' && (
        <div className="space-y-4">
          <h2 className="text-lg font-heading font-bold text-[#F4F7F4]">Security Assessment Requests</h2>
          <div className="space-y-4">
            {assessments.map((req) => (
              <div key={req.id} className="p-5 rounded-xl bg-[#14191C] border border-[#242B2E] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#242B2E] pb-3">
                  <div>
                    <h3 className="text-base font-bold text-[#F4F7F4]">
                      {req.company} — <span className="font-mono text-[#B7FF3C] text-sm">{req.domain}</span>
                    </h3>
                    <p className="text-xs text-[#929B9E] font-mono mt-0.5">
                      Requester: {req.name} • <a href={`mailto:${req.email}`} className="text-[#35D49A]">{req.email}</a>
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-[#929B9E]">Pipeline Status:</span>
                    <select
                      value={req.status}
                      onChange={(e) => handleUpdateAssessmentStatus(req.id, e.target.value as any)}
                      className="px-2.5 py-1 rounded bg-[#101418] border border-[#242B2E] text-xs font-mono text-[#B7FF3C] focus:outline-none"
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="In Discussion">In Discussion</option>
                      <option value="Proposal Sent">Proposal Sent</option>
                      <option value="Won">Won</option>
                      <option value="Lost">Lost</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                  <div className="p-2.5 rounded bg-[#101418] border border-[#242B2E]">
                    <span className="text-[#929B9E] block">Assessment Type:</span>
                    <span className="text-[#F4F7F4] font-semibold">{req.assessmentType}</span>
                  </div>
                  <div className="p-2.5 rounded bg-[#101418] border border-[#242B2E]">
                    <span className="text-[#929B9E] block">Timeline:</span>
                    <span className="text-[#F4F7F4] font-semibold">{req.timeline}</span>
                  </div>
                  <div className="p-2.5 rounded bg-[#101418] border border-[#242B2E]">
                    <span className="text-[#929B9E] block">Target Budget:</span>
                    <span className="text-[#F4F7F4] font-semibold">{req.budget || 'Custom'}</span>
                  </div>
                </div>

                <div className="space-y-1 text-xs">
                  <span className="text-[#929B9E] font-mono uppercase font-semibold">Scope Description:</span>
                  <p className="p-3 rounded bg-[#101418] border border-[#242B2E] text-[#F4F7F4]">
                    {req.scope}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-[#35D49A]">
                  <CheckCircle2 className="w-4 h-4 text-[#35D49A]" />
                  <span>Authorization confirmed by requester upon submission.</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Blog Management */}
      {activeTab === 'blog' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-heading font-bold text-[#F4F7F4]">Blog & Research Publications</h2>
            <button
              onClick={() => setShowNewPostModal(true)}
              className="btn-primary text-xs py-2 px-3 font-mono flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              New Article
            </button>
          </div>

          <div className="space-y-3">
            {blogPosts.map((post) => (
              <div key={post.id} className="p-4 rounded-xl bg-[#14191C] border border-[#242B2E] flex items-center justify-between gap-4">
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <Badge variant="lime" size="sm">{post.category}</Badge>
                    <span className="text-xs text-[#929B9E] font-mono">{post.publishedAt}</span>
                  </div>
                  <h3 className="font-heading font-bold text-sm text-[#F4F7F4]">{post.title}</h3>
                  <p className="text-xs text-[#929B9E] line-clamp-1">{post.excerpt}</p>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    href={`/blog/${post.slug}`}
                    target="_blank"
                    className="p-2 rounded bg-[#101418] border border-[#242B2E] text-[#929B9E] hover:text-[#B7FF3C]"
                    title="View Post"
                  >
                    <Eye className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => handleDeletePost(post.id)}
                    className="p-2 rounded bg-[#101418] border border-[#242B2E] text-[#FF5F65] hover:bg-[#FF5F65]/10"
                    title="Delete Post"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* New Post Modal */}
          {showNewPostModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
              <div className="relative w-full max-w-2xl rounded-2xl bg-[#14191C] border border-[#242B2E] p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between border-b border-[#242B2E] pb-3">
                  <h3 className="font-heading font-bold text-lg text-[#F4F7F4]">Create New Article</h3>
                  <button onClick={() => setShowNewPostModal(false)} className="text-[#929B9E] hover:text-[#F4F7F4]">
                    ✕
                  </button>
                </div>

                <form onSubmit={handleCreatePost} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#929B9E] mb-1">Title</label>
                    <input
                      type="text"
                      required
                      value={newPost.title}
                      onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                      placeholder="e.g. Modern API Security Essentials"
                      className="w-full px-3 py-2 rounded bg-[#101418] border border-[#242B2E] text-sm text-[#F4F7F4] focus:border-[#B7FF3C] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase text-[#929B9E] mb-1">Category</label>
                      <select
                        value={newPost.category}
                        onChange={(e) => setNewPost({ ...newPost, category: e.target.value as any })}
                        className="w-full px-3 py-2 rounded bg-[#101418] border border-[#242B2E] text-sm text-[#F4F7F4] focus:border-[#B7FF3C] focus:outline-none"
                      >
                        <option value="Web Security">Web Security</option>
                        <option value="Ethical Hacking">Ethical Hacking</option>
                        <option value="Networking">Networking</option>
                        <option value="Linux">Linux</option>
                        <option value="Security Awareness">Security Awareness</option>
                        <option value="Tutorials">Tutorials</option>
                        <option value="Research">Research</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono uppercase text-[#929B9E] mb-1">Tags (comma separated)</label>
                      <input
                        type="text"
                        value={newPost.tags}
                        onChange={(e) => setNewPost({ ...newPost, tags: e.target.value })}
                        placeholder="AppSec, OWASP, Defense"
                        className="w-full px-3 py-2 rounded bg-[#101418] border border-[#242B2E] text-sm text-[#F4F7F4] focus:border-[#B7FF3C] focus:outline-none font-mono text-xs"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-[#929B9E] mb-1">Short Excerpt</label>
                    <textarea
                      rows={2}
                      required
                      value={newPost.excerpt}
                      onChange={(e) => setNewPost({ ...newPost, excerpt: e.target.value })}
                      placeholder="Brief overview summary for article card..."
                      className="w-full px-3 py-2 rounded bg-[#101418] border border-[#242B2E] text-sm text-[#F4F7F4] focus:border-[#B7FF3C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-[#929B9E] mb-1">Content (Markdown supported)</label>
                    <textarea
                      rows={6}
                      required
                      value={newPost.content}
                      onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                      placeholder="Write your article body here with markdown headings (###)..."
                      className="w-full px-3 py-2 rounded bg-[#101418] border border-[#242B2E] text-sm text-[#F4F7F4] focus:border-[#B7FF3C] focus:outline-none font-mono text-xs"
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-2">
                    <button type="button" onClick={() => setShowNewPostModal(false)} className="btn-secondary text-xs">
                      Cancel
                    </button>
                    <button type="submit" className="btn-primary text-xs font-mono uppercase">
                      Publish Article
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab: Projects Management */}
      {activeTab === 'projects' && (
        <div className="space-y-4">
          <h2 className="text-lg font-heading font-bold text-[#F4F7F4]">Lab Projects & Portfolio</h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id} className="p-4 rounded-xl bg-[#14191C] border border-[#242B2E] flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge variant="emerald" size="sm">{proj.category}</Badge>
                    <span className="text-xs font-mono text-[#FF8E3C]">LAB PROJECT</span>
                  </div>
                  <h3 className="font-heading font-bold text-sm text-[#F4F7F4]">{proj.title}</h3>
                  <p className="text-xs text-[#929B9E] line-clamp-1">{proj.summary}</p>
                </div>
                <Link
                  href={`/projects/${proj.slug}`}
                  target="_blank"
                  className="p-2 rounded bg-[#101418] border border-[#242B2E] text-[#929B9E] hover:text-[#B7FF3C]"
                >
                  <Eye className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Settings */}
      {activeTab === 'settings' && settings && (
        <div className="space-y-6 max-w-2xl">
          <div>
            <h2 className="text-lg font-heading font-bold text-[#F4F7F4]">Website Business Settings</h2>
            <p className="text-xs text-[#929B9E]">
              Configure contact channels, WhatsApp integration, and social links.
            </p>
          </div>

          {settingsError && (
            <div className="p-3 rounded-lg bg-[#FF5F65]/10 border border-[#FF5F65]/30 text-[#FF5F65] text-xs flex items-center gap-2 font-mono">
              <AlertCircle className="w-4 h-4" />
              {settingsError}
            </div>
          )}

          {settingsSaved && (
            <div className="p-3 rounded-lg bg-[#35D49A]/10 border border-[#35D49A]/30 text-[#35D49A] text-xs flex items-center gap-2 font-mono">
              <CheckCircle2 className="w-4 h-4" />
              Settings updated successfully!
            </div>
          )}

          <form onSubmit={handleSaveSettings} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase text-[#929B9E] mb-1">Business Name</label>
              <input
                type="text"
                value={settings.businessName}
                onChange={(e) => setSettings({ ...settings, businessName: e.target.value })}
                className="w-full px-3 py-2 rounded bg-[#101418] border border-[#242B2E] text-sm text-[#F4F7F4] focus:border-[#B7FF3C] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#929B9E] mb-1">Official Business Email</label>
              <input
                type="email"
                value={settings.businessEmail}
                onChange={(e) => setSettings({ ...settings, businessEmail: e.target.value })}
                className="w-full px-3 py-2 rounded bg-[#101418] border border-[#242B2E] text-sm text-[#F4F7F4] focus:border-[#B7FF3C] focus:outline-none font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#929B9E] mb-1">WhatsApp Dispatch Phone Number</label>
              <input
                type="text"
                value={settings.whatsappNumber}
                onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                placeholder="+917889233645"
                className="w-full px-3 py-2 rounded bg-[#101418] border border-[#242B2E] text-sm text-[#F4F7F4] focus:border-[#B7FF3C] focus:outline-none font-mono"
              />
              <p className="text-[11px] text-[#5A6468] mt-1">
                Include country code without spaces (e.g. +917889233645).
              </p>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#929B9E] mb-1">LinkedIn Company URL</label>
              <input
                type="text"
                value={settings.linkedinUrl}
                onChange={(e) => setSettings({ ...settings, linkedinUrl: e.target.value })}
                className="w-full px-3 py-2 rounded bg-[#101418] border border-[#242B2E] text-sm text-[#F4F7F4] focus:border-[#B7FF3C] focus:outline-none font-mono text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-[#929B9E] mb-1">GitHub Organization URL</label>
              <input
                type="text"
                value={settings.githubUrl}
                onChange={(e) => setSettings({ ...settings, githubUrl: e.target.value })}
                className="w-full px-3 py-2 rounded bg-[#101418] border border-[#242B2E] text-sm text-[#F4F7F4] focus:border-[#B7FF3C] focus:outline-none font-mono text-xs"
              />
            </div>

            <button type="submit" className="btn-primary py-2.5 px-6 text-xs font-mono uppercase font-bold flex items-center gap-1.5">
              <Save className="w-4 h-4" />
              Save Configuration
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
