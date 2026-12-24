import AuthorBox from "@/components/blog/AuthorBox";
import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"

const TITLE = "Free QR Codes for Churches and Nonprofits"
const DESCRIPTION = "Free QR codes for giving pages, bulletins, sign-ups and livestreams. When one printed code can serve every week, who can edit it, and how to protect donors."
const PAGE_URL = "https://trulyfreeqr.com/blog/qr-code-for-churches-nonprofits"

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, type: "article" },
}

const FAQS = [
  { q: "Are the QR codes free for churches?", a: "Yes, as they are for everyone. There is no paid plan and no account." },
  { q: "Can two people edit the same code?", a: "Only if they use the same browser on the same device. There are no shared accounts." },
  { q: "Can the same printed code open a different sermon each week?", a: "Yes, if it is dynamic. Change its destination in My QR Codes, or point the code to a page on your site and update that page." },
  { q: "Can we see how many people scanned the code?", a: "Yes, for dynamic codes: total and unique scans, mobile share, countries and the last 24 hours. You cannot see who scanned." },
]

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Free QR Codes for Churches and Nonprofits",
  description: DESCRIPTION,
  datePublished: "2026-06-26",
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

export default function ArticleQrCodeForChurchesNonprofits() {
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f7fafc", minHeight: "100vh", color: "#181c1e" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />

      <div style={{ background: "linear-gradient(160deg,#08122a 0%,#0c1e45 55%,#08122a 100%)", color: "#fff", padding: "56px 20px 44px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", background: "rgba(22,163,74,0.15)", border: "1px solid rgba(22,163,74,0.3)", borderRadius: 2, padding: "4px 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#4ade80", marginBottom: 20 }}>NONPROFITS &amp; CHURCHES</div>
          <h1 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.12, margin: "0 0 18px" }}>Free QR Codes for Churches and Nonprofits</h1>
          <p className="aeo-capsule" style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", lineHeight: 1.65, margin: "0 0 24px" }}>Yes, churches and nonprofits can make QR codes here for free, with no account. For a link that changes, such as this week&apos;s sermon, use a dynamic code: you print it once and change where it goes. The codes do not expire. Only the browser where a code was made can edit it, so decide first which computer that will be.</p>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Updated December 24, 2026 · George Smith</div>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32, paddingBottom: 24, borderBottom: "1px solid rgba(74,85,104,0.1)" }}>
          <Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} />
          <div><span style={{ fontSize: 14, fontWeight: 600, color: "#181c1e" }}>George Smith</span><span style={{ fontSize: 13, color: "#718096" }}> — Founder, Klickify Agency</span></div>
        </div>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Decide who holds the browser</h2>
          <p style={pStyle}>This matters more for a church than for most users, because volunteers change. There are no logins here to share or hand over. The list of codes, and the key to edit them, sit in one browser on one device.</p>
          <ul style={{ ...listStyle, listStyleType: "disc" }}>
            <li style={{ marginBottom: 8 }}>Use the office computer, not a volunteer&apos;s phone.</li>
            <li style={{ marginBottom: 8 }}>Do not clear that browser&apos;s site data.</li>
            <li style={{ marginBottom: 8 }}>Keep a list of each short link, what it opens and where it is printed.</li>
          </ul>
          <p style={pStyle}>If that is too fragile for you, use the option that needs no QR service: print a static code to a page on your own website, such as yourchurch.org/today, and update that page each week.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Which code for which job</h2>
          <div style={{ overflowX: "auto", background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", marginBottom: 16 }}>
            <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 560 }}>
              <thead>
                <tr>
                  <th scope="col" style={thStyle}>Use</th>
                  <th scope="col" style={thStyle}>Type</th>
                  <th scope="col" style={thStyle}>Why</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Giving page</th>
                  <td style={tdStyle}>Static if the address is on your own site; dynamic if you may change payment provider</td>
                  <td style={tdStyle}>A wrong link here costs donations</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>This week&apos;s sermon or livestream</th>
                  <td style={tdStyle}>Dynamic, or a static code to a page you update</td>
                  <td style={tdStyle}>The link changes every week</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Event or volunteer sign-up</th>
                  <td style={tdStyle}>Dynamic</td>
                  <td style={tdStyle}>One poster can move to the next form</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Prayer requests</th>
                  <td style={tdStyle}>Dynamic or static to a form</td>
                  <td style={tdStyle}>Say who reads the requests</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Guest WiFi</th>
                  <td style={tdStyle}><Link href="/wifi-qr-code-generator" style={aStyle}>WiFi code</Link>, always static</td>
                  <td style={tdStyle}>Print a new one if the password changes</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Bulletin, map or newsletter as a PDF</th>
                  <td style={tdStyle}>PDF, made dynamic</td>
                  <td style={tdStyle}>Upload the new PDF in the generator, copy its address and paste it in Edit</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={pStyle}>For YouTube, paste the full youtube.com address. Shortened links, including youtu.be, are refused by our link check.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Set up a code for the bulletin</h2>
          <ol style={{ ...listStyle, listStyleType: "decimal" }}>
            <li style={{ marginBottom: 8 }}>Paste the link in the <Link href="/" style={aStyle}>generator</Link> and choose your design. A dark code on white paper is the safest.</li>
            <li style={{ marginBottom: 8 }}>Click Make Dynamic (Free), then download the SVG for print.</li>
            <li style={{ marginBottom: 8 }}>Print it at least 2 cm wide in a bulletin. On a screen or poster, divide the distance to the back row by 10: from 15 meters, the code should be about 1.5 meters wide, so for a large room it is better to print it on the seats.</li>
            <li style={{ marginBottom: 8 }}>Each week, open <Link href="/dashboard" style={aStyle}>My QR Codes</Link> in the same browser, click Edit and paste the new link.</li>
            <li style={{ marginBottom: 8 }}>Scan it yourself before the service.</li>
          </ol>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Protect the people who give</h2>
          <p style={pStyle}>A printed code can be covered with a sticker that leads to a false payment page. Scammers also send codes by email: Mimecast found 716,306 malicious QR codes in email attachments in Q3 2025 and 655,673 in Q4 2025, according to the <a href="https://docs.apwg.org/reports/apwg_trends_report_q4_2025.pdf" target="_blank" rel="noopener noreferrer" style={aStyle}>Anti-Phishing Working Group</a>.</p>
          <ul style={{ ...listStyle, listStyleType: "disc" }}>
            <li style={{ marginBottom: 8 }}>Print the giving address in words beside the code, so people can compare it with what their phone shows.</li>
            <li style={{ marginBottom: 8 }}>Look at codes in public areas regularly.</li>
            <li style={{ marginBottom: 8 }}>Never ask for donations with a code sent by email that people did not expect.</li>
          </ul>
          <p style={pStyle}>When you create or edit a dynamic code, we accept only https links, refuse URL shorteners and check the address on Google Safe Browsing. We do not repeat that check at each scan, and it cannot detect a sticker.</p>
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
          <h2 style={{ fontSize: "clamp(18px,3vw,26px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 10px" }}>Make a code for your bulletin</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", margin: "0 0 24px" }}>Free, with no account.</p>
          <Link href="/" style={{ display: "inline-block", padding: "13px 32px", background: "linear-gradient(135deg,#0058c3,#0070f3)", color: "#fff", borderRadius: 4, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>Create a Free QR Code</Link>
        </div>

        <div style={{ borderTop: "1px solid rgba(74,85,104,0.09)", paddingTop: 32 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#718096", marginBottom: 16 }}>RELATED ARTICLES</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Link href="/blog/qr-code-generator-events-free" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>QR Codes for Events</Link>
            <Link href="/blog/how-to-update-qr-code-without-reprinting" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>How to Update a QR Code Without Reprinting</Link>
            <Link href="/blog/qr-code-phishing-protection" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>QR Code Phishing: How It Works</Link>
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
