import AuthorBox from "@/components/blog/AuthorBox";
import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "QR Code Phishing (Quishing): How It Works and What to Check",
  description: "What quishing is, what the APWG figures do and do not show, how to check a code before you open it, and what a link check cannot catch.",
  alternates: { canonical: "https://trulyfreeqr.com/blog/qr-code-phishing-protection" },
}

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "QR Code Phishing (Quishing): How It Works and What to Check",
  datePublished: "2026-04-01",
  dateModified: "2026-12-24",
  author: { "@type": "Person", name: "George Smith", url: "https://www.linkedin.com/in/george-smith-832113217/" },
  publisher: { "@type": "Organization", name: "Truly Free QR", url: "https://trulyfreeqr.com" },
  mainEntityOfPage: "https://trulyfreeqr.com/blog/qr-code-phishing-protection",
}

// One source for both the visible FAQ and its structured data.
const FAQS = [
  { q: "What is quishing?", a: "Quishing is phishing that uses a QR code. The code opens a fake website that tries to get a password, card details or a payment." },
  { q: "Can I see where a QR code goes before I open it?", a: "Usually, yes. Most phone cameras show the link and wait for you to tap it. Read the whole address first. If your app opens links at once, use the phone's camera instead." },
  { q: "How many malicious QR codes are there?", a: "Nobody has a complete count. Mimecast found 716,306 malicious QR codes in email attachments in Q3 2025 and 655,673 in Q4 2025, according to the Anti-Phishing Working Group. That covers email only." },
  { q: "Does Safe-Scan protect the people who scan my code?", a: "Only in part. It checks the link when you create or edit a dynamic code. It does not check again at each scan, and it cannot see a sticker placed over your print." },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
}

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: "https://trulyfreeqr.com/blog/qr-code-phishing-protection",
  speakable: { "@type": "SpeakableSpecification", cssSelector: [".aeo-capsule", ".aeo-answer"] },
}

