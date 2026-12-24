import AuthorBox from "@/components/blog/AuthorBox";
import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "QR Code Statistics for 2026: Only Numbers With a Source",
  description: "QR code figures we could trace to a named survey, report or regulator: use in the U.S., restaurant menus, India, retail barcodes and phishing.",
  alternates: { canonical: "https://trulyfreeqr.com/blog/qr-code-statistics" },
}

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "QR Code Statistics for 2026: Only Numbers With a Source",
  datePublished: "2026-05-04",
  dateModified: "2026-12-24",
  author: { "@type": "Person", name: "George Smith", url: "https://www.linkedin.com/in/george-smith-832113217/" },
  publisher: { "@type": "Organization", name: "Truly Free QR", url: "https://trulyfreeqr.com" },
  mainEntityOfPage: "https://trulyfreeqr.com/blog/qr-code-statistics",
}

// One source for both the visible FAQ and its structured data.
const FAQS = [
  { q: "What percentage of Americans have used a QR code?", a: "76%, according to an online survey of 1,006 U.S. adults by the International Food Information Council in September 2026. The margin of error is about 3.1 percentage points." },
  { q: "How many diners would use a QR code menu?", a: "59% of table-service customers and 57% of limited-service customers said they would open a menu with a QR code, according to the National Restaurant Association's 2024 technology report." },
  { q: "How many QR codes are used for payments in India?", a: "About 785 million Bharat QR and UPI QR codes were deployed in May 2026, according to Grant Thornton Bharat. That counts codes, not payments." },
  { q: "How common is QR code phishing?", a: "Mimecast found 655,673 malicious QR codes in email attachments in Q4 2025, down from 716,306 in Q3, according to the Anti-Phishing Working Group. Microsoft, which counts differently, reported 18.7 million QR code phishing attacks by email in March 2026." },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
}

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: "https://trulyfreeqr.com/blog/qr-code-statistics",
  speakable: { "@type": "SpeakableSpecification", cssSelector: [".aeo-capsule", ".aeo-answer"] },
}

