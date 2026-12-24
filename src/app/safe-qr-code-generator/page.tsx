import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "Safe QR Code Generator: Link Checks for Dynamic Codes | Truly Free QR",
  description: "Safe-Scan checks a dynamic QR code’s link when you create or edit it: https only, no URL shorteners, Google Safe Browsing lookup. What it catches and what it cannot.",
  keywords: ['safe qr code generator', 'secure qr code maker', 'anti phishing qr code', 'safe scan qr', 'qr code phishing protection'],
  alternates: { canonical: 'https://trulyfreeqr.com/safe-qr-code-generator' },
  icons: {
    icon: [
      { url: "/favicon.ico?v=3" },
      { url: "/favicon-32.png?v=3", sizes: "32x32", type: "image/png" },
      { url: "/favicon-512.png?v=3", sizes: "512x512", type: "image/png" },
    ],
    apple: "/favicon-512.png?v=3",
  },
  openGraph: {
    title: "Safe QR Code Generator: Link Checks for Dynamic Codes",
    description: "Link checks when you create or edit a dynamic QR code. What they catch and what they cannot.",
    url: 'https://trulyfreeqr.com/safe-qr-code-generator',
    siteName: 'Truly Free QR',
    type: 'website',
  },
}

const FAQS: [string, string][] = [
  ["What is QR code phishing (quishing)?", "It is phishing that uses a QR code to hide a harmful link. The person scans the code and lands on a fake page that asks for a password, a payment or a download."],
  ["How can I tell if a QR code is safe to scan?", "Look for a sticker on top of the original. Read the web address your phone shows before you open it. Do not enter passwords or card details after scanning a code from an unexpected email or message."],
  ["Does Safe-Scan warn people who scan my code?", "No. A scan goes straight to the destination. The checks run only when the code is created or edited, and when someone opens its Safe-Scan page."],
  ["Why was my link refused?", "The usual reasons are an http link, a URL shortener or a domain ending on the high-risk list. Paste the full https address of the final page."],
]

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: "Truly Free QR — Safe QR Code Generator",
      applicationCategory: 'SecurityApplication',
      operatingSystem: 'Web',
      url: 'https://trulyfreeqr.com/safe-qr-code-generator',
      offers: { '@type': 'Offer', price: '0.00', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
      featureList: ["Link checks when a dynamic code is created or edited", "https-only destinations", "Google Safe Browsing lookup", "Safe-Scan page that shows the destination", "No account required"],
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
}

const card = { background: '#fff', borderRadius: 8, padding: 'clamp(20px, 5vw, 32px)', marginBottom: 32, boxShadow: '0px 8px 24px rgba(24,28,30,0.06)' }
const h2 = { fontSize: 20, fontWeight: 700, color: '#181c1e', letterSpacing: '-0.02em', margin: '0 0 16px' }
const p = { fontSize: 14, color: '#4a5568', lineHeight: 1.7, margin: '0 0 14px' }
const list = { ...p, paddingLeft: 22, listStyle: 'decimal' }
const bullets = { ...p, paddingLeft: 22, listStyle: 'disc' }
const a = { color: '#0058c3' }
const cta = { display: 'inline-flex', alignItems: 'center', gap: 8, background: 'linear-gradient(135deg,#0058c3,#0070f3)', color: '#fff', borderRadius: 4, padding: '14px 28px', fontSize: 15, fontWeight: 700, textDecoration: 'none' }

