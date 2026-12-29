export type ServiceCategory = 
  | 'penetration-testing'
  | 'web-application-security'
  | 'network-security'
  | 'security-consulting'
  | 'it-support';

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: ServiceCategory;
  icon: string;
  features: string[];
  deliverables: string[];
  methodologyPhases?: { phase: string; title: string; desc: string }[];
  accentColor?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: 'Web Security' | 'Network Security' | 'Linux' | 'Python' | 'Security Automation' | 'Research' | 'Defensive Security';
  summary: string;
  content: string;
  technologies: string[];
  researchOutcomes?: string[];
  coverImage?: string;
  githubUrl?: string;
  demoUrl?: string;
  isLabProject: boolean;
  published: boolean;
  date: string;
}

export interface BlogPostItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Cybersecurity News' | 'Web Security' | 'Networking' | 'Linux' | 'Ethical Hacking' | 'Security Awareness' | 'Tutorials' | 'Research';
  author: string;
  readTime: string;
  publishedAt: string;
  coverImage?: string;
  tags: string[];
  featured?: boolean;
  published?: boolean;
}

export interface CourseItem {
  id: string;
  slug: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Foundational';
  duration: string;
  description: string;
  topics: string[];
  price: string;
  published: boolean;
}

export type EnquiryStatus = 'New' | 'Contacted' | 'In Discussion' | 'Proposal Sent' | 'Won' | 'Lost';

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  budget?: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface AssessmentRequest {
  id: string;
  name: string;
  company: string;
  email: string;
  domain: string;
  assessmentType: string;
  scope: string;
  timeline: string;
  budget?: string;
  authorizationConfirmed: boolean;
  notes?: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface SiteSettings {
  businessName: string;
  tagline: string;
  businessEmail: string;
  whatsappNumber: string;
  whatsappPrefill: string;
  linkedinUrl: string;
  githubUrl: string;
  instagramUrl: string;
  websiteUrl: string;
  addressPlaceholder: string;
}
