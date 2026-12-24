import type { MetadataRoute } from 'next'
import { BASE_URL } from '@/lib/seo/schema'

const UPDATED = new Date('2026-12-24')

const TOOL_PAGES = [
  'qr-code-generator-without-login',
  'wifi-qr-code-generator',
  'vcard-qr-code-generator',
  'qr-code-for-restaurants',
  'qr-code-for-real-estate',
  'safe-qr-code-generator',
]

const BLOG_POSTS: { slug: string; date: string }[] = [
  { slug: 'how-brands-use-qr-codes', date: '2026-12-24' },
  { slug: 'qr-code-design-principles-colors-logos-and-what-affects-scan', date: '2026-12-24' },
  { slug: 'how-qr-codes-work-the-technical-explanation-for-nonengineers', date: '2026-12-24' },
  { slug: 'qr-code-scan-test-logo-size-blur-contrast', date: '2026-12-24' },
  { slug: 'qr-codes-for-home-services-plumbers-electricians-and-contrac', date: '2026-12-24' },
  { slug: 'qr-code-statistics', date: '2026-12-24' },
  { slug: 'best-free-qr-code-generator', date: '2026-12-24' },
  { slug: 'dynamic-vs-static-qr-codes', date: '2026-12-24' },
  { slug: 'qr-code-stopped-working', date: '2026-12-24' },
  { slug: 'qr-code-phishing-protection', date: '2026-12-24' },
  { slug: 'how-starbucks-uses-qr-codes', date: '2026-12-24' },
  { slug: 'codigo-qr-menu-restaurante', date: '2026-12-24' },
  { slug: 'generador-codigos-qr-gratis', date: '2026-12-24' },
  { slug: 'free-dynamic-qr-code-generator-no-expiration', date: '2026-12-24' },
  { slug: 'qr-code-restaurant-menu-free', date: '2026-12-24' },
  { slug: 'qr-code-business-card-free', date: '2026-12-24' },
  { slug: 'qr-code-alternatives-bitly-free', date: '2026-12-24' },
  { slug: 'qr-code-product-packaging-free', date: '2026-12-24' },
  { slug: 'qr-code-real-estate-flyer-free', date: '2026-12-24' },
  { slug: 'qr-code-analytics-free', date: '2026-12-24' },
  { slug: 'qr-code-generator-events-free', date: '2026-12-24' },
  { slug: 'how-to-update-qr-code-without-reprinting', date: '2026-12-24' },
  { slug: 'qr-code-wifi-password-free', date: '2026-12-24' },
  { slug: 'qr-code-for-churches-nonprofits', date: '2026-12-24' },
  { slug: 'qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor', date: '2026-12-24' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: UPDATED, changeFrequency: 'daily', priority: 1.0 },
    { url: `${BASE_URL}/dynamic-qr-code-generator`, lastModified: UPDATED, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${BASE_URL}/google-review-qr-code`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/about`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/contact`, lastModified: UPDATED, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/blog`, lastModified: UPDATED, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/privacy-policy`, lastModified: UPDATED, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/terms-of-service`, lastModified: UPDATED, changeFrequency: 'yearly', priority: 0.3 },
  ]

  const toolRoutes: MetadataRoute.Sitemap = TOOL_PAGES.map((slug) => ({
    url: `${BASE_URL}/${slug}`,
    lastModified: UPDATED,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((p) => ({
    url: `${BASE_URL}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  return [...staticRoutes, ...toolRoutes, ...blogRoutes]
}