export default function SafeQRPage() {
  return (
    <div style={{ fontFamily: 'Inter, system-ui, sans-serif', background: '#f7fafc', minHeight: '100vh' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div style={{ maxWidth: 860, margin: '0 auto', padding: '48px 16px 80px' }}>
        <div className="aeo-capsule" style={{ marginBottom: 48 }}>
          <div style={{ display: 'inline-flex', background: 'rgba(0,88,195,0.07)', border: '1px solid rgba(0,88,195,0.2)', borderRadius: 2, padding: '4px 10px', fontSize: 11, fontWeight: 700, color: '#0058c3', letterSpacing: '0.06em', marginBottom: 16 }}>SAFE-SCAN LINK CHECKS</div>
          <h1 style={{ fontSize: 'clamp(28px, 6vw, 36px)', fontWeight: 700, color: '#181c1e', letterSpacing: '-0.02em', lineHeight: 1.2, margin: '0 0 16px' }}>Safe QR Code Generator: What Safe-Scan Checks and What It Cannot</h1>
          <p className="aeo-answer" style={{ ...p, fontSize: 16, margin: '0 0 24px' }}>Safe-Scan checks the link of a dynamic QR code when you create or edit it. It accepts only https links, refuses URL shorteners and high-risk address patterns, and looks the link up on Google Safe Browsing. It is free and needs no account. It does not run when someone scans the code, and static codes are not checked.</p>
          <Link href="/" style={cta}>Make a checked QR code →</Link>
        </div>

        <div style={card}>
          <h2 style={h2}>What Safe-Scan refuses</h2>
          <ul style={bullets}>
            <li>Links that start with http:// instead of https://.</li>
            <li>URL shorteners such as bit.ly, tinyurl.com, youtu.be and wa.me, because they hide the final address.</li>
            <li>Temporary tunnel addresses such as ngrok and trycloudflare, whose content can change at any time.</li>
            <li>Some domain endings and address patterns often used for abuse, including .xyz and .top. A legitimate site can be refused too.</li>
            <li>Links that Google Safe Browsing reports as malware, phishing or unwanted software.</li>
          </ul>
          <p style={p}>If a link is refused, the dynamic code is not created. On an edit, the old link stays. If Google does not answer, the other checks decide, and the Safe-Scan page may still list the Google check as passed.</p>
        </div>

        <div style={card}>
          <h2 style={h2}>What it cannot do</h2>
          <ul style={bullets}>
            <li>It does not check the link again at each scan. A page can turn harmful after the code is made.</li>
            <li>It cannot stop someone from placing a sticker over your printed code.</li>
            <li>It does not prove that a website is honest. It only reports that these checks found no problem.</li>
          </ul>
          <p style={p}>Every dynamic code has a Safe-Scan page that shows its full destination and runs the checks again when you open it. If the checks pass, the page continues to the destination after 3 seconds. The link to that page appears after you create the code. A normal scan does not show it.</p>
        </div>

        <div style={card}>
          <h2 style={h2}>How common is QR phishing?</h2>
          <p style={p}>Mimecast found 716,306 malicious QR codes in email attachments in Q3 2025 and 655,673 in Q4 2025, according to the <a href="https://docs.apwg.org/reports/apwg_trends_report_q4_2025.pdf" target="_blank" rel="noopener noreferrer" style={a}>Anti-Phishing Working Group</a>. Those figures cover email, not stickers on signs or tables.</p>
          <p style={p}>Read <Link href="/blog/qr-code-phishing-protection" style={a}>how QR phishing works</Link> for the details.</p>
        </div>

        <div style={card}>
          <h2 style={h2}>If you print codes for the public</h2>
          <ol style={list}>
            <li>Print your domain name beside the code, so people can compare it with the address on their phone.</li>
            <li>Scan your own codes regularly and look for stickers on top.</li>
            <li>Do not ask for a password or payment on the first page after a scan unless it is necessary.</li>
            <li>Remove old signs when a campaign ends.</li>
          </ol>
        </div>

        <div style={card}>
          <h2 style={{ ...h2, marginBottom: 24 }}>Frequently asked questions</h2>
          {FAQS.map(([q, answer], i) => (
            <div key={q} style={{ borderTop: i === 0 ? 'none' : '1px solid rgba(74,85,104,0.1)', paddingTop: i === 0 ? 0 : 20, marginTop: i === 0 ? 0 : 20 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: '#181c1e', margin: '0 0 8px' }}>{q}</h3>
              <p className="aeo-answer" style={{ ...p, margin: 0 }}>{answer}</p>
            </div>
          ))}
        </div>

        <p style={{ ...p, textAlign: 'center', margin: '40px 0 0' }}>Related: <Link href="/dynamic-qr-code-generator" style={a}>Dynamic QR codes</Link> · <Link href="/qr-code-generator-without-login" style={a}>How it works without a login</Link> · <Link href="/contact" style={a}>Report a harmful code</Link></p>
      </div>
    </div>
  )
}
