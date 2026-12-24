import AuthorBox from "@/components/blog/AuthorBox";
import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "QR Code for Real Estate Flyers: Free and Editable",
  description: "Make a free QR code for a listing flyer or yard sign, change the link when the home sells, and print it at a size people can scan.",
  alternates: { canonical: "https://trulyfreeqr.com/blog/qr-code-real-estate-flyer-free" },
}

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "QR Code for Real Estate Flyers and Yard Signs",
  datePublished: "2026-06-10",
  dateModified: "2026-12-24",
  author: { "@type": "Person", name: "George Smith", url: "https://www.linkedin.com/in/george-smith-832113217/" },
  publisher: { "@type": "Organization", name: "Truly Free QR", url: "https://trulyfreeqr.com" },
  mainEntityOfPage: "https://trulyfreeqr.com/blog/qr-code-real-estate-flyer-free",
}

// One source for both the visible FAQ and its structured data.
const FAQS = [
  { q: "Can I change the link after printing the flyers?", a: "Yes, if the code is dynamic. Edit it in My QR Codes in the same browser where you created it. The printed code does not change, and the next scan opens the new address." },
  { q: "Will the code work on a sign that stays outside?", a: "The code itself does not wear out, but the print can fade, tear or get dirty. Ask the sign maker for outdoor material and scan the sign from time to time." },
  { q: "Is this the same as making the code with Bitly?", a: "No. On Bitly's pricing page, checked December 24, 2026, the free plan includes 2 QR codes a month, and changing where a code points starts on the Core plan, billed at $120 a year. Truly Free QR lets you edit the link for free, but only from the browser where you made the code." },
  { q: "What if I change computers?", a: "Your printed codes keep working with their last link, but you cannot edit them from the new computer. There are no accounts and we cannot restore access." },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
}

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: "https://trulyfreeqr.com/blog/qr-code-real-estate-flyer-free",
  speakable: { "@type": "SpeakableSpecification", cssSelector: [".aeo-capsule", ".aeo-answer"] },
}

