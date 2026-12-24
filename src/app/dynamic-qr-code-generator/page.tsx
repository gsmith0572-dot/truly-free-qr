import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "Free Dynamic QR Code Generator: Edit After Printing, No Subscription | Truly Free QR",
  description: "Make a QR code whose link you can change after printing. Free, no account, no subscription, no expiration date. Edits work from the browser where you made it.",
  keywords: ['dynamic qr code generator', 'free dynamic qr code', 'dynamic qr code no expiration', 'editable qr code free', 'trackable qr code free'],
  alternates: { canonical: 'https://trulyfreeqr.com/dynamic-qr-code-generator' },
  icons: {
    icon: [
      { url: "/favicon.ico?v=3" },
      { url: "/favicon-32.png?v=3", sizes: "32x32", type: "image/png" },
      { url: "/favicon-512.png?v=3", sizes: "512x512", type: "image/png" },
    ],
    apple: "/favicon-512.png?v=3",
  },
  openGraph: {
    title: "Free Dynamic QR Code Generator: Edit After Printing, No Subscription",
    description: "Make a QR code you can edit after printing, with no account and no subscription. Scan counts included.",
    url: 'https://trulyfreeqr.com/dynamic-qr-code-generator',
    siteName: 'Truly Free QR',
    type: 'website',
  },
}

const FAQS: [string, string][] = [
  ["Can I make a QR code I can edit later without creating an account?", "Yes. Paste your link on the Truly Free QR home page, click Make Dynamic (Free), then download the code. To change the link later, open My QR Codes in the same browser on the same device, click Edit and save the new link. The printed code stays the same."],
  ["Do these QR codes expire?", "No. Dynamic codes made on Truly Free QR have no expiration date and no trial. They depend on this service being online. Static codes do not depend on our service, unless they open a PDF you uploaded here."],
  ["Is there a subscription or a catch?", "There is no subscription, paid plan or credit card. The service is designed to be funded by advertising. The real limits are that you can edit a code only from the browser where you made it, and that there are no team accounts, bulk creation or custom domains."],
  ["Can I turn a static code I already printed into a dynamic one?", "No. A static code holds its content in the image, so it cannot be changed. Make a new dynamic code and replace the printed one."],
  ["Can I move my dynamic codes to another phone or computer?", "No. The list and the edit key stay in the browser where you made the codes. Make codes you expect to edit on a device you will keep, and do not clear its site data."],
]

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: "Truly Free QR — Dynamic QR Code Generator",
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: 'https://trulyfreeqr.com/dynamic-qr-code-generator',
      offers: { '@type': 'Offer', price: '0.00', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
      featureList: ["Dynamic QR codes that do not expire", "Change the destination after printing", "Scan statistics", "PNG and SVG downloads", "No account or subscription"],
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
    {
      '@type': 'WebPage',
      url: 'https://trulyfreeqr.com/dynamic-qr-code-generator',
      dateModified: '2026-12-24',
      speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.aeo-capsule', '.aeo-answer'] },
    },
  ],
}

const card = { background: '#fff', borderRadius: 8, padding: 'clamp(20px, 5vw, 32px)', marginBottom: 32, boxShadow: '0px 8px 24px rgba(24,28,30,0.06)' }
const h2 = { fontSize: 20, fontWeight: 700, color: '#181c1e', letterSpacing: '-0.02em', margin: '0 0 16px' }
const p = { fontSize: 14, color: '#4a5568', lineHeight: 1.7, margin: '0 0 14px' }
const list = { ...p, paddingLeft: 22, listStyle: 'decimal' }
const a = { color: '#0058c3' }
const cta = { display: 'inline-flex', alignItems: 'center', gap: 8, background: 'linear-gradient(135deg,#0058c3,#0070f3)', color: '#fff', borderRadius: 4, padding: '14px 28px', fontSize: 15, fontWeight: 700, textDecoration: 'none' }

