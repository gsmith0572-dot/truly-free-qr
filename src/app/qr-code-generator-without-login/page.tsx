import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "QR Code Generator Without Login or Email | Truly Free QR",
  description: "Make and download a QR code with no login, email or registration. What stays in your browser, what our server stores, and what you give up without an account.",
  keywords: ['qr code generator without login', 'qr code no account required', 'qr code generator no email', 'free qr code no registration', 'qr code generator no sign up'],
  alternates: { canonical: 'https://trulyfreeqr.com/qr-code-generator-without-login' },
  icons: {
    icon: [
      { url: "/favicon.ico?v=3" },
      { url: "/favicon-32.png?v=3", sizes: "32x32", type: "image/png" },
      { url: "/favicon-512.png?v=3", sizes: "512x512", type: "image/png" },
    ],
    apple: "/favicon-512.png?v=3",
  },
  openGraph: {
    title: "QR Code Generator Without Login or Email",
    description: "No account, no email, no registration. See exactly what is stored and where.",
    url: 'https://trulyfreeqr.com/qr-code-generator-without-login',
    siteName: 'Truly Free QR',
    type: 'website',
  },
}

const FAQS: [string, string][] = [
  ["Can I make a QR code without an email address?", "Yes. Open the home page, enter your content and download the PNG or SVG. No email, phone number, password or credit card is requested."],
  ["Are static codes saved anywhere?", "No. A static code is drawn in your browser and is not added to My QR Codes. Download it before you close the page. If you upload a PDF, that file is stored on our server."],
  ["What happens to my codes if I clear my browser?", "Your list and the edit key are deleted, so you can no longer edit those codes. Printed dynamic codes keep opening their last link. Static codes are not affected."],
  ["Does removing a code from My QR Codes delete it?", "No. It only removes the code from the list in your browser. The code keeps redirecting, but you will no longer be able to edit it from My QR Codes. To have it deleted from our server, write to info@klickifyagency.com with the short link."],
]

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: "Truly Free QR — No Login QR Code Generator",
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: 'https://trulyfreeqr.com/qr-code-generator-without-login',
      offers: { '@type': 'Offer', price: '0.00', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
      featureList: ["No account or login", "No email address needed", "PNG and SVG downloads", "Dynamic codes listed in your browser", "No subscription"],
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

export default function NoLoginQRPage() {
  return (
    <div style={{ fontFamily: 'Inter, system-ui, sans-serif', background: '#f7fafc', minHeight: '100vh' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div style={{ maxWidth: 860, margin: '0 auto', padding: '48px 16px 80px' }}>
        <div className="aeo-capsule" style={{ marginBottom: 48 }}>
          <div style={{ display: 'inline-flex', background: 'rgba(0,88,195,0.07)', border: '1px solid rgba(0,88,195,0.2)', borderRadius: 2, padding: '4px 10px', fontSize: 11, fontWeight: 700, color: '#0058c3', letterSpacing: '0.06em', marginBottom: 16 }}>NO LOGIN · NO EMAIL · FREE</div>
          <h1 style={{ fontSize: 'clamp(28px, 6vw, 36px)', fontWeight: 700, color: '#181c1e', letterSpacing: '-0.02em', lineHeight: 1.2, margin: '0 0 16px' }}>QR Code Generator Without Login or Email</h1>
          <p className="aeo-answer" style={{ ...p, fontSize: 16, margin: '0 0 24px' }}>You can make and download a QR code on Truly Free QR without a login, email address or payment. Static codes are drawn in your browser. Codes you make dynamic are stored on our server so that they can redirect, and you edit them only from the browser where you made them. The cost of having no account is that lost access cannot be recovered.</p>
          <Link href="/" style={cta}>Make a QR code →</Link>
        </div>

        <div style={card}>
          <h2 style={h2}>What is stored, and where</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', minWidth: 520, borderCollapse: 'collapse', fontSize: 13, color: '#4a5568', textAlign: 'left' }}>
              <thead>
                <tr>{['What you do', 'In your browser', 'On our server'].map((c) => <th key={c} style={{ padding: '10px 12px', background: '#f1f4f6', color: '#181c1e' }}>{c}</th>)}</tr>
              </thead>
              <tbody>
                {[
                  ['Make a static code', 'Nothing is saved after you leave', 'Nothing about the code'],
                  ['Upload a PDF', 'Nothing is saved after you leave', 'The file, open to anyone with its link'],
                  ['Make a code dynamic', 'Your list of codes and the edit key', 'Short ID, destination, code type, project name, category, creation and last-change dates, and the edit key'],
                  ['Someone scans a dynamic code', 'Nothing', 'Time, country, device type, operating system, browser and a hash of the IP address. Web server logs also keep the raw IP address for about two weeks'],
                ].map((row) => (
                  <tr key={row[0]}>{row.map((c, i) => <td key={i} style={{ padding: '10px 12px', borderTop: '1px solid #e5e9eb', fontWeight: i === 0 ? 600 : 400 }}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ ...p, margin: '16px 0 0' }}>The website also uses Google Analytics and loads Google AdSense code, which can set cookies. The <Link href="/privacy-policy" style={a}>privacy policy</Link> covers this in full.</p>
        </div>

        <div style={card}>
          <h2 style={h2}>What you give up without an account</h2>
          <ul style={bullets}>
            <li>You cannot open your list of codes on another phone or computer.</li>
            <li>If you clear site data, use a private window or lose the device, you can no longer edit those codes.</li>
            <li>There is no password reset, because there is no password. We cannot restore the edit key.</li>
            <li>There are no shared or team lists.</li>
          </ul>
          <p style={p}>If several people must edit the same codes, or you need access from many devices, a service with accounts will suit you better.</p>
        </div>

        <div style={card}>
          <h2 style={h2}>How to protect your access</h2>
          <ol style={list}>
            <li>Make codes you expect to edit in a normal browser window, not a private one.</li>
            <li>Use a device you plan to keep, and exclude trulyfreeqr.com when you clear site data.</li>
            <li>Point the code to a page you control. Then you can change the page itself even if you lose the edit key.</li>
            <li>Keep a copy of the downloaded image and of the short link shown in <Link href="/dashboard" style={a}>My QR Codes</Link>.</li>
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

        <p style={{ ...p, textAlign: 'center', margin: '40px 0 0' }}>Related: <Link href="/dynamic-qr-code-generator" style={a}>Dynamic QR codes</Link> · <Link href="/vcard-qr-code-generator" style={a}>vCard QR codes</Link> · <Link href="/wifi-qr-code-generator" style={a}>WiFi QR codes</Link> · <Link href="/privacy-policy" style={a}>Privacy policy</Link></p>
      </div>
    </div>
  )
}
