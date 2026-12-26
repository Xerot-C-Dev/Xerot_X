import fs from 'fs';
import path from 'path';
import { Enquiry, AssessmentRequest, SiteSettings, BlogPostItem, ProjectItem, CourseItem } from './types';
import { defaultSettings, blogPostsData, labProjectsData, academyCoursesData } from './data';

interface StoreData {
  enquiries: Enquiry[];
  assessmentRequests: AssessmentRequest[];
  blogPosts: BlogPostItem[];
  projects: ProjectItem[];
  courses: CourseItem[];
  settings: SiteSettings;
}

declare global {
  // eslint-disable-next-line no-var
  var __zenxStore: StoreData | undefined;
}

const STORE_DIR = path.join(process.cwd(), 'data');
const STORE_FILE = path.join(STORE_DIR, 'store.json');

function createSeedStore(): StoreData {
  return {
    enquiries: [
      {
        id: "enq-001",
        name: "Vikram Malhotra",
        email: "vikram@techventures.io",
        phone: "+91 98112 34567",
        company: "TechVentures Cloud",
        service: "Web Application Security",
        budget: "₹50,000 - ₹1,00,000",
        message: "We are preparing to launch our fintech portal next month and require an OWASP Top 10 web application security review.",
        status: "In Discussion",
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      },
      {
        id: "enq-002",
        name: "Ananya Deshmukh",
        email: "ananya@innovatesoft.com",
        phone: "+91 98220 98765",
        company: "InnovateSoft Labs",
        service: "Security Consulting",
        budget: "₹25,000 - ₹50,000",
        message: "Looking for assistance drafting security hygiene guidelines and setting up 2FA / password policy across our remote engineering team.",
        status: "New",
        createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
      }
    ],
    assessmentRequests: [
      {
        id: "req-001",
        name: "Rahul Sharma",
        company: "Apex Logistics Platform",
        email: "rahul.sharma@apexlogistics.in",
        domain: "portal.apexlogistics.in",
        assessmentType: "Web Application Penetration Testing",
        scope: "Main customer dashboard, REST API v2 endpoints, and admin portal (approx 25 dynamic endpoints).",
        timeline: "Next 2-3 weeks",
        budget: "₹75,000 - ₹1,50,000",
        authorizationConfirmed: true,
        notes: "We have a staging environment identical to production available for testing windows.",
        status: "Proposal Sent",
        createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
      }
    ],
    blogPosts: [...blogPostsData],
    projects: [...labProjectsData],
    courses: [...academyCoursesData],
    settings: { ...defaultSettings }
  };
}