const pStyle = { fontSize: 15, color: "#4a5568", lineHeight: 1.75, margin: "0 0 16px", overflowWrap: "anywhere" } as const
const h2Style = { fontSize: "clamp(19px,2.5vw,24px)", fontWeight: 700, letterSpacing: "-0.02em", margin: "0 0 16px", color: "#181c1e" } as const
const cardStyle = { background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", padding: "18px 22px", marginBottom: 10 } as const
const linkStyle = { color: "#0058c3", fontWeight: 600 } as const

export default function ArticlePhishing() {
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f7fafc", minHeight: "100vh", color: "#181c1e" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />

      <div style={{ background: "linear-gradient(160deg,#08122a 0%,#0c1e45 55%,#08122a 100%)", color: "#fff", padding: "56px 20px 44px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", background: "rgba(0,88,195,0.18)", border: "1px solid rgba(0,88,195,0.35)", borderRadius: 2, padding: "4px 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#93c5fd", marginBottom: 20 }}>SECURITY</div>
          <h1 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.12, margin: "0 0 18px" }}>QR Code Phishing (Quishing): How It Works and What to Check</h1>
          <p className="aeo-capsule" style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", lineHeight: 1.65, margin: "0 0 24px" }}>QR code phishing, or quishing, uses a QR code to send you to a fake website that asks for a password or a payment. The code may arrive in an email or be a sticker placed over a real one. Before you open the link, read the address your phone shows. If it does not match the business, do not open it.</p>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Updated December 24, 2026 · By George Smith</div>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px", paddingBottom: "24px", borderBottom: "1px solid rgba(74,85,104,0.1)" }}><Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} /><div><span style={{ fontSize: "14px", fontWeight: 600, color: "#181c1e", letterSpacing: "-0.01em" }}>George Smith</span><span style={{ fontSize: "13px", color: "#718096", letterSpacing: "-0.01em" }}> — Founder, Klickify Agency</span></div></div>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>What the numbers show</h2>
          <p style={pStyle}>Mimecast found 716,306 malicious QR codes in email attachments in Q3 2025 and 655,673 in Q4 2025, <a href="https://docs.apwg.org/reports/apwg_trends_report_q4_2025.pdf" target="_blank" rel="noopener noreferrer" style={linkStyle}>according to the Anti-Phishing Working Group</a>. That is a 9% drop in one quarter.</p>
          <p style={pStyle}>Other companies count different things. <a href="https://www.microsoft.com/en-us/security/blog/2026/04/30/email-threat-landscape-q1-2026-trends-and-insights/" target="_blank" rel="noopener noreferrer" style={linkStyle}>Microsoft</a> reported 7.6 million QR code phishing attacks by email in January 2026 and 18.7 million in March. <a href="https://me-en.kaspersky.com/about/press-releases/kaspersky-detected-a-fivefold-surge-in-qr-code-phishing-attacks-in-the-second-half-of-2025" target="_blank" rel="noopener noreferrer" style={linkStyle}>Kaspersky</a> counted 46,969 phishing emails with malicious QR codes in August 2025 and 249,723 in November. You cannot add or compare these figures, because each company sees only its own customers.</p>
          <p style={pStyle}>All of them measure email. We have not found a reliable count of fake stickers on tables, parking meters or posters.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>How it reaches people</h2>
          <div style={cardStyle}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#181c1e", margin: "0 0 8px" }}>In an email or attachment</h3>
            <p style={{ fontSize: 13, color: "#4a5568", lineHeight: 1.65, margin: 0 }}>The message says you must scan a code to sign in, see a document or keep an account. The link is inside an image, so a filter that only reads text can miss it. Scanning also moves you from a work computer to your phone.</p>
          </div>
          <div style={cardStyle}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#181c1e", margin: "0 0 8px" }}>A sticker over a real code</h3>
            <p style={{ fontSize: 13, color: "#4a5568", lineHeight: 1.65, margin: 0 }}>Someone prints a code and covers the original on a menu, a sign or a payment machine. The FBI has warned that criminals tamper with both digital and physical QR codes.</p>
          </div>
          <div style={cardStyle}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#181c1e", margin: "0 0 8px" }}>A real code with a changed link</h3>
            <p style={{ fontSize: 13, color: "#4a5568", lineHeight: 1.65, margin: 0 }}>If someone gets into the account or browser that manages a dynamic code, they can point it elsewhere. The printed code looks the same.</p>
          </div>
          <p style={pStyle}>The <a href="https://www.ic3.gov/PSA/2022/PSA220118" target="_blank" rel="noopener noreferrer" style={linkStyle}>FBI warning</a> also advises people to type a known address instead of paying through a site they reached from a QR code.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Before you open a scanned link</h2>
          <ol style={{ margin: "0 0 16px", paddingLeft: 22, listStyle: "decimal" }}>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Read the whole address. Look for misspellings and extra words.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Look at the print. A sticker over another code is a bad sign.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Be careful with a code you did not ask for, above all one that says it is urgent.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>To pay or sign in, open the company&apos;s app or type its address yourself.</li>
          </ol>
          <p style={pStyle}>If you already typed a password, change it from the real site and turn on two-step sign-in. If you gave card details, call your bank.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>If you put QR codes in public</h2>
          <ul style={{ margin: "0 0 16px", paddingLeft: 22, listStyle: "disc" }}>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Print your web address next to the code, so people know what they should see.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Scan your own codes when you clean or open, and feel for stickers.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Watch for a sudden drop in scans at one place. A sticker that sends people elsewhere takes scans away from your code.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Protect whatever manages your links. On Truly Free QR that is the browser where you made the codes, so do not use a shared computer.</li>
          </ul>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>What Safe-Scan checks, and what it cannot</h2>
          <p style={pStyle}>Safe-Scan is the check built into dynamic codes on this site. When you create or edit one, it accepts only https links, refuses known link shorteners and high-risk address patterns, and looks up the address on Google Safe Browsing. If Google does not answer, the code is still created, so a pass is not a guarantee. If an edit fails, the old link stays. Each dynamic code has a page that shows its destination and the results.</p>
          <p style={pStyle}>It does not run when someone scans the printed code. It cannot detect a page that is hacked later, and it cannot see a sticker placed over your code. Static codes are not checked.</p>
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
          <h2 style={{ fontSize: "clamp(18px,3vw,26px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 10px" }}>Make a code with a link check</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", margin: "0 0 24px" }}>Safe-Scan checks dynamic links when you create or edit them. Free, no account.</p>
          <Link href="/" style={{ display: "inline-block", padding: "13px 32px", background: "linear-gradient(135deg,#0058c3,#0070f3)", color: "#fff", borderRadius: 4, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>Create a Free QR Code</Link>
        </div>

        <div style={{ borderTop: "1px solid rgba(74,85,104,0.09)", paddingTop: 32 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#718096", marginBottom: 16 }}>RELATED ARTICLES</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Link href="/blog/qr-code-stopped-working" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Why Your QR Code Stopped Working, and How to Fix It</Link>
            <Link href="/blog/dynamic-vs-static-qr-codes" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Dynamic vs Static QR Codes</Link>
            <Link href="/blog/qr-code-statistics" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>QR Code Statistics With Sources</Link>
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
