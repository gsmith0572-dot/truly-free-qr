import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "QR Code for a Restaurant Menu: Free and Editable | Truly Free QR",
  description: "Make a free QR code for your restaurant menu and change the menu link or PDF later without reprinting table cards. No account. Setup, sizes and limits.",
  keywords: ['qr code for restaurants', 'restaurant menu qr code', 'contactless menu qr', 'dynamic qr code restaurant free', 'qr code menu no expiration'],
  alternates: { canonical: 'https://trulyfreeqr.com/qr-code-for-restaurants' },
  icons: {
    icon: [
      { url: "/favicon.ico?v=3" },
      { url: "/favicon-32.png?v=3", sizes: "32x32", type: "image/png" },
      { url: "/favicon-512.png?v=3", sizes: "512x512", type: "image/png" },
    ],
    apple: "/favicon-512.png?v=3",
  },
  openGraph: {
    title: "QR Code for a Restaurant Menu: Free and Editable",
    description: "A free menu QR code you can point to a new menu without reprinting the table cards.",
    url: 'https://trulyfreeqr.com/qr-code-for-restaurants',
    siteName: 'Truly Free QR',
    type: 'website',
  },
}

const FAQS: [string, string][] = [
  ["Can I update the menu without printing the code again?", "Yes. If the web page changes but its address stays the same, you do nothing. If the address changes, a dynamic code lets you save the new one in My QR Codes, from the browser where you made it."],
  ["Why did my restaurant QR code stop working?", "Check three things: whether the menu page or file was moved or deleted, whether the code was made with a service whose trial or plan ended, and whether the print is damaged or too small. Open the menu link directly on a phone. If it works there, the problem is the code or the print."],
  ["Can one code show the menu and connect guests to WiFi?", "No. Each code does one thing. Make a separate WiFi code and label both clearly."],
  ["Can I see how many people scan the menu?", "Yes, for dynamic codes. You see total and unique scans, the share from mobile phones, the top five countries and the last 24 hours. Guests on the same WiFi usually count as one unique scan. To compare tables or rooms, make a separate code for each."],
]

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: "Truly Free QR — Restaurant Menu QR Code Generator",
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: 'https://trulyfreeqr.com/qr-code-for-restaurants',
      offers: { '@type': 'Offer', price: '0.00', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
      featureList: ["Menu QR codes from a link or a PDF", "Change the menu link without reprinting", "Scan counts by country and device type", "PNG and SVG downloads", "No account or subscription"],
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

export default function RestaurantQRPage() {
  return (
    <div style={{ fontFamily: 'Inter, system-ui, sans-serif', background: '#f7fafc', minHeight: '100vh' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div style={{ maxWidth: 860, margin: '0 auto', padding: '48px 16px 80px' }}>
        <div className="aeo-capsule" style={{ marginBottom: 48 }}>
          <div style={{ display: 'inline-flex', background: 'rgba(0,88,195,0.07)', border: '1px solid rgba(0,88,195,0.2)', borderRadius: 2, padding: '4px 10px', fontSize: 11, fontWeight: 700, color: '#0058c3', letterSpacing: '0.06em', marginBottom: 16 }}>RESTAURANTS · FREE · EDITABLE</div>
          <h1 style={{ fontSize: 'clamp(28px, 6vw, 36px)', fontWeight: 700, color: '#181c1e', letterSpacing: '-0.02em', lineHeight: 1.2, margin: '0 0 16px' }}>QR Codes for Restaurant Menus</h1>
          <p className="aeo-answer" style={{ ...p, fontSize: 16, margin: '0 0 24px' }}>A menu QR code opens your menu on a guest’s phone. Truly Free QR makes one free with no account, from a web link or a PDF. Choose a dynamic code and you can switch to a new menu without reprinting table cards. You edit it only from the browser where you made it.</p>
          <Link href="/" style={cta}>Create a menu QR code →</Link>
        </div>

        <div style={card}>
          <h2 style={h2}>Do you need a dynamic code?</h2>
          <p style={p}>It depends on where the menu lives.</p>
          <ul style={bullets}>
            <li><strong>Your menu page always has the same address.</strong> You update the page, not the link, so a static code is enough. Use a dynamic one only if you want scan counts.</li>
            <li><strong>Your menu is a PDF.</strong> Use a dynamic code. Each new PDF has a new address, and a dynamic code can follow it.</li>
            <li><strong>You may change website or ordering system.</strong> Use a dynamic code.</li>
          </ul>
        </div>

        <div style={card}>
          <h2 style={h2}>Set it up</h2>
          <ol style={list}>
            <li>On the <Link href="/" style={a}>home page</Link>, paste the menu link, or open the PDF tab and upload a file of up to 20 MB.</li>
            <li>Click <strong>Make Dynamic (Free)</strong>, then download the PNG or SVG.</li>
            <li>Print one test card and scan it with an iPhone and an Android phone, using mobile data as well as your WiFi.</li>
            <li>Print the cards with a line such as “Scan for the menu” beside the code.</li>
          </ol>
          <p style={p}>To replace a PDF menu, upload the new file on the home page and copy its address from the “Or paste a direct URL” box. Then open <Link href="/dashboard" style={a}>My QR Codes</Link>, click Edit and paste it. An uploaded PDF can be opened by anyone who has its link.</p>
        </div>

        <div style={card}>
          <h2 style={h2}>Size and placement</h2>
          <p style={p}>Divide the scanning distance by 10, with a 2 cm minimum. A table card scanned from 30 cm needs a 3 cm code. A window poster scanned from 2 m needs 20 cm.</p>
          <p style={p}>Keep a few printed menus for guests who cannot or do not want to scan. Check the cards regularly for stickers placed over your code: <Link href="/safe-qr-code-generator" style={a}>link checks</Link> cannot detect those.</p>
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

        <p style={{ ...p, textAlign: 'center', margin: '40px 0 0' }}>Related: <Link href="/wifi-qr-code-generator" style={a}>WiFi QR codes</Link> · <Link href="/google-review-qr-code" style={a}>Google review QR codes</Link> · <Link href="/dynamic-qr-code-generator" style={a}>Dynamic QR codes</Link> · <Link href="/blog/qr-code-restaurant-menu-free" style={a}>Restaurant menu guide</Link></p>
      </div>
    </div>
  )
}