function readFromDisk(): StoreData | null {
  try {
    if (!fs.existsSync(STORE_FILE)) return null;
    const raw = fs.readFileSync(STORE_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreData>;
    const seed = createSeedStore();
    return {
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : seed.enquiries,
      assessmentRequests: Array.isArray(parsed.assessmentRequests) ? parsed.assessmentRequests : seed.assessmentRequests,
      blogPosts: Array.isArray(parsed.blogPosts) ? parsed.blogPosts : seed.blogPosts,
      projects: Array.isArray(parsed.projects) ? parsed.projects : seed.projects,
      courses: Array.isArray(parsed.courses) ? parsed.courses : seed.courses,
      settings: {
        ...defaultSettings,
        ...(parsed.settings && typeof parsed.settings === 'object' ? parsed.settings : {}),
      },
    };
  } catch {
    return null;
  }
}

function writeToDisk(store: StoreData): void {
  try {
    if (!fs.existsSync(STORE_DIR)) {
      fs.mkdirSync(STORE_DIR, { recursive: true });
    }
    const tmpFile = `${STORE_FILE}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2), 'utf8');
    fs.renameSync(tmpFile, STORE_FILE);
  } catch {
    // Read-only filesystem (e.g., serverless deployment) — keep in-memory store active
  }
}

function initStore(): StoreData {
  const fromDisk = readFromDisk();
  if (fromDisk) {
    global.__zenxStore = fromDisk;
    return fromDisk;
  }
  if (global.__zenxStore) {
    return global.__zenxStore;
  }
  const seed = createSeedStore();
  global.__zenxStore = seed;
  writeToDisk(seed);
  return seed;
}

export const dbStore = {
  getEnquiries: (): Enquiry[] => initStore().enquiries,
  addEnquiry: (enquiry: Omit<Enquiry, 'id' | 'createdAt' | 'status'>): Enquiry => {
    const store = initStore();
    const newEnquiry: Enquiry = {
      ...enquiry,
      id: `enq-${Date.now().toString().slice(-6)}`,
      status: 'New',
      createdAt: new Date().toISOString(),
    };
    store.enquiries.unshift(newEnquiry);
    writeToDisk(store);
    return newEnquiry;
  },
  updateEnquiryStatus: (id: string, status: Enquiry['status']): boolean => {
    const store = initStore();
    const target = store.enquiries.find(e => e.id === id);
    if (target) {
      target.status = status;
      writeToDisk(store);
      return true;
    }
    return false;
  },

  getAssessmentRequests: (): AssessmentRequest[] => initStore().assessmentRequests,
  addAssessmentRequest: (req: Omit<AssessmentRequest, 'id' | 'createdAt' | 'status'>): AssessmentRequest => {
    const store = initStore();
    const newRequest: AssessmentRequest = {
      ...req,
      id: `req-${Date.now().toString().slice(-6)}`,
      status: 'New',
      createdAt: new Date().toISOString(),
    };
    store.assessmentRequests.unshift(newRequest);
    writeToDisk(store);
    return newRequest;
  },
  updateAssessmentStatus: (id: string, status: AssessmentRequest['status']): boolean => {
    const store = initStore();
    const target = store.assessmentRequests.find(r => r.id === id);
    if (target) {
      target.status = status;
      writeToDisk(store);
      return true;
    }
    return false;
  },

  getBlogPosts: (): BlogPostItem[] => initStore().blogPosts,
  getBlogPostBySlug: (slug: string): BlogPostItem | undefined => {
    return initStore().blogPosts.find(p => p.slug === slug);
  },
  saveBlogPost: (post: BlogPostItem): BlogPostItem => {
    const store = initStore();
    const index = store.blogPosts.findIndex(p => p.id === post.id);
    if (index >= 0) {
      store.blogPosts[index] = post;
    } else {
      store.blogPosts.unshift(post);
    }
    writeToDisk(store);
    return post;
  },
  deleteBlogPost: (id: string): boolean => {
    const store = initStore();
    const before = store.blogPosts.length;
    store.blogPosts = store.blogPosts.filter(p => p.id !== id);
    if (store.blogPosts.length < before) {
      writeToDisk(store);
      return true;
    }
    return false;
  },

  getProjects: (): ProjectItem[] => initStore().projects,
  getProjectBySlug: (slug: string): ProjectItem | undefined => {
    return initStore().projects.find(p => p.slug === slug);
  },
  saveProject: (project: ProjectItem): ProjectItem => {
    const store = initStore();
    const index = store.projects.findIndex(p => p.id === project.id);
    if (index >= 0) {
      store.projects[index] = project;
    } else {
      store.projects.unshift(project);
    }
    writeToDisk(store);
    return project;
  },
  deleteProject: (id: string): boolean => {
    const store = initStore();
    const before = store.projects.length;
    store.projects = store.projects.filter(p => p.id !== id);
    if (store.projects.length < before) {
      writeToDisk(store);
      return true;
    }
    return false;
  },

  getCourses: (): CourseItem[] => initStore().courses,
  saveCourse: (course: CourseItem): CourseItem => {
    const store = initStore();
    const index = store.courses.findIndex(c => c.id === course.id);
    if (index >= 0) {
      store.courses[index] = course;
    } else {
      store.courses.unshift(course);
    }
    writeToDisk(store);
    return course;
  },
  deleteCourse: (id: string): boolean => {
    const store = initStore();
    const before = store.courses.length;
    store.courses = store.courses.filter(c => c.id !== id);
    if (store.courses.length < before) {
      writeToDisk(store);
      return true;
    }
    return false;
  },

  getSettings: (): SiteSettings => initStore().settings,
  updateSettings: (newSettings: Partial<SiteSettings>): SiteSettings => {
    const store = initStore();
    store.settings = { ...store.settings, ...newSettings };
    writeToDisk(store);
    return store.settings;
  }
};
