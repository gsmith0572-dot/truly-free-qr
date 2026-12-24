import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "Free WiFi QR Code Generator: No Account Needed | Truly Free QR",
  description: "Make a free QR code that lets guests join your WiFi without typing the password. WPA/WPA2, WEP or open networks. The password is not stored on our server.",
  keywords: ['wifi qr code generator', 'qr code for wifi', 'wifi password qr code', 'scan to connect wifi qr', 'free wifi qr code maker'],
  alternates: { canonical: 'https://trulyfreeqr.com/wifi-qr-code-generator' },
  icons: {
    icon: [
      { url: "/favicon.ico?v=3" },
      { url: "/favicon-32.png?v=3", sizes: "32x32", type: "image/png" },
      { url: "/favicon-512.png?v=3", sizes: "512x512", type: "image/png" },
    ],
    apple: "/favicon-512.png?v=3",
  },
  openGraph: {
    title: "Free WiFi QR Code Generator: No Account Needed",
    description: "Let guests join your WiFi without typing the password. Free, no account.",
    url: 'https://trulyfreeqr.com/wifi-qr-code-generator',
    siteName: 'Truly Free QR',
    type: 'website',
  },
}

const FAQS: [string, string][] = [
  ["Do you store my WiFi password?", "No. The code is drawn in your browser and the password is not sent to our server. It is readable by anyone who scans the printed code."],
  ["Can I change the password without printing a new code?", "No. The password is inside the image, and WiFi codes cannot be dynamic. Make a new code each time the password changes."],
  ["Which security type should I choose?", "Choose WPA/WPA2 for most home and business routers, None for an open network, and WEP only for old equipment that still uses it."],
  ["Why does the phone fail to connect?", "The usual causes are a wrong capital letter or space in the network name, the wrong password or the wrong security type. Make the code again and test it with a phone that has not saved the network."],
  ["Does the guest need internet to scan it?", "No. The phone reads the network details from the image itself."],
]

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: "Truly Free QR — WiFi QR Code Generator",
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: 'https://trulyfreeqr.com/wifi-qr-code-generator',
      offers: { '@type': 'Offer', price: '0.00', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
      featureList: ["WiFi QR codes for WPA/WPA2, WEP and open networks", "PNG and SVG downloads", "Password not stored on our server", "No account or subscription"],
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

export default function WiFiQRPage() {
  return (
    <div style={{ fontFamily: 'Inter, system-ui, sans-serif', background: '#f7fafc', minHeight: '100vh' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div style={{ maxWidth: 860, margin: '0 auto', padding: '48px 16px 80px' }}>
        <div className="aeo-capsule" style={{ marginBottom: 48 }}>
          <div style={{ display: 'inline-flex', background: 'rgba(0,88,195,0.07)', border: '1px solid rgba(0,88,195,0.2)', borderRadius: 2, padding: '4px 10px', fontSize: 11, fontWeight: 700, color: '#0058c3', letterSpacing: '0.06em', marginBottom: 16 }}>WIFI · FREE · STATIC</div>
          <h1 style={{ fontSize: 'clamp(28px, 6vw, 36px)', fontWeight: 700, color: '#181c1e', letterSpacing: '-0.02em', lineHeight: 1.2, margin: '0 0 16px' }}>Free WiFi QR Code Generator</h1>
          <p className="aeo-answer" style={{ ...p, fontSize: 16, margin: '0 0 24px' }}>A WiFi QR code stores your network name, password and security type inside the image, so a phone that scans it can offer to join without typing. Truly Free QR makes one free with no account, and the password is not stored on our server. The code is static: if you change the password, you need a new code.</p>
          <Link href="/" style={cta}>Create a WiFi QR code →</Link>
        </div>

        <div style={card}>
          <h2 style={h2}>How to make one</h2>
          <ol style={list}>
            <li>On the <Link href="/" style={a}>home page</Link>, open the WiFi tab.</li>
            <li>Type the network name exactly as it appears on your phone. Capital letters and spaces count.</li>
            <li>Type the password. Symbols such as ; : , and \ are handled for you.</li>
            <li>Choose the security type: WPA/WPA2, WEP or None.</li>
            <li>Download the PNG or SVG, then test it with a phone that has never joined the network.</li>
          </ol>
          <p style={p}>WPA/WPA2 is the right choice for most routers. The generator has no option for hidden networks or for routers set to WPA3 only.</p>
        </div>

        <div style={card}>
          <h2 style={h2}>Share a guest network, not your main one</h2>
          <p style={p}>Anyone who scans or photographs the code can read the password. In a café, rental or office, put the code on a guest network that cannot reach your computers, printers or cameras.</p>
          <p style={p}>When you change the guest password, print a new code and remove the old one.</p>
        </div>

        <div style={card}>
          <h2 style={h2}>Where to print it</h2>
          <ul style={bullets}>
            <li>Table card or bedside card scanned from 30 cm: 30 ÷ 10 = 3 cm.</li>
            <li>Reception sign scanned from 1 m: 100 ÷ 10 = 10 cm.</li>
            <li>Never smaller than 2 cm. Use dark on light and leave the white margin around the code.</li>
          </ul>
          <p style={p}>Print the network name below the code, so guests know which network they are joining. Some older phones need a QR scanner app or must join by hand.</p>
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

        <p style={{ ...p, textAlign: 'center', margin: '40px 0 0' }}>Related: <Link href="/blog/qr-code-wifi-password-free" style={a}>WiFi password guide</Link> · <Link href="/qr-code-for-restaurants" style={a}>Restaurant menus</Link> · <Link href="/vcard-qr-code-generator" style={a}>vCard QR codes</Link> · <Link href="/blog/qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor" style={a}>QR code size guide</Link></p>
      </div>
    </div>
  )
}
