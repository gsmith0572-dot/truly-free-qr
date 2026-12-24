import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "QR Codes for Real Estate Signs and Flyers: Free and Editable | Truly Free QR",
  description: "Put a free QR code on a For Sale sign or flyer and change the listing link later without reprinting. No account. Includes sign size examples.",
  keywords: ['qr code for real estate', 'property listing qr code', 'real estate qr code generator', 'virtual tour qr code', 'open house qr code free'],
  alternates: { canonical: 'https://trulyfreeqr.com/qr-code-for-real-estate' },
  icons: {
    icon: [
      { url: "/favicon.ico?v=3" },
      { url: "/favicon-32.png?v=3", sizes: "32x32", type: "image/png" },
      { url: "/favicon-512.png?v=3", sizes: "512x512", type: "image/png" },
    ],
    apple: "/favicon-512.png?v=3",
  },
  openGraph: {
    title: "QR Codes for Real Estate Signs and Flyers: Free and Editable",
    description: "A free QR code for listings, tours and open houses. Change the link later without reprinting the sign.",
    url: 'https://trulyfreeqr.com/qr-code-for-real-estate',
    siteName: 'Truly Free QR',
    type: 'website',
  },
}

const FAQS: [string, string][] = [
  ["What should a For Sale sign QR code open?", "The page for that property, with photos, price and a way to contact the agent. Avoid sending people to a general home page where they have to search again."],
  ["Can I reuse the sign code when the property sells?", "Yes, if the code is dynamic. Open My QR Codes in the browser where you made it, click Edit and save the new link. The printed code does not change."],
  ["Can I see who scanned the sign?", "No. You see totals: scans, unique scans, the share from mobile phones, the top five countries and the last 24 hours. You do not see names, phone numbers or a list of individual scans. Use a contact form on the page for that."],
  ["Is a static code enough?", "Yes, if the link will never change and you do not need scan counts, such as a link to your own website. A static code does not depend on our service."],
]

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: "Truly Free QR — Real Estate QR Code Generator",
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: 'https://trulyfreeqr.com/qr-code-for-real-estate',
      offers: { '@type': 'Offer', price: '0.00', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
      featureList: ["Dynamic QR codes for property listings", "Change the listing link without reprinting", "Scan counts by country and device type", "PNG and SVG downloads", "No account or subscription"],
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

export default function RealEstateQRPage() {
  return (
    <div style={{ fontFamily: 'Inter, system-ui, sans-serif', background: '#f7fafc', minHeight: '100vh' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div style={{ maxWidth: 860, margin: '0 auto', padding: '48px 16px 80px' }}>
        <div className="aeo-capsule" style={{ marginBottom: 48 }}>
          <div style={{ display: 'inline-flex', background: 'rgba(0,88,195,0.07)', border: '1px solid rgba(0,88,195,0.2)', borderRadius: 2, padding: '4px 10px', fontSize: 11, fontWeight: 700, color: '#0058c3', letterSpacing: '0.06em', marginBottom: 16 }}>REAL ESTATE · FREE · EDITABLE</div>
          <h1 style={{ fontSize: 'clamp(28px, 6vw, 36px)', fontWeight: 700, color: '#181c1e', letterSpacing: '-0.02em', lineHeight: 1.2, margin: '0 0 16px' }}>QR Codes for Real Estate Signs, Flyers and Open Houses</h1>
          <p className="aeo-answer" style={{ ...p, fontSize: 16, margin: '0 0 24px' }}>A real estate QR code opens a listing, virtual tour or contact form when a buyer scans a sign or flyer. Truly Free QR makes it free with no account. Choose a dynamic code and you can send the same printed sign to a new page later. You edit it only from the browser where you made it.</p>
          <Link href="/" style={cta}>Create a property QR code →</Link>
        </div>

        <div style={card}>
          <h2 style={h2}>One code per place, not one for everything</h2>
          <p style={p}>Statistics belong to a code. If the yard sign, the flyer and the window card share one code, you see one combined total. Make one dynamic code for each, and name them in the Project Name field, for example “12 Oak St, yard sign”.</p>
          <ul style={bullets}>
            <li><strong>Yard sign:</strong> the listing page. When the property sells, point it to your current listings.</li>
            <li><strong>Open house flyer:</strong> the tour or a sign-in form. After the event, point it to the listing.</li>
            <li><strong>Window card:</strong> one code per card position, changed when the card changes.</li>
            <li><strong>Brochure:</strong> an uploaded PDF fact sheet of up to 20 MB, or a video tour link.</li>
          </ul>
        </div>

        <div style={card}>
          <h2 style={h2}>How large should the code be on a sign?</h2>
          <p style={p}>Divide the scanning distance by 10, with a 2 cm minimum for close-up scans.</p>
          <ul style={bullets}>
            <li>Flyer held at 30 cm: 30 ÷ 10 = 3 cm.</li>
            <li>Window card read from 1 m: 100 ÷ 10 = 10 cm.</li>
            <li>Yard sign read from 3 m: 300 ÷ 10 = 30 cm.</li>
          </ul>
          <p style={p}>Use the SVG file for signs, because it stays sharp at any size. Place the code where a person on foot can reach that distance safely; do not expect drivers to scan it. More examples are in the <Link href="/blog/qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor" style={a}>size guide</Link>.</p>
        </div>

        <div style={card}>
          <h2 style={h2}>Before you send the sign to print</h2>
          <ol style={list}>
            <li>Click <strong>Make Dynamic (Free)</strong> before you download. A static download cannot be edited later.</li>
            <li>Use the direct https link to the listing. Shortened links such as bit.ly are refused.</li>
            <li>Check who controls the listing page. If the portal removes it after the sale, you will need to edit the code.</li>
            <li>Make the code in a browser you will still have in a few months. Access to edits cannot be recovered.</li>
            <li>Print one copy and scan it from the real distance.</li>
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

        <p style={{ ...p, textAlign: 'center', margin: '40px 0 0' }}>Related: <Link href="/dynamic-qr-code-generator" style={a}>Dynamic QR codes</Link> · <Link href="/vcard-qr-code-generator" style={a}>vCard QR codes</Link> · <Link href="/blog/qr-code-real-estate-flyer-free" style={a}>Real estate flyer guide</Link> · <Link href="/blog/qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor" style={a}>QR code size guide</Link></p>
      </div>
    </div>
  )
}