export default function DynamicQRPage() {
  return (
    <div style={{ fontFamily: 'Inter, system-ui, sans-serif', background: '#f7fafc', minHeight: '100vh' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div style={{ maxWidth: 860, margin: '0 auto', padding: '48px 16px 80px' }}>
        <div className="aeo-capsule" style={{ marginBottom: 48 }}>
          <div style={{ display: 'inline-flex', background: 'rgba(0,88,195,0.07)', border: '1px solid rgba(0,88,195,0.2)', borderRadius: 2, padding: '4px 10px', fontSize: 11, fontWeight: 700, color: '#0058c3', letterSpacing: '0.06em', marginBottom: 16 }}>DYNAMIC · FREE · NO EXPIRATION</div>
          <h1 style={{ fontSize: 'clamp(28px, 6vw, 36px)', fontWeight: 700, color: '#181c1e', letterSpacing: '-0.02em', lineHeight: 1.2, margin: '0 0 16px' }}>Free Dynamic QR Code Generator: Change the Link After Printing</h1>
          <p className="aeo-answer" style={{ ...p, fontSize: 16, margin: '0 0 24px' }}>A dynamic QR code holds a short link, so you can change where it leads without printing it again. Truly Free QR makes them free, with no account, subscription, trial or expiration date. You edit a code in My QR Codes, only from the same browser and device where you made it. Web links and PDFs can be dynamic.</p>
          <Link href="/" style={cta}>Create a dynamic QR code →</Link>
        </div>

        <div style={card}>
          <h2 style={h2}>How to make an editable QR code without an account</h2>
          <ol style={list}>
            <li>On the <Link href="/" style={a}>home page</Link>, paste an https link, or upload a PDF of up to 20 MB.</li>
            <li>Choose colors, a frame, shapes and a logo if you want them.</li>
            <li>Click <strong>Make Dynamic (Free)</strong>. Do this before you download: a code downloaded earlier is static and cannot be edited.</li>
            <li>Download the PNG or SVG, scan it with your phone, then print.</li>
            <li>To change the link later, open <Link href="/dashboard" style={a}>My QR Codes</Link> in the same browser, click <strong>Edit</strong>, paste the new link and save.</li>
          </ol>
          <p style={p}><strong>Know this first:</strong> there is no account, so the key that authorizes edits stays in that browser. If you clear its site data or lose the device, you can no longer edit the code, and we do not offer a way to recover access. The printed code keeps working with its last link.</p>
        </div>

        <div style={card}>
          <h2 style={h2}>Static or dynamic: which one do you need?</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', minWidth: 460, borderCollapse: 'collapse', fontSize: 13, color: '#4a5568', textAlign: 'left' }}>
              <thead>
                <tr>{['', 'Static', 'Dynamic'].map((c, i) => <th key={i} style={{ padding: '10px 12px', background: '#f1f4f6', color: '#181c1e' }}>{c}</th>)}</tr>
              </thead>
              <tbody>
                {[
                  ['What the image holds', 'Your content itself', 'A short trulyfreeqr.link address'],
                  ['Change it after printing', 'No', 'Yes, from the same browser'],
                  ['Scan statistics', 'No', 'Yes'],
                  ['Needs our service online', 'No, except for a PDF uploaded here', 'Yes'],
                  ['Expiration date', 'None', 'None'],
                  ['Works for', 'URL, WiFi, vCard, email, text, PDF link', 'URL and PDF'],
                ].map((row) => (
                  <tr key={row[0]}>{row.map((c, i) => <td key={i} style={{ padding: '10px 12px', borderTop: '1px solid #e5e9eb', fontWeight: i === 0 ? 600 : 400 }}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ ...p, margin: '16px 0 0' }}>If the link will never change and you do not need statistics, use a static code. It has one less thing to depend on.</p>
        </div>

        <div style={card}>
          <h2 style={h2}>Why some free QR codes stop working</h2>
          <p style={p}>Many generators give dynamic codes a trial of about 14 days and then deactivate them unless you pay, often $111 to $180 a year. Someone who has already printed the code must then pay or print again.</p>
          <p style={p}>Truly Free QR has no paid plan to lapse: it is designed to be funded by advertising, not subscriptions. The scan itself never shows a page of ours or an ad. If a code of yours has already failed, see <Link href="/blog/qr-code-stopped-working" style={a}>why a QR code stops working</Link>.</p>
        </div>

        <div style={card}>
          <h2 style={h2}>What happens when someone scans</h2>
          <p style={p}>The phone opens the short link. Our server looks up the current destination and sends the phone there with an HTTP 302 redirect. The scan is saved to your statistics afterward.</p>
          <p style={p}>My QR Codes shows total and unique scans, the share from mobile phones, the top five countries and the last 24 hours of activity. Links are <Link href="/safe-qr-code-generator" style={a}>checked by Safe-Scan</Link> when you create or edit a code, not at each scan.</p>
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

        <p style={{ ...p, textAlign: 'center', margin: '40px 0 0' }}>Related: <Link href="/qr-code-generator-without-login" style={a}>How it works without a login</Link> · <Link href="/safe-qr-code-generator" style={a}>Safe-Scan link checks</Link> · <Link href="/qr-code-for-restaurants" style={a}>Restaurant menus</Link> · <Link href="/qr-code-for-real-estate" style={a}>Real estate signs</Link> · <Link href="/google-review-qr-code" style={a}>Google review QR codes</Link> · <Link href="/blog/dynamic-vs-static-qr-codes" style={a}>Dynamic vs static guide</Link></p>
      </div>
    </div>
  )
}
