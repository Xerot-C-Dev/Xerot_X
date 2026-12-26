-- ZENX SECURITY PRODUCTION DATABASE SCHEMA FOR SUPABASE
-- Run this script in the Supabase SQL Editor to initialize all tables, RLS policies, and default records.

-- 1. Create Enquiries Table
CREATE TABLE IF NOT EXISTS enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  service TEXT NOT NULL,
  budget TEXT,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'In Discussion', 'Proposal Sent', 'Won', 'Lost')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 2. Create Assessment Requests Table
CREATE TABLE IF NOT EXISTS assessment_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  company TEXT NOT NULL,
  email TEXT NOT NULL,
  domain TEXT NOT NULL,
  assessment_type TEXT NOT NULL,
  scope TEXT NOT NULL,
  timeline TEXT NOT NULL,
  budget TEXT,
  authorization_confirmed BOOLEAN NOT NULL DEFAULT false,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'New' CHECK (status IN ('New', 'Contacted', 'In Discussion', 'Proposal Sent', 'Won', 'Lost')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 3. Create Projects Table
CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  summary TEXT NOT NULL,
  content TEXT NOT NULL,
  technologies TEXT[] NOT NULL DEFAULT '{}',
  cover_image TEXT,
  github_url TEXT,
  is_lab_project BOOLEAN NOT NULL DEFAULT true,
  published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 4. Create Blog Posts Table
CREATE TABLE IF NOT EXISTS blog_posts (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL,
  author TEXT NOT NULL DEFAULT 'ZenX Research Team',
  read_time TEXT NOT NULL DEFAULT '5 min read',
  cover_image TEXT,
  tags TEXT[] NOT NULL DEFAULT '{}',
  featured BOOLEAN NOT NULL DEFAULT false,
  published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 5. Create Courses Table
CREATE TABLE IF NOT EXISTS courses (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  level TEXT NOT NULL,
  duration TEXT NOT NULL,
  description TEXT NOT NULL,
  topics TEXT[] NOT NULL DEFAULT '{}',
  price TEXT NOT NULL,
  published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 6. Create Settings Table
CREATE TABLE IF NOT EXISTS settings (
  id TEXT PRIMARY KEY DEFAULT 'primary',
  business_name TEXT NOT NULL DEFAULT 'ZenX Security',
  tagline TEXT NOT NULL DEFAULT 'Secure. Test. Strengthen.',
  business_email TEXT NOT NULL DEFAULT 'xerot_c@zenxsecurity.in',
  whatsapp_number TEXT NOT NULL DEFAULT '+919876543210',
  whatsapp_prefill TEXT NOT NULL DEFAULT 'Hello ZenX Security, I am interested in learning more about your security services.',
  linkedin_url TEXT DEFAULT 'https://linkedin.com/company/zenx-security',
  github_url TEXT DEFAULT 'https://github.com/zenx-security',
  instagram_url TEXT DEFAULT 'https://instagram.com/zenxsecurity',
  website_url TEXT DEFAULT 'https://zenxsecurity.com',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_enquiries_status ON enquiries(status);
CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON enquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_assessment_status ON assessment_requests(status);
CREATE INDEX IF NOT EXISTS idx_projects_category ON projects(category);
CREATE INDEX IF NOT EXISTS idx_blog_category ON blog_posts(category);

-- Enable Row Level Security (RLS) on all tables
ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE assessment_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- Public Insertion Policies (Anyone can submit an enquiry or assessment request)
CREATE POLICY "Public can submit enquiries" ON enquiries
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Public can submit assessment requests" ON assessment_requests
  FOR INSERT TO anon, authenticated
  WITH CHECK (authorization_confirmed = true);

-- Public Read Policies for published content
CREATE POLICY "Public can view published projects" ON projects
  FOR SELECT TO anon, authenticated
  USING (published = true);

CREATE POLICY "Public can view published blog posts" ON blog_posts
  FOR SELECT TO anon, authenticated
  USING (published = true);

CREATE POLICY "Public can view published courses" ON courses
  FOR SELECT TO anon, authenticated
  USING (published = true);

CREATE POLICY "Public can view public settings" ON settings
  FOR SELECT TO anon, authenticated
  USING (true);

-- Admin / Service Role Policies (Full access for authenticated admins or service key)
CREATE POLICY "Service Role full access on enquiries" ON enquiries
  FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE POLICY "Service Role full access on assessment requests" ON assessment_requests
  FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE POLICY "Service Role full access on projects" ON projects
  FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE POLICY "Service Role full access on blog posts" ON blog_posts
  FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE POLICY "Service Role full access on courses" ON courses
  FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE POLICY "Service Role full access on settings" ON settings
  FOR ALL TO service_role USING (true) WITH CHECK (true);
