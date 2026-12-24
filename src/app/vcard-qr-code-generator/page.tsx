import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "Free vCard QR Code Generator for Business Cards | Truly Free QR",
  description: "Make a free vCard QR code with your name, company, phone, email, website and address. No account. It is static, so a new phone number needs a new code.",
  keywords: ['vcard qr code generator', 'digital business card qr', 'contact qr code free', 'qr code business card maker', 'vcard qr free no subscription'],
  alternates: { canonical: 'https://trulyfreeqr.com/vcard-qr-code-generator' },
  icons: {
    icon: [
      { url: "/favicon.ico?v=3" },
      { url: "/favicon-32.png?v=3", sizes: "32x32", type: "image/png" },
      { url: "/favicon-512.png?v=3", sizes: "512x512", type: "image/png" },
    ],
    apple: "/favicon-512.png?v=3",
  },
  openGraph: {
    title: "Free vCard QR Code Generator for Business Cards",
    description: "Put your contact details in a free QR code. No account. PNG and SVG downloads.",
    url: 'https://trulyfreeqr.com/vcard-qr-code-generator',
    siteName: 'Truly Free QR',
    type: 'website',
  },
}

const FAQS: [string, string][] = [
  ["Can I change the details after printing?", "No. The details are inside the image. Make a new code and print it again, or use a dynamic code that links to a contact page you can update."],
  ["Does a vCard QR code expire?", "No. It is static, so it does not depend on Truly Free QR or on an internet connection. It works for as long as the print can be read."],
  ["Do you store my contact details?", "No. The vCard code is drawn in your browser, and the details are not saved on our server. Anyone who scans the code can read them."],
  ["Can I see how many people saved my contact?", "No. Static codes have no statistics, and a phone does not report whether the contact was saved."],
]

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: "Truly Free QR — vCard QR Code Generator",
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: 'https://trulyfreeqr.com/vcard-qr-code-generator',
      offers: { '@type': 'Offer', price: '0.00', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
      featureList: ["vCard QR codes with seven contact fields", "PNG and SVG downloads", "Colors, frames, shapes and logo", "No account or subscription"],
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
const a = { color: '#0058c3' }
const cta = { display: 'inline-flex', alignItems: 'center', gap: 8, background: 'linear-gradient(135deg,#0058c3,#0070f3)', color: '#fff', borderRadius: 4, padding: '14px 28px', fontSize: 15, fontWeight: 700, textDecoration: 'none' }

export default function VCardQRPage() {
  return (
    <div style={{ fontFamily: 'Inter, system-ui, sans-serif', background: '#f7fafc', minHeight: '100vh' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div style={{ maxWidth: 860, margin: '0 auto', padding: '48px 16px 80px' }}>
        <div className="aeo-capsule" style={{ marginBottom: 48 }}>
          <div style={{ display: 'inline-flex', background: 'rgba(0,88,195,0.07)', border: '1px solid rgba(0,88,195,0.2)', borderRadius: 2, padding: '4px 10px', fontSize: 11, fontWeight: 700, color: '#0058c3', letterSpacing: '0.06em', marginBottom: 16 }}>VCARD · FREE · STATIC</div>
          <h1 style={{ fontSize: 'clamp(28px, 6vw, 36px)', fontWeight: 700, color: '#181c1e', letterSpacing: '-0.02em', lineHeight: 1.2, margin: '0 0 16px' }}>Free vCard QR Code Generator</h1>
          <p className="aeo-answer" style={{ ...p, fontSize: 16, margin: '0 0 24px' }}>A vCard QR code stores your contact details inside the image, so a phone that scans it can offer to save them as a contact. Truly Free QR makes one free with no account. It is static: it does not expire or need our server, but you cannot edit it. If your number changes, you need a new code.</p>
          <Link href="/" style={cta}>Create a vCard QR code →</Link>
        </div>

        <div style={card}>
          <h2 style={h2}>What you can include</h2>
          <p style={p}>First name is the only required field. You can add last name, company, phone, email, website and address. There are no fields for a job title, photo or social profiles.</p>
          <p style={p}>Each detail you add makes the pattern denser, and a dense pattern is harder to scan when printed small. For a business card, name, phone, email and website are usually enough.</p>
        </div>

        <div style={card}>
          <h2 style={h2}>vCard or a link to a contact page?</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', minWidth: 460, borderCollapse: 'collapse', fontSize: 13, color: '#4a5568', textAlign: 'left' }}>
              <thead>
                <tr>{['', 'vCard code', 'Dynamic link code'].map((c, i) => <th key={i} style={{ padding: '10px 12px', background: '#f1f4f6', color: '#181c1e' }}>{c}</th>)}</tr>
              </thead>
              <tbody>
                {[
                  ['After a scan', 'Offers to save the contact', 'Opens your web page'],
                  ['Works without internet', 'Yes', 'No'],
                  ['Change it after printing', 'No', 'Yes, from the same browser'],
                  ['Scan statistics', 'No', 'Yes'],
                  ['You need a web page', 'No', 'Yes'],
                ].map((row) => (
                  <tr key={row[0]}>{row.map((c, i) => <td key={i} style={{ padding: '10px 12px', borderTop: '1px solid #e5e9eb', fontWeight: i === 0 ? 600 : 400 }}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ ...p, margin: '16px 0 0' }}>If your details may change, or you want a photo and social links, put them on a page and use a <Link href="/dynamic-qr-code-generator" style={a}>dynamic code</Link>.</p>
        </div>

        <div style={card}>
          <h2 style={h2}>Make it and test it</h2>
          <ol style={list}>
            <li>On the <Link href="/" style={a}>home page</Link>, open the vCard tab and fill in the fields. The preview updates as you type.</li>
            <li>Write the phone number with its country code, for example +1 601 555 0100.</li>
            <li>Download the SVG for the card design, or the PNG (1100 x 1100 px).</li>
            <li>Print one card at real size, at least 2 cm wide for the code, and save the contact on an iPhone and an Android phone. Check every field before you order the batch.</li>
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

        <p style={{ ...p, textAlign: 'center', margin: '40px 0 0' }}>Related: <Link href="/blog/qr-code-business-card-free" style={a}>Business card guide</Link> · <Link href="/dynamic-qr-code-generator" style={a}>Dynamic QR codes</Link> · <Link href="/wifi-qr-code-generator" style={a}>WiFi QR codes</Link> · <Link href="/blog/qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor" style={a}>QR code size guide</Link></p>
      </div>
    </div>
  )
}
