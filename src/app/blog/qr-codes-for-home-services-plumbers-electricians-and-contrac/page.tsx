import AuthorBox from "@/components/blog/AuthorBox";
import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "QR Codes for Plumbers, Electricians and Contractors",
  description: "Which QR codes help a home service business, where to put them, how big to print them, and when Google's own review code is enough.",
  alternates: { canonical: "https://trulyfreeqr.com/blog/qr-codes-for-home-services-plumbers-electricians-and-contrac" },
}

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "QR Codes for Plumbers, Electricians and Contractors",
  datePublished: "2026-09-18",
  dateModified: "2026-12-24",
  author: { "@type": "Person", name: "George Smith", url: "https://www.linkedin.com/in/george-smith-832113217/" },
  publisher: { "@type": "Organization", name: "Truly Free QR", url: "https://trulyfreeqr.com" },
  mainEntityOfPage: "https://trulyfreeqr.com/blog/qr-codes-for-home-services-plumbers-electricians-and-contrac",
}

// One source for both the visible FAQ and its structured data.
const FAQS = [
  { q: "How big should the code be on a business card?", a: "At least 2 cm (0.8 in) wide, not counting the white margin. If people hold the card 25 cm away, 2.5 cm is better. A contact card holds more data than a short link, so make it larger." },
  { q: "Can I change the link without reprinting?", a: "Yes, with a dynamic code. Click Make Dynamic (Free) before you download it. Later, edit the link in My QR Codes from the same browser." },
  { q: "Can customers pay with the code?", a: "They can if it opens a payment page from your invoicing or payment provider. Truly Free QR makes the code. It does not handle payments." },
  { q: "Do customers need an app?", a: "Usually not. The camera on most current phones reads QR codes. Print a phone number or web address too, for anyone who cannot scan." },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
}

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: "https://trulyfreeqr.com/blog/qr-codes-for-home-services-plumbers-electricians-and-contrac",
  speakable: { "@type": "SpeakableSpecification", cssSelector: [".aeo-capsule", ".aeo-answer"] },
}

