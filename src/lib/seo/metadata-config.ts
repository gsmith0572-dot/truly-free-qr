import type { Metadata } from 'next'
import { BASE_URL } from './schema'
const SITE_NAME = 'Truly Free QR'
const DEFAULT_DESCRIPTION = 'Free dynamic QR code generator: codes never expire, no account or credit card needed. Scan analytics, PNG and SVG downloads, and Safe-Scan link checks.'
const DEFAULT_OG_IMAGE = { url: `${BASE_URL}/og/default.png`, width: 1200, height: 630, alt: 'Truly Free QR — Dynamic QR codes, free forever. No expiration.', type: 'image/png' }
export const rootMetadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { default: 'Truly Free QR Code Generator — Dynamic Codes That Never Expire', template: '%s | Truly Free QR' },
  description: DEFAULT_DESCRIPTION,
  keywords: ['qr code generator','free qr code generator','dynamic qr code','qr code no expiration','qr code no subscription','permanent qr code free','truly free dynamic qr code','safe qr code generator','qr code generator without login','free dynamic qr code no expiry'],
  authors: [{ name: 'Truly Free QR', url: BASE_URL }],
  creator: 'Truly Free QR',
  publisher: 'Truly Free QR',
  alternates: { canonical: `${BASE_URL}/`, languages: { 'en-US': `${BASE_URL}/` } },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 } },
  openGraph: { type: 'website', locale: 'en_US', url: BASE_URL, siteName: SITE_NAME, title: 'Free QR Code Generator — Dynamic Codes That Never Expire', description: 'Free QR codes that do not expire. No account needed. Dynamic codes, real-time analytics, SVG export — zero subscriptions, zero account required.', images: [DEFAULT_OG_IMAGE] },
  twitter: { card: 'summary_large_image', site: '@trulyfreeqr', creator: '@trulyfreeqr', title: 'Free QR Code Generator — No Expiration, No Account', description: 'Dynamic QR codes that never expire. Real-time analytics. SVG export. 100% free forever.', images: [`${BASE_URL}/og/default.png`] },
  manifest: `${BASE_URL}/manifest.json`,
  icons: { icon: [{ url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' }, { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' }], apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }] },
}
