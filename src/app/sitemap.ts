import { MetadataRoute } from 'next';
import { dbStore } from '@/lib/storage';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://zenxsecurity.com';

  const staticRoutes = [
    '',
    '/services',
    '/services/penetration-testing',
    '/services/web-application-security',
    '/services/web-application-security-assessment',
    '/services/network-security',
    '/services/security-consulting',
    '/services/it-support',
    '/projects',
    '/academy',
    '/labs',
    '/blog',
    '/contact',
    '/assessment',
    '/sample-report',
    '/about',
    '/privacy',
    '/terms',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const blogRoutes = dbStore.getBlogPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const projectRoutes = dbStore.getProjects().map((proj) => ({
    url: `${baseUrl}/projects/${proj.slug}`,
    lastModified: new Date(proj.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes, ...projectRoutes];
}