const pStyle = { fontSize: 15, color: "#4a5568", lineHeight: 1.75, margin: "0 0 16px", overflowWrap: "anywhere" } as const
const h2Style = { fontSize: "clamp(19px,2.5vw,24px)", fontWeight: 700, letterSpacing: "-0.02em", margin: "0 0 16px", color: "#181c1e" } as const
const cardStyle = { background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", padding: "18px 22px", marginBottom: 10 } as const
const linkStyle = { color: "#0058c3", fontWeight: 600 } as const
const thStyle = { textAlign: "left", fontSize: 12, fontWeight: 700, color: "#181c1e", padding: "10px", borderBottom: "2px solid rgba(74,85,104,0.15)", verticalAlign: "bottom" } as const
const tdStyle = { fontSize: 13, color: "#4a5568", lineHeight: 1.55, padding: "10px", borderBottom: "1px solid rgba(74,85,104,0.09)", verticalAlign: "top" } as const

export default function ArticleQRRealEstateFlyerFree() {
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f7fafc", minHeight: "100vh", color: "#181c1e" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />

      <div style={{ background: "linear-gradient(160deg,#08122a 0%,#0c1e45 55%,#08122a 100%)", color: "#fff", padding: "56px 20px 44px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", background: "rgba(0,88,195,0.18)", border: "1px solid rgba(0,88,195,0.35)", borderRadius: 2, padding: "4px 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#93c5fd", marginBottom: 20 }}>REAL ESTATE</div>
          <h1 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.12, margin: "0 0 18px" }}>QR Code for Real Estate Flyers and Yard Signs</h1>
          <p className="aeo-capsule" style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", lineHeight: 1.65, margin: "0 0 24px" }}>You can make a free QR code for a listing on Truly Free QR with no account. Make it dynamic if you want to change the link after the flyers are printed, for example when the home sells or the listing moves to a new address. You edit it in My QR Codes, only from the browser where you made it. If you control the listing page yourself, a static code is enough.</p>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Updated December 24, 2026 · By George Smith</div>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px", paddingBottom: "24px", borderBottom: "1px solid rgba(74,85,104,0.1)" }}><Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} /><div><span style={{ fontSize: "14px", fontWeight: 600, color: "#181c1e", letterSpacing: "-0.01em" }}>George Smith</span><span style={{ fontSize: "13px", color: "#718096", letterSpacing: "-0.01em" }}> — Founder, Klickify Agency</span></div></div>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>What the code should open</h2>
          <p style={pStyle}>Send people to one page about that home: photos, price, open house times and how to reach you. A page on your own website is the best choice because you can update it at any time. A listing on a portal also works, but you do not control what the portal shows or when it removes the page.</p>
          <div style={{ overflowX: "auto", marginBottom: 16 }}>
            <table style={{ borderCollapse: "collapse", minWidth: 520, width: "100%", background: "#fff" }}>
              <thead>
                <tr><th style={thStyle}>When this happens</th><th style={thStyle}>Dynamic code</th><th style={thStyle}>Static code to your own page</th></tr>
              </thead>
              <tbody>
                <tr><td style={tdStyle}>The price changes</td><td style={tdStyle}>Update the page</td><td style={tdStyle}>Update the page</td></tr>
                <tr><td style={tdStyle}>The open house moves</td><td style={tdStyle}>Update the page or change the link</td><td style={tdStyle}>Update the page</td></tr>
                <tr><td style={tdStyle}>The home sells</td><td style={tdStyle}>Change the link to similar homes</td><td style={tdStyle}>Put similar homes on that page</td></tr>
                <tr><td style={tdStyle}>The page moves to a new address</td><td style={tdStyle}>Change the link</td><td style={tdStyle}>Redirect the old address, or reprint</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Flyers and yard signs need different sizes</h2>
          <p style={pStyle}>Divide the scan distance by 10. A flyer held 30 cm away needs a code about 3 cm wide. A yard sign read from 1.5 m (5 ft) on the sidewalk needs about 15 cm (6 in). From a car 3 m (10 ft) away, the code would need to be about 30 cm (12 in), which is more than many signs can spare. The <Link href="/blog/qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor" style={linkStyle}>size guide</Link> shows the arithmetic.</p>
          <p style={pStyle}>So design the sign code for people on foot, and print a short web address or phone number for everyone else. Nobody should scan while driving.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Make the code</h2>
          <ol style={{ margin: "0 0 16px", paddingLeft: 22, listStyle: "decimal" }}>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Paste the listing address in the <Link href="/" style={linkStyle}>generator</Link>.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Pick a dark color on a light background, and add your logo if you like.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Click <strong>Make Dynamic (Free)</strong> if you want to edit the link later.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Download the SVG for the print shop.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Write down the property, the short link and where each copy is posted.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Print one, then scan it from the real distance.</li>
          </ol>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Compare a flyer with a sign</h2>
          <p style={pStyle}>Make one dynamic code for the flyer and another for the sign, both pointing to the same page. The dashboard shows total and unique scans for each, plus the share from phones, the top countries and the last 24 hours. It shows interest, not who scanned or whether they booked a visit.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>When the home sells</h2>
          <p style={pStyle}>Open My QR Codes, click Edit and paste the address of a page with similar homes. Do this before you remove the listing page, so flyers still in circulation do not open an error.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Frequently Asked Questions</h2>
          {FAQS.map((f) => (
            <div key={f.q} style={cardStyle}>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#181c1e", margin: "0 0 8px" }}>{f.q}</h3>
              <p className="aeo-answer" style={{ fontSize: 13, color: "#4a5568", lineHeight: 1.65, margin: 0 }}>{f.a}</p>
            </div>
          ))}
          <p style={{ fontSize: 12, color: "#718096", margin: "8px 0 0" }}>Source: <a href="https://bitly.com/pages/pricing" target="_blank" rel="noopener noreferrer" style={{ color: "#0058c3" }}>Bitly&apos;s pricing page</a>.</p>
        </section>

        <div style={{ background: "linear-gradient(160deg,#08122a,#0c1e45)", borderRadius: 12, padding: "40px 28px", textAlign: "center", color: "#fff", marginBottom: 40 }}>
          <h2 style={{ fontSize: "clamp(18px,3vw,26px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 10px" }}>Make a listing code</h2>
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
