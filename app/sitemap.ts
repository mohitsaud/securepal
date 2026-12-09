import type { MetadataRoute } from 'next';
import { industryProfiles } from '@/data/industries';
import { getPublishedBlogs } from '@/lib/blog-store';
import { SITE_URL } from '@/lib/seo-metadata';

export const dynamic = 'force-dynamic';

const corePages = [
  { path: '/', changeFrequency: 'weekly' as const, priority: 1.0 },
  { path: '/services', changeFrequency: 'weekly' as const, priority: 0.9 },
  { path: '/pricing', changeFrequency: 'weekly' as const, priority: 0.9 },
  { path: '/packages', changeFrequency: 'weekly' as const, priority: 0.9 },
  { path: '/packages/request-quote', changeFrequency: 'monthly' as const, priority: 0.8 },
  { path: '/book-service', changeFrequency: 'monthly' as const, priority: 0.8 },
  { path: '/contact', changeFrequency: 'monthly' as const, priority: 0.8 },
  { path: '/about', changeFrequency: 'monthly' as const, priority: 0.8 },
  { path: '/industries', changeFrequency: 'monthly' as const, priority: 0.8 },
  { path: '/blog', changeFrequency: 'weekly' as const, priority: 0.8 },
  { path: '/our-work', changeFrequency: 'monthly' as const, priority: 0.7 },
  { path: '/testimonials', changeFrequency: 'monthly' as const, priority: 0.7 },
  { path: '/trust-centre', changeFrequency: 'monthly' as const, priority: 0.7 },
];

const servicePages = [
  '/services/ai-solutions',
  '/services/cctv-monitoring',
  '/services/cloud-solutions',
  '/services/computer-repair',
  '/services/cybersecurity',
  '/services/cybersecurity-health-check',
  '/services/data-backup',
  '/services/data-management',
  '/services/data-migration',
  '/services/digital-marketing',
  '/services/email-migration',
  '/services/email-services',
  '/services/full-service',
  '/services/infrastructure',
  '/services/it-support',
  '/services/office-suite-setup',
  '/services/phone-repair',
  '/services/router-installation',
  '/services/voip-setup',
  '/services/web-development-consulting',
  '/services/website-design',
  '/services/website-hosting',
];

const legalPages = ['/privacy-policy', '/terms-conditions'];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogPosts = await getPublishedBlogs();
  const now = new Date();

  const coreEntries: MetadataRoute.Sitemap = corePages.map(
    ({ path, changeFrequency, priority }) => ({
      url: new URL(path, SITE_URL).toString(),
      lastModified: now,
      changeFrequency,
      priority,
    }),
  );

  const serviceEntries: MetadataRoute.Sitemap = servicePages.map((path) => ({
    url: new URL(path, SITE_URL).toString(),
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const industryEntries: MetadataRoute.Sitemap = industryProfiles.map(
    (industry) => ({
      url: new URL(`/industries/${industry.slug}`, SITE_URL).toString(),
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
    }),
  );

  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: new URL(`/blog/${post.slug}`, SITE_URL).toString(),
    lastModified: new Date(post.updatedAt || post.publishedAt || post.createdAt),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const legalEntries: MetadataRoute.Sitemap = legalPages.map((path) => ({
    url: new URL(path, SITE_URL).toString(),
    lastModified: now,
    changeFrequency: 'yearly',
    priority: 0.3,
  }));

  return [
    ...coreEntries,
    ...serviceEntries,
    ...industryEntries,
    ...blogEntries,
    ...legalEntries,
  ];
}
