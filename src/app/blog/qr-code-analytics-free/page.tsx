import AuthorBox from "@/components/blog/AuthorBox";
import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"

const TITLE = "Free QR Code Analytics: What You Can and Cannot Measure"
const DESCRIPTION = "See total and unique scans, mobile share, countries and the last 24 hours for free on dynamic QR codes. What the numbers mean and how to compare two flyers."
const PAGE_URL = "https://trulyfreeqr.com/blog/qr-code-analytics-free"

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, type: "article" },
}

const FAQS = [
  { q: "Is there a paid tier with more analytics?", a: "No. There is no paid plan. Every dynamic code shows the same numbers." },
  { q: "Can I add analytics to a static code I already printed?", a: "No. A static code opens your address directly, without passing through a server that could count it. If it opens a page on your website, check that page's visits instead." },
  { q: "Can I see who scanned my code?", a: "No. You see totals, mobile share and countries, never names or contact details." },
  { q: "Can I reset the count?", a: "No. For a new campaign, make a new code so the numbers do not mix." },
  { q: "Can I see the numbers on another device?", a: "No. There are no accounts, so the list of codes lives in the browser where you made them." },
]

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Free QR Code Analytics: What You Can and Cannot Measure",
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

export default function ArticleQrCodeAnalyticsFree() {
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f7fafc", minHeight: "100vh", color: "#181c1e" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />

      <div style={{ background: "linear-gradient(160deg,#08122a 0%,#0c1e45 55%,#08122a 100%)", color: "#fff", padding: "56px 20px 44px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", background: "rgba(22,163,74,0.15)", border: "1px solid rgba(22,163,74,0.3)", borderRadius: 2, padding: "4px 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#4ade80", marginBottom: 20 }}>SCAN ANALYTICS</div>
          <h1 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.12, margin: "0 0 18px" }}>Free QR Code Analytics: What You Can and Cannot Measure</h1>
          <p className="aeo-capsule" style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", lineHeight: 1.65, margin: "0 0 24px" }}>You can count scans for free on any dynamic QR code made here, with no account. You see total and unique scans, the share from mobile devices, the top countries and the last 24 hours. Static codes cannot be counted. You see the numbers in My QR Codes, in the browser where you made the code. They are not private: anyone who has the code&apos;s short ID can look up its totals.</p>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Updated December 24, 2026 · George Smith</div>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32, paddingBottom: 24, borderBottom: "1px solid rgba(74,85,104,0.1)" }}>
          <Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} />
          <div><span style={{ fontSize: 14, fontWeight: 600, color: "#181c1e" }}>George Smith</span><span style={{ fontSize: 13, color: "#718096" }}> — Founder, Klickify Agency</span></div>
        </div>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>What each number tells you</h2>
          <div style={{ overflowX: "auto", background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", marginBottom: 16 }}>
            <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 500 }}>
              <thead>
                <tr>
                  <th scope="col" style={thStyle}>Number</th>
                  <th scope="col" style={thStyle}>What it means</th>
                  <th scope="col" style={thStyle}>What it does not mean</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Total scans</th>
                  <td style={tdStyle}>Every time the code&apos;s link was opened</td>
                  <td style={tdStyle}>Sales, or people</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Unique scans</th>
                  <td style={tdStyle}>Different IP addresses, an estimate of different visitors</td>
                  <td style={tdStyle}>Names, or an exact number of people. Phones on the same WiFi can count as one</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Mobile share</th>
                  <td style={tdStyle}>Percentage opened on phones</td>
                  <td style={tdStyle}>Which phone model</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Countries</th>
                  <td style={tdStyle}>The five countries with the most scans</td>
                  <td style={tdStyle}>City or street</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Last 24 hours</th>
                  <td style={tdStyle}>Scans per hour for the past day</td>
                  <td style={tdStyle}>Older daily history</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={pStyle}>The country comes from Cloudflare, which carries our traffic. To count unique scans we save a hash of the IP address, not the address itself, as our <Link href="/privacy-policy" style={aStyle}>privacy policy</Link> explains. You never see who scanned.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Set it up</h2>
          <ol style={{ ...listStyle, listStyleType: "decimal" }}>
            <li style={{ marginBottom: 8 }}>Enter a URL or a PDF in the <Link href="/" style={aStyle}>generator</Link> and click Make Dynamic (Free).</li>
            <li style={{ marginBottom: 8 }}>Download the image after that step. An image downloaded before holds your address directly, and its scans cannot be counted.</li>
            <li style={{ marginBottom: 8 }}>Open <Link href="/dashboard" style={aStyle}>My QR Codes</Link> in the same browser and click the code to see its numbers.</li>
          </ol>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Compare two flyers properly</h2>
          <p style={pStyle}>The dashboard cannot tell you where a scan happened beyond the country, and it does not split results. The way around that is simple: make a separate code for each flyer, table, window or event, even when they all open the same page.</p>
          <p style={pStyle}>Then compare rates, not totals. A worked example with made-up numbers: 30 scans from 300 flyers is 10%, and 40 scans from 800 flyers is 5%. The second flyer has more scans, but the first one worked better.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Keep a history yourself</h2>
          <p style={pStyle}>Only the last 24 hours are shown hour by hour, and there is no export. If you want to follow a campaign, write down the total on the day you hand out the material and once a week after that. The difference between two notes is the week&apos;s scans.</p>
          <p style={pStyle}>Subtract your own tests too. Every scan you make while checking the print counts.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>When you need something else</h2>
          <p style={pStyle}>A scan tells you that someone opened the link. It does not tell you what they did next. For that, use the analytics of your own website, and add campaign tags (UTM parameters) to the address before you make the code. If you need exports, city-level data or reports for a team, a paid tool will suit you better.</p>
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
          <h2 style={{ fontSize: "clamp(18px,3vw,26px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 10px" }}>Make a code you can count</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", margin: "0 0 24px" }}>Dynamic URL and PDF codes, free, with no account.</p>
          <Link href="/" style={{ display: "inline-block", padding: "13px 32px", background: "linear-gradient(135deg,#0058c3,#0070f3)", color: "#fff", borderRadius: 4, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>Create a Free QR Code</Link>
        </div>

        <div style={{ borderTop: "1px solid rgba(74,85,104,0.09)", paddingTop: 32 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#718096", marginBottom: 16 }}>RELATED ARTICLES</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Link href="/blog/free-dynamic-qr-code-generator-no-expiration" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>How to Make a Free Dynamic QR Code, Step by Step</Link>
            <Link href="/blog/dynamic-vs-static-qr-codes" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Dynamic vs Static QR Codes: How Each One Works</Link>
            <Link href="/blog/how-to-update-qr-code-without-reprinting" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>How to Update a QR Code Without Reprinting</Link>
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