const pStyle = { fontSize: 15, color: "#4a5568", lineHeight: 1.75, margin: "0 0 16px", overflowWrap: "anywhere" } as const
const h2Style = { fontSize: "clamp(19px,2.5vw,24px)", fontWeight: 700, letterSpacing: "-0.02em", margin: "0 0 16px", color: "#181c1e" } as const
const cardStyle = { background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", padding: "18px 22px", marginBottom: 10 } as const
const linkStyle = { color: "#0058c3", fontWeight: 600 } as const
const thStyle = { textAlign: "left", fontSize: 12, fontWeight: 700, color: "#181c1e", padding: "10px", borderBottom: "2px solid rgba(74,85,104,0.15)", verticalAlign: "bottom" } as const
const tdStyle = { fontSize: 13, color: "#4a5568", lineHeight: 1.55, padding: "10px", borderBottom: "1px solid rgba(74,85,104,0.09)", verticalAlign: "top" } as const

export default function Page() {
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f7fafc", minHeight: "100vh", color: "#181c1e" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />

      <div style={{ background: "linear-gradient(160deg,#08122a 0%,#0c1e45 55%,#08122a 100%)", color: "#fff", padding: "56px 20px 44px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", background: "rgba(0,88,195,0.18)", border: "1px solid rgba(0,88,195,0.35)", borderRadius: 2, padding: "4px 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#93c5fd", marginBottom: 20 }}>HOME SERVICES</div>
          <h1 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.12, margin: "0 0 18px" }}>QR Codes for Plumbers, Electricians and Contractors</h1>
          <p className="aeo-capsule" style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", lineHeight: 1.65, margin: "0 0 24px" }}>A home service business can use a free QR code to open a booking form, a price list or a review page from an invoice, a card or a van. Truly Free QR makes them with no account. Use a dynamic code if the link may change, and edit it later from the same browser. For reviews, the free code from your Google Business Profile is enough.</p>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Updated December 24, 2026 · By George Smith</div>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px", paddingBottom: "24px", borderBottom: "1px solid rgba(74,85,104,0.1)" }}><Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} /><div><span style={{ fontSize: "14px", fontWeight: 600, color: "#181c1e", letterSpacing: "-0.01em" }}>George Smith</span><span style={{ fontSize: "13px", color: "#718096", letterSpacing: "-0.01em" }}> — Founder, Klickify Agency</span></div></div>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Four codes worth making</h2>
          <div style={{ overflowX: "auto", marginBottom: 16 }}>
            <table style={{ borderCollapse: "collapse", minWidth: 520, width: "100%", background: "#fff" }}>
              <thead>
                <tr><th style={thStyle}>Where</th><th style={thStyle}>What it opens</th><th style={thStyle}>Type</th></tr>
              </thead>
              <tbody>
                <tr><td style={tdStyle}>Invoice</td><td style={tdStyle}>A form to book the next visit</td><td style={tdStyle}>Dynamic</td></tr>
                <tr><td style={tdStyle}>Business card</td><td style={tdStyle}>Your phone number and email as a contact card</td><td style={tdStyle}>Static vCard, or a link to your website</td></tr>
                <tr><td style={tdStyle}>Sticker on the water heater or panel</td><td style={tdStyle}>A page with your number and what to do in an emergency</td><td style={tdStyle}>Static, to a page you own</td></tr>
                <tr><td style={tdStyle}>Van</td><td style={tdStyle}>Your website</td><td style={tdStyle}>Static</td></tr>
              </tbody>
            </table>
          </div>
          <p style={pStyle}>A sticker on the equipment is the one customers see when something breaks. Keep that page short: your number, your hours and the first safe step, such as where the shutoff valve usually is.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Use Google&apos;s own code for reviews</h2>
          <p style={pStyle}>Google lets a business create a link or QR code to ask for reviews, and it is free. Look for the option in your Business Profile. Google also says that offering free or discounted goods or services in exchange for reviews is <a href="https://support.google.com/business/answer/3474122?hl=en" target="_blank" rel="noopener noreferrer" style={linkStyle}>strictly prohibited</a>. Ask every customer in the same way and offer nothing in return.</p>
          <p style={pStyle}>Make your own review code only if you want your colors and logo, or a scan count. Paste the review link from Google into the generator.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Make a booking code</h2>
          <ol style={{ margin: "0 0 16px", paddingLeft: 22, listStyle: "decimal" }}>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Create a short form with an online form tool. Ask for the name, phone number, address and problem.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Check that the form sends you a notice when someone completes it.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Paste the form&apos;s link in the <Link href="/" style={linkStyle}>generator</Link> and choose dark colors on a light background.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Click <strong>Make Dynamic (Free)</strong> before you download, so you can change forms later without reprinting.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Download the SVG for the printer, and test one copy with two phones.</li>
          </ol>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Print it at the right size</h2>
          <p style={pStyle}>Divide the scan distance by 10, and never go below 2 cm close up. An invoice held 30 cm away needs a 3 cm code. A van scanned from 2 m (6.5 ft) needs a 20 cm (8 in) code. People can only scan a van when it is parked, so keep the phone number large too. The <Link href="/blog/qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor" style={linkStyle}>size guide</Link> explains more.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>See which one gets used</h2>
          <p style={pStyle}>Use a separate dynamic code for the invoice and for the van if you want to compare them. The dashboard shows total and unique scans, the share from phones, the top countries and the last 24 hours. It does not show who scanned or whether they booked. Your form tells you that.</p>
          <p style={pStyle}>For example, a two-person plumbing business could put one code on invoices and another on the van. If only the invoice code gets scans, the van is a good place for a larger phone number.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Keep customer details out of the code</h2>
          <p style={pStyle}>Anyone who scans a code can read what is in it. Do not put a customer&apos;s name, address or account number inside one. Link to a form or to your own secure page.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Frequently Asked Questions</h2>
          {FAQS.map((f) => (
            <div key={f.q} style={cardStyle}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#181c1e", margin: "0 0 8px" }}>{f.q}</h3>
              <p className="aeo-answer" style={{ fontSize: 13, color: "#4a5568", lineHeight: 1.65, margin: 0 }}>{f.a}</p>
            </div>
          ))}
        </section>

        <div style={{ background: "linear-gradient(160deg,#08122a,#0c1e45)", borderRadius: 12, padding: "40px 28px", textAlign: "center", color: "#fff", marginBottom: 40 }}>
          <h2 style={{ fontSize: "clamp(18px,3vw,26px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 10px" }}>Make a code for your business</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", margin: "0 0 24px" }}>Free, no account, no watermark. Designed to be funded by advertising, not subscriptions.</p>
          <Link href="/" style={{ display: "inline-block", padding: "13px 32px", background: "linear-gradient(135deg,#0058c3,#0070f3)", color: "#fff", borderRadius: 4, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>Create a Free QR Code</Link>
        </div>

        <div style={{ borderTop: "1px solid rgba(74,85,104,0.09)", paddingTop: 32 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#718096", marginBottom: 16 }}>RELATED ARTICLES</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Link href="/blog/qr-code-business-card-free" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>QR Code for Business Cards</Link>
            <Link href="/blog/qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>QR Code Size Guide: Print, Signs and Screens</Link>
            <Link href="/blog/qr-code-analytics-free" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Free QR Code Analytics</Link>
          </div>
        </div>
      </div>

      <footer style={{ background: "#fff", borderTop: "1px solid rgba(74,85,104,0.09)", padding: "24px 20px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontSize: 12, color: "#718096" }}>
          <span>2026 Truly Free QR</span>
          <div style={{ display: "flex", gap: 20 }}>
            <Link href="/" style={{ color: "#718096", textDecoration: "none" }}>Generator</Link>
            <Link href="/blog" style={{ color: "#718096", textDecoration: "none" }}>Blog</Link>
            <Link href="/about" style={{ color: "#718096", textDecoration: "none" }}>About</Link>
            <Link href="/privacy-policy" style={{ color: "#718096", textDecoration: "none" }}>Privacy</Link>
          </div>
        </div>

      <AuthorBox />
      </footer>
    </div>
  )
}
