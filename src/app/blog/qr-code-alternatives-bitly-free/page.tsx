import AuthorBox from "@/components/blog/AuthorBox";
import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"

const TITLE = "Free Alternatives to Bitly for QR Codes"
const DESCRIPTION = "Bitly's free plan includes 2 QR codes a month and no destination changes. Which free tools do more, when Bitly is still the better choice, and how to switch."
const PAGE_URL = "https://trulyfreeqr.com/blog/qr-code-alternatives-bitly-free"

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, type: "article" },
}

const FAQS = [
  { q: "Does Bitly's free plan include QR codes?", a: "Yes, 2 a month, according to its pricing page on December 24, 2026. Changing where a code points starts on the Core plan." },
  { q: "Can I move my printed Bitly codes to another service?", a: "No. The printed pattern holds a Bitly link. You can only replace the code when you reprint." },
  { q: "Can I use my own domain with Truly Free QR?", a: "No. Dynamic codes use a trulyfreeqr.link address. If you need your own domain, use a paid tool or a static code to a page you redirect yourself." },
  { q: "What if Truly Free QR went offline?", a: "Dynamic codes would stop opening until it came back, because the short link passes through our server. Static codes would not be affected, unless they open a PDF you uploaded here." },
]

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Free Alternatives to Bitly for QR Codes",
  description: DESCRIPTION,
  datePublished: "2026-06-10",
  dateModified: "2026-12-24",
  mainEntityOfPage: PAGE_URL,
  author: { "@type": "Person", name: "George Smith", url: "https://www.linkedin.com/in/george-smith-832113217/" },
  publisher: { "@type": "Organization", name: "Truly Free QR", url: "https://trulyfreeqr.com" },
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
}

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: PAGE_URL,
  speakable: { "@type": "SpeakableSpecification", cssSelector: [".aeo-capsule", ".aeo-answer"] },
}

