import type { MetadataRoute } from 'next'
import { BASE_URL } from '@/lib/seo/schema'
import { nichePages } from '@/lib/seo/metadata-config'

const STATIC_SLUGS = new Set([
  'dynamic-qr-code-generator',
  'permanent-qr-code-free',
  'qr-code-no-subscription',
])

const BLOG_POSTS: { slug: string; date: string }[] = [
  { slug: 'qr-code-printing-tips-what-printers-get-right-and-wrong', date: '2026-10-31' },
  { slug: 'qr-code-design-principles-colors-logos-and-what-affects-scan', date: '2026-10-23' },
  { slug: 'how-qr-codes-work-the-technical-explanation-for-nonengineers', date: '2026-10-16' },
  { slug: 'qr-code-scan-test-logo-size-blur-contrast', date: '2026-10-12' },
  { slug: 'qr-codes-for-home-services-plumbers-electricians-and-contrac', date: '2026-09-18' },
  { slug: 'qr-code-statistics', date: '2026-05-04' },
  { slug: 'qr-code-market-size', date: '2026-05-04' },
  { slug: 'qr-code-industry-usage', date: '2026-05-04' },
  { slug: 'best-free-qr-code-generator', date: '2026-05-04' },
  { slug: 'dynamic-vs-static-qr-codes', date: '2026-04-27' },
  { slug: 'qr-code-stopped-working', date: '2026-04-27' },
  { slug: 'qr-code-phishing-protection', date: '2026-05-04' },
  { slug: 'how-starbucks-uses-qr-codes', date: '2026-05-04' },
  { slug: 'how-mcdonalds-uses-qr-codes', date: '2026-05-04' },
  { slug: 'how-coca-cola-uses-qr-codes', date: '2026-05-04' },
  { slug: 'how-nike-uses-qr-codes', date: '2026-05-04' },
  { slug: 'codigo-qr-menu-restaurante', date: '2026-05-04' },
  { slug: 'generador-codigos-qr-gratis', date: '2026-05-04' },
  { slug: 'free-dynamic-qr-code-generator-no-expiration', date: '2026-06-10' },
  { slug: 'qr-code-restaurant-menu-free', date: '2026-06-10' },
  { slug: 'qr-code-business-card-free', date: '2026-06-10' },
  { slug: 'qr-code-alternatives-bitly-free', date: '2026-06-10' },
  { slug: 'why-do-qr-codes-expire', date: '2026-06-10' },
  { slug: 'how-to-create-qr-code-free', date: '2026-06-10' },
  { slug: 'qr-code-product-packaging-free', date: '2026-06-10' },
  { slug: 'qr-code-real-estate-flyer-free', date: '2026-06-10' },
  { slug: 'qr-code-analytics-free', date: '2026-06-10' },
  { slug: 'qr-code-generator-events-free', date: '2026-06-10' },
  { slug: 'how-to-update-qr-code-without-reprinting', date: '2026-06-10' },
  { slug: 'qr-code-wifi-password-free', date: '2026-06-10' },
  { slug: 'qr-code-for-churches-nonprofits', date: '2026-08-29' },
  { slug: 'qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor', date: '2026-08-29' },
  { slug: 'qr-codes-for-insurance-agents-and-brokers', date: '2026-08-29' },
  { slug: 'qr-codes-for-accountants-and-financial-advisors', date: '2026-08-29' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: new Date(), changeFrequency: 'daily', priority: 1.0 },
    { url: `${BASE_URL}/dynamic-qr-code-generator`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.95 },
    { url: `${BASE_URL}/permanent-qr-code-free`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.95 },
    { url: `${BASE_URL}/qr-code-no-subscription`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/google-review-qr-code`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/privacy-policy`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/terms-of-service`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
  ]

  const nicheRoutes: MetadataRoute.Sitemap = Object.values(nichePages)
    .filter((p) => !p.noIndex && !STATIC_SLUGS.has(p.slug))
    .map((p) => ({
      url: `${BASE_URL}/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }))

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((p) => ({
    url: `${BASE_URL}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }))

  return [...staticRoutes, ...nicheRoutes, ...blogRoutes]
}