const pStyle = { fontSize: 15, color: "#4a5568", lineHeight: 1.75, margin: "0 0 16px", overflowWrap: "anywhere" } as const
const h2Style = { fontSize: "clamp(19px,2.5vw,24px)", fontWeight: 700, letterSpacing: "-0.02em", margin: "0 0 16px", color: "#181c1e" } as const
const cardStyle = { background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", padding: "18px 22px", marginBottom: 10 } as const
const linkStyle = { color: "#0058c3", fontWeight: 600 } as const
const thStyle = { textAlign: "left", fontSize: 12, fontWeight: 700, color: "#181c1e", padding: "10px", borderBottom: "2px solid rgba(74,85,104,0.15)", verticalAlign: "bottom" } as const
const tdStyle = { fontSize: 13, color: "#4a5568", lineHeight: 1.55, padding: "10px", borderBottom: "1px solid rgba(74,85,104,0.09)", verticalAlign: "top" } as const

export default function ArticleQRCodeStatistics() {
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f7fafc", minHeight: "100vh", color: "#181c1e" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />

      <div style={{ background: "linear-gradient(160deg,#08122a 0%,#0c1e45 55%,#08122a 100%)", color: "#fff", padding: "56px 20px 44px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", background: "rgba(0,88,195,0.18)", border: "1px solid rgba(0,88,195,0.35)", borderRadius: 2, padding: "4px 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#93c5fd", marginBottom: 20 }}>STATISTICS</div>
          <h1 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.12, margin: "0 0 18px" }}>QR Code Statistics for 2026: Only Numbers With a Source</h1>
          <p className="aeo-capsule" style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", lineHeight: 1.65, margin: "0 0 24px" }}>In a September 2026 survey of 1,006 U.S. adults, 76% said they had used a QR code, according to the International Food Information Council. Many QR code statistics online do not say who counted what. This page lists only figures we could trace to a named survey, report or regulator, and says what each one does not prove.</p>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Updated December 24, 2026 · By George Smith</div>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px", paddingBottom: "24px", borderBottom: "1px solid rgba(74,85,104,0.1)" }}><Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} /><div><span style={{ fontSize: "14px", fontWeight: 600, color: "#181c1e", letterSpacing: "-0.01em" }}>George Smith</span><span style={{ fontSize: "13px", color: "#718096", letterSpacing: "-0.01em" }}> — Founder, Klickify Agency</span></div></div>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>The figures at a glance</h2>
          <div style={{ overflowX: "auto", marginBottom: 16 }}>
            <table style={{ borderCollapse: "collapse", minWidth: 520, width: "100%", background: "#fff" }}>
              <thead>
                <tr><th style={thStyle}>What was measured</th><th style={thStyle}>Figure</th><th style={thStyle}>Who measured it</th></tr>
              </thead>
              <tbody>
                <tr><td style={tdStyle}>Americans who have used a QR code</td><td style={tdStyle}>76%</td><td style={tdStyle}><a href="https://ific.org/wp-content/uploads/IFIC-Spotlight-Survey-QR-Code-Labeling.pdf" target="_blank" rel="noopener noreferrer" style={linkStyle}>IFIC survey, September 2026</a></td></tr>
                <tr><td style={tdStyle}>Of those users, scanned one on food or drink packaging</td><td style={tdStyle}>71%</td><td style={tdStyle}><a href="https://ific.org/wp-content/uploads/IFIC-Spotlight-Survey-QR-Code-Labeling.pdf" target="_blank" rel="noopener noreferrer" style={linkStyle}>Same survey</a></td></tr>
                <tr><td style={tdStyle}>Table-service customers who would open a menu by QR code</td><td style={tdStyle}>59%</td><td style={tdStyle}><a href="https://go.restaurant.org/rs/078-ZLA-461/images/NatRestAssoc_TechLandscapeReport_2024.pdf" target="_blank" rel="noopener noreferrer" style={linkStyle}>National Restaurant Association, 2024</a></td></tr>
                <tr><td style={tdStyle}>Bharat QR and UPI QR codes deployed in India</td><td style={tdStyle}>about 785 million</td><td style={tdStyle}><a href="https://www.grantthornton.in/en/insights/thought-leadership/india-payments-trends-report-2026/" target="_blank" rel="noopener noreferrer" style={linkStyle}>Grant Thornton Bharat, May 2026</a></td></tr>
                <tr><td style={tdStyle}>Countries with pilots of 2D barcodes in retail</td><td style={tdStyle}>48</td><td style={tdStyle}><a href="https://www.gs1.org/sites/gs1/files/2024-06/global-industry-endorsement-statement-qr-codes-with-gs1-standards.pdf" target="_blank" rel="noopener noreferrer" style={linkStyle}>GS1, 2024</a></td></tr>
                <tr><td style={tdStyle}>Email phishing attacks using QR codes, March 2026</td><td style={tdStyle}>18.7 million</td><td style={tdStyle}><a href="https://www.microsoft.com/en-us/security/blog/2026/04/30/email-threat-landscape-q1-2026-trends-and-insights/" target="_blank" rel="noopener noreferrer" style={linkStyle}>Microsoft</a></td></tr>
                <tr><td style={tdStyle}>Malicious QR codes in email attachments, Q4 2025</td><td style={tdStyle}>655,673</td><td style={tdStyle}><a href="https://docs.apwg.org/reports/apwg_trends_report_q4_2025.pdf" target="_blank" rel="noopener noreferrer" style={linkStyle}>Mimecast, in the APWG report</a></td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>How many people use QR codes?</h2>
          <p style={pStyle}>The International Food Information Council (IFIC) surveyed 1,006 U.S. adults online from September 16 to 21, 2026. In <a href="https://ific.org/wp-content/uploads/IFIC-Spotlight-Survey-QR-Code-Labeling.pdf" target="_blank" rel="noopener noreferrer" style={linkStyle}>its report</a>, 76% said they had used a QR code. The margin of error is about 3.1 points. A grant from the Consumer Brands Association, a trade group for packaged-goods makers, supported the research.</p>
          <p style={pStyle}>Use varied by age: 85% of Gen Z and 64% of baby boomers had used one. &quot;Have used&quot; is not the same as &quot;use often&quot;.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Do diners want QR menus?</h2>
          <p style={pStyle}>Many accept the menu. Fewer want to do the rest on a phone. The <a href="https://go.restaurant.org/rs/078-ZLA-461/images/NatRestAssoc_TechLandscapeReport_2024.pdf" target="_blank" rel="noopener noreferrer" style={linkStyle}>National Restaurant Association&apos;s 2024 technology report</a> asked recent customers what they would do with a QR code:</p>
          <div style={{ overflowX: "auto", marginBottom: 16 }}>
            <table style={{ borderCollapse: "collapse", minWidth: 360, width: "100%", background: "#fff" }}>
              <thead>
                <tr><th style={thStyle}></th><th style={thStyle}>Table service</th><th style={thStyle}>Limited service</th></tr>
              </thead>
              <tbody>
                <tr><td style={tdStyle}>Open the menu</td><td style={tdStyle}>59%</td><td style={tdStyle}>57%</td></tr>
                <tr><td style={tdStyle}>Place an order</td><td style={tdStyle}>48%</td><td style={tdStyle}>52%</td></tr>
                <tr><td style={tdStyle}>Pay the check</td><td style={tdStyle}>46%</td><td style={tdStyle}>48%</td></tr>
              </tbody>
            </table>
          </div>
          <p style={pStyle}>Baby boomers were the least likely to say they would use QR codes at table-service restaurants. If you run a restaurant, keep some printed menus.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Payments: India shows the scale</h2>
          <p style={pStyle}><a href="https://www.grantthornton.in/en/insights/thought-leadership/india-payments-trends-report-2026/" target="_blank" rel="noopener noreferrer" style={linkStyle}>Bharat QR and UPI QR codes reached 7,854 lakh in May 2026</a>, up from 1,922 lakh in May 2022. One lakh is 100,000, so that is about 785 million codes, roughly four times as many in four years. It counts codes put in place, not payments made.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Stores: the checkout barcode is changing</h2>
          <p style={pStyle}>GS1, the group behind the standard product barcode, said in 2024 that <a href="https://www.gs1.org/sites/gs1/files/2024-06/global-industry-endorsement-statement-qr-codes-with-gs1-standards.pdf" target="_blank" rel="noopener noreferrer" style={linkStyle}>pilots were running in 48 countries representing 88% of world GDP</a>. Its goal, called Sunrise 2027, is for stores around the world to be able to read these codes at checkout by the end of 2027. The GDP figure describes the countries, not the share of stores taking part.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Phishing: large numbers, different counts</h2>
          <p style={pStyle}>Mimecast found 716,306 malicious QR codes in email attachments in Q3 2025 and 655,673 in Q4 2025, <a href="https://docs.apwg.org/reports/apwg_trends_report_q4_2025.pdf" target="_blank" rel="noopener noreferrer" style={linkStyle}>according to the Anti-Phishing Working Group</a>. That is a 9% drop.</p>
          <p style={pStyle}>Microsoft counted <a href="https://www.microsoft.com/en-us/security/blog/2026/04/30/email-threat-landscape-q1-2026-trends-and-insights/" target="_blank" rel="noopener noreferrer" style={linkStyle}>7.6 million QR code phishing attacks in January 2026 and 18.7 million in March</a>, a 146% rise. The two companies watch different mailboxes and count in different ways, so the figures do not form one trend. Both cover email, not stickers on parking meters or tables. Our <Link href="/blog/qr-code-phishing-protection" style={linkStyle}>phishing guide</Link> explains what to check.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>A common mistake: medicine packages</h2>
          <p style={pStyle}>The square code that U.S. law requires on prescription drug packages is a 2D data matrix, not a QR code. <a href="https://www.fda.gov/media/116304/download" target="_blank" rel="noopener noreferrer" style={linkStyle}>The FDA says a QR code cannot replace it</a>.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Numbers we left out</h2>
          <p style={pStyle}>An earlier version of this page gave a total &quot;QR code market size&quot;, a number of worldwide scans per day and adoption percentages by industry. We removed them because we could not verify how they were counted. If you see them elsewhere, ask who measured them and how.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Numbers about your own codes</h2>
          <p style={pStyle}>Your own scans tell you more than any average. A dynamic code counts scans and a static code does not. See what our <Link href="/blog/qr-code-analytics-free" style={linkStyle}>free analytics</Link> show.</p>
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
          <h2 style={{ fontSize: "clamp(18px,3vw,26px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 10px" }}>Make a QR code</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", margin: "0 0 24px" }}>Free, no account, no watermark. Designed to be funded by advertising, not subscriptions.</p>
          <Link href="/" style={{ display: "inline-block", padding: "13px 32px", background: "linear-gradient(135deg,#0058c3,#0070f3)", color: "#fff", borderRadius: 4, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>Create a Free QR Code</Link>
        </div>

        <div style={{ borderTop: "1px solid rgba(74,85,104,0.09)", paddingTop: 32 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#718096", marginBottom: 16 }}>RELATED ARTICLES</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Link href="/blog/dynamic-vs-static-qr-codes" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Dynamic vs Static QR Codes</Link>
            <Link href="/blog/qr-code-phishing-protection" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>QR Code Phishing: How It Works and What to Check</Link>
            <Link href="/blog/qr-code-restaurant-menu-free" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>QR Code for a Restaurant Menu</Link>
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