const pStyle = { fontSize: 15, color: "#4a5568", lineHeight: 1.75, margin: "0 0 16px" } as const
const h2Style = { fontSize: "clamp(19px,2.5vw,24px)", fontWeight: 700, letterSpacing: "-0.02em", margin: "0 0 16px", color: "#181c1e" } as const
const aStyle = { color: "#0058c3", fontWeight: 600 } as const
const listStyle = { fontSize: 15, color: "#4a5568", lineHeight: 1.7, margin: "0 0 16px", paddingLeft: 22 } as const
const cardStyle = { background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", padding: "18px 22px", marginBottom: 10 } as const
const thStyle = { textAlign: "left", fontSize: 12, fontWeight: 700, color: "#181c1e", padding: "10px 12px", borderBottom: "2px solid rgba(74,85,104,0.15)", verticalAlign: "bottom" } as const
const tdStyle = { fontSize: 13, color: "#4a5568", lineHeight: 1.5, padding: "10px 12px", borderBottom: "1px solid rgba(74,85,104,0.09)", verticalAlign: "top" } as const

export default function ArticleQrCodeAlternativesBitlyFree() {
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f7fafc", minHeight: "100vh", color: "#181c1e" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />

      <div style={{ background: "linear-gradient(160deg,#08122a 0%,#0c1e45 55%,#08122a 100%)", color: "#fff", padding: "56px 20px 44px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", background: "rgba(22,163,74,0.15)", border: "1px solid rgba(22,163,74,0.3)", borderRadius: 2, padding: "4px 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#4ade80", marginBottom: 20 }}>COMPARISON</div>
          <h1 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.12, margin: "0 0 18px" }}>Free Alternatives to Bitly for QR Codes</h1>
          <p className="aeo-capsule" style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", lineHeight: 1.65, margin: "0 0 24px" }}>Bitly&apos;s free plan includes 2 QR codes a month, and you cannot change where they point without a paid plan. For editable codes at no cost, Truly Free QR (our tool) needs no account, and TQRCG includes two. For links that never change, QRCode Monkey and Adobe Express make free static codes. Our codes can only be edited from the browser where you made them.</p>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Updated December 24, 2026 · George Smith</div>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32, paddingBottom: 24, borderBottom: "1px solid rgba(74,85,104,0.1)" }}>
          <Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} />
          <div><span style={{ fontSize: 14, fontWeight: 600, color: "#181c1e" }}>George Smith</span><span style={{ fontSize: 13, color: "#718096" }}> — Founder, Klickify Agency</span></div>
        </div>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>What Bitly includes</h2>
          <p style={pStyle}>From <a href="https://bitly.com/pages/pricing" target="_blank" rel="noopener noreferrer" style={aStyle}>Bitly&apos;s pricing page</a>, checked December 24, 2026. Prices are for annual billing.</p>
          <div style={{ overflowX: "auto", background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", marginBottom: 16 }}>
            <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 500 }}>
              <thead>
                <tr>
                  <th scope="col" style={thStyle}>Plan</th>
                  <th scope="col" style={thStyle}>Price</th>
                  <th scope="col" style={thStyle}>QR codes per month</th>
                  <th scope="col" style={thStyle}>Destination changes per month</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Free</th>
                  <td style={tdStyle}>$0</td>
                  <td style={tdStyle}>2</td>
                  <td style={tdStyle}>None</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Core</th>
                  <td style={tdStyle}>$10 a month ($120 a year)</td>
                  <td style={tdStyle}>5</td>
                  <td style={tdStyle}>5</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Growth</th>
                  <td style={tdStyle}>$29 a month ($348 a year)</td>
                  <td style={tdStyle}>10</td>
                  <td style={tdStyle}>20</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Premium</th>
                  <td style={tdStyle}>$199 a month ($2,388 a year)</td>
                  <td style={tdStyle}>200</td>
                  <td style={tdStyle}>110</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>The free alternatives</h2>
          <div style={{ overflowX: "auto", background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", marginBottom: 16 }}>
            <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 560 }}>
              <thead>
                <tr>
                  <th scope="col" style={thStyle}>Tool</th>
                  <th scope="col" style={thStyle}>Good for</th>
                  <th scope="col" style={thStyle}>Main limit</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Truly Free QR (ours)</th>
                  <td style={tdStyle}>Editable URL and PDF codes with scan counts and no account</td>
                  <td style={tdStyle}>Edits only from the same browser; no custom domain</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}><a href="https://www.the-qrcode-generator.com/pricing" target="_blank" rel="noopener noreferrer" style={aStyle}>TQRCG</a></th>
                  <td style={tdStyle}>Two editable codes tied to an account, so you can use any device</td>
                  <td style={tdStyle}>Two dynamic codes, shown with ads; 14 days of scan analytics</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}><a href="https://www.qrcode-monkey.com/" target="_blank" rel="noopener noreferrer" style={aStyle}>QRCode Monkey</a></th>
                  <td style={tdStyle}>Static codes for print, with SVG, PDF and EPS files (PDF and EPS without logo or design)</td>
                  <td style={tdStyle}>No editing, no scan statistics</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}><a href="https://www.adobe.com/express/feature/image/qr-code-generator" target="_blank" rel="noopener noreferrer" style={aStyle}>Adobe Express</a></th>
                  <td style={tdStyle}>Static codes inside a design you make there</td>
                  <td style={tdStyle}>No editing</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={pStyle}>We make the first one, so weigh our view accordingly. The other three were checked on their own sites on December 23, 2026. There is a wider <Link href="/blog/best-free-qr-code-generator" style={aStyle}>comparison of free generators</Link> if you are not coming from Bitly.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>When Bitly is the better choice</h2>
          <ul style={{ ...listStyle, listStyleType: "disc" }}>
            <li style={{ marginBottom: 8 }}>You need short links and QR codes managed together.</li>
            <li style={{ marginBottom: 8 }}>You want links on your own domain (paid plans). We do not offer custom domains.</li>
            <li style={{ marginBottom: 8 }}>Several people must manage the same codes (Bitly lists this under Enterprise). Our codes live in one browser, with no team access.</li>
            <li style={{ marginBottom: 8 }}>You need detailed marketing reports. Ours show total and unique scans, share of mobile devices, countries and the last 24 hours.</li>
          </ul>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>How to switch, and what cannot be moved</h2>
          <p style={pStyle}>A code that is already printed cannot be moved to another service. Its pattern holds a Bitly link, and only Bitly controls that link. So keep the old codes in place, and before you cancel a paid plan, ask Bitly what happens to the codes you have printed.</p>
          <p style={pStyle}>For new prints:</p>
          <ol style={{ ...listStyle, listStyleType: "decimal" }}>
            <li style={{ marginBottom: 8 }}>List your Bitly codes with the final address each one opens. Use the final address, not the bit.ly link: our link check refuses URL shorteners.</li>
            <li style={{ marginBottom: 8 }}>Paste each address in the <Link href="/" style={aStyle}>generator</Link>, then click Make Dynamic (Free).</li>
            <li style={{ marginBottom: 8 }}>Download the file after that step and scan it to check that it opens the right page.</li>
            <li style={{ marginBottom: 8 }}>Use the new file the next time you print. Remove the old codes as you replace the material.</li>
          </ol>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>The option that depends on nobody</h2>
          <p style={pStyle}>If your business owns a domain, print a static code to an address on it, such as yoursite.com/offer, and redirect that page yourself. You can change the destination whenever you like, and no QR service, including ours, stands between the code and your customer.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Frequently Asked Questions</h2>
          {FAQS.map((f) => (
            <div key={f.q} style={cardStyle}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#181c1e", marginBottom: 8 }}>{f.q}</div>
              <div className="aeo-answer" style={{ fontSize: 14, color: "#4a5568", lineHeight: 1.65 }}>{f.a}</div>
            </div>
          ))}
        </section>

        <div style={{ background: "linear-gradient(160deg,#08122a,#0c1e45)", borderRadius: 12, padding: "40px 28px", textAlign: "center", color: "#fff", marginBottom: 40 }}>
          <h2 style={{ fontSize: "clamp(18px,3vw,26px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 10px" }}>Make a QR code</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", margin: "0 0 24px" }}>Free, no account. Dynamic URL and PDF codes do not expire.</p>
          <Link href="/" style={{ display: "inline-block", padding: "13px 32px", background: "linear-gradient(135deg,#0058c3,#0070f3)", color: "#fff", borderRadius: 4, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>Create a Free QR Code</Link>
        </div>

        <div style={{ borderTop: "1px solid rgba(74,85,104,0.09)", paddingTop: 32 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#718096", marginBottom: 16 }}>RELATED ARTICLES</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Link href="/blog/best-free-qr-code-generator" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Best Free QR Code Generators Compared</Link>
            <Link href="/blog/dynamic-vs-static-qr-codes" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Dynamic vs Static QR Codes: How Each One Works</Link>
            <Link href="/blog/qr-code-stopped-working" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Why Your QR Code Stopped Working</Link>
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
