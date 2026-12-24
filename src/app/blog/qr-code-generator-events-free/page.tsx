import AuthorBox from "@/components/blog/AuthorBox";
import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Free QR Code Generator for Events: What to Make and How",
  description: "Which event QR codes should be static and which should be dynamic, how big to print them, and how to change a link on the day. Free, no account.",
  alternates: { canonical: "https://trulyfreeqr.com/blog/qr-code-generator-events-free" },
}

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Free QR Codes for Events: What to Make and How",
  datePublished: "2026-06-10",
  dateModified: "2026-12-24",
  author: { "@type": "Person", name: "George Smith", url: "https://www.linkedin.com/in/george-smith-832113217/" },
  publisher: { "@type": "Organization", name: "Truly Free QR", url: "https://trulyfreeqr.com" },
  mainEntityOfPage: "https://trulyfreeqr.com/blog/qr-code-generator-events-free",
}

// One source for both the visible FAQ and its structured data.
const FAQS = [
  { q: "Can I link a QR code to my ticket page?", a: "Yes. Paste the address of your ticket page and click Make Dynamic (Free) before downloading. If tickets sell out, edit the code in My QR Codes and point it to a waiting list. The printed code stays the same." },
  { q: "Can I check people in with a QR code?", a: "For a small event, yes: link one code to an online form and let people enter their name. This does not validate tickets. For door control, use a ticketing service with its own scanner." },
  { q: "What if I lose the browser where I made the codes?", a: "The printed codes keep working with their last link, but you can no longer edit them. There are no accounts, so we cannot restore access. Do not clear that browser's site data before the event." },
  { q: "Can one code show different pages at different times?", a: "Not automatically. A dynamic code has one destination at a time. You can change it by hand as the event moves on." },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
}

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: "https://trulyfreeqr.com/blog/qr-code-generator-events-free",
  speakable: { "@type": "SpeakableSpecification", cssSelector: [".aeo-capsule", ".aeo-answer"] },
}

const pStyle = { fontSize: 15, color: "#4a5568", lineHeight: 1.75, margin: "0 0 16px", overflowWrap: "anywhere" } as const
const h2Style = { fontSize: "clamp(19px,2.5vw,24px)", fontWeight: 700, letterSpacing: "-0.02em", margin: "0 0 16px", color: "#181c1e" } as const
const cardStyle = { background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", padding: "18px 22px", marginBottom: 10 } as const
const linkStyle = { color: "#0058c3", fontWeight: 600 } as const
const thStyle = { textAlign: "left", fontSize: 12, fontWeight: 700, color: "#181c1e", padding: "10px", borderBottom: "2px solid rgba(74,85,104,0.15)", verticalAlign: "bottom" } as const
const tdStyle = { fontSize: 13, color: "#4a5568", lineHeight: 1.55, padding: "10px", borderBottom: "1px solid rgba(74,85,104,0.09)", verticalAlign: "top" } as const

export default function ArticleQRGeneratorEventsFree() {
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f7fafc", minHeight: "100vh", color: "#181c1e" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />

      <div style={{ background: "linear-gradient(160deg,#08122a 0%,#0c1e45 55%,#08122a 100%)", color: "#fff", padding: "56px 20px 44px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", background: "rgba(0,88,195,0.18)", border: "1px solid rgba(0,88,195,0.35)", borderRadius: 2, padding: "4px 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#93c5fd", marginBottom: 20 }}>EVENTS</div>
          <h1 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.12, margin: "0 0 18px" }}>Free QR Codes for Events: What to Make and How</h1>
          <p className="aeo-capsule" style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", lineHeight: 1.65, margin: "0 0 24px" }}>You can make every QR code for an event free on Truly Free QR, with no account and no watermark. Use a dynamic code for links that may change, such as tickets or the schedule, and a static code for WiFi. You change a dynamic code&apos;s link in My QR Codes, only from the browser where you made it, so create all of them on a computer that will be available on the day.</p>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Updated December 24, 2026 · By George Smith</div>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px", paddingBottom: "24px", borderBottom: "1px solid rgba(74,85,104,0.1)" }}><Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} /><div><span style={{ fontSize: "14px", fontWeight: 600, color: "#181c1e", letterSpacing: "-0.01em" }}>George Smith</span><span style={{ fontSize: "13px", color: "#718096", letterSpacing: "-0.01em" }}> — Founder, Klickify Agency</span></div></div>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Which code does each job need?</h2>
          <p style={pStyle}>A static code holds the address itself, so it cannot be changed after printing. A dynamic code holds a short link to our server, which sends people on to the address you set. If the destination is a page you can edit, a static code is often enough.</p>
          <div style={{ overflowX: "auto", marginBottom: 16 }}>
            <table style={{ borderCollapse: "collapse", minWidth: 520, width: "100%", background: "#fff" }}>
              <thead>
                <tr><th style={thStyle}>Use</th><th style={thStyle}>Type</th><th style={thStyle}>Why</th></tr>
              </thead>
              <tbody>
                <tr><td style={tdStyle}>Tickets</td><td style={tdStyle}>Dynamic</td><td style={tdStyle}>Point it to the ticket page, then to a waiting list or a sold-out page</td></tr>
                <tr><td style={tdStyle}>Schedule</td><td style={tdStyle}>Static or dynamic</td><td style={tdStyle}>If the schedule is a shared Google Doc or a page on your site, edit the page and leave the code alone. Make it dynamic if you want to reuse the code for the survey</td></tr>
                <tr><td style={tdStyle}>Volunteer check-in</td><td style={tdStyle}>Static or dynamic</td><td style={tdStyle}>Link to a Google Form that asks for a name. The form records when each answer was sent</td></tr>
                <tr><td style={tdStyle}>Sponsor page</td><td style={tdStyle}>Dynamic</td><td style={tdStyle}>The link can change after the event</td></tr>
                <tr><td style={tdStyle}>Guest WiFi</td><td style={tdStyle}>Static</td><td style={tdStyle}>The network name and password are inside the code</td></tr>
                <tr><td style={tdStyle}>Feedback survey</td><td style={tdStyle}>Dynamic</td><td style={tdStyle}>If you made the schedule code dynamic, reuse it: change its link to the survey when the event ends</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Set them up in one sitting</h2>
          <ol style={{ margin: "0 0 16px", paddingLeft: 22, listStyle: "decimal" }}>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>List the codes you need in a spreadsheet, with the link each one should open.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Open the <Link href="/" style={linkStyle}>generator</Link>, paste the first link and choose colors. Add a logo if you want one.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>If the link may change, click <strong>Make Dynamic (Free)</strong> before you download. The printed image must contain the short link.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Download the SVG for the printer and name the file after its job, such as <code style={{ overflowWrap: "anywhere" }}>schedule.svg</code>.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Copy the short link into your spreadsheet. It helps your team tell the codes apart.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Print one page with all of them and scan each code with two different phones.</li>
          </ol>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>How big to print them</h2>
          <p style={pStyle}>Divide the distance people will scan from by 10, and never go below 2 cm close up. The <Link href="/blog/qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor" style={linkStyle}>size guide</Link> explains the rule and its limits.</p>
          <div style={{ overflowX: "auto", marginBottom: 16 }}>
            <table style={{ borderCollapse: "collapse", minWidth: 420, width: "100%", background: "#fff" }}>
              <thead>
                <tr><th style={thStyle}>Where</th><th style={thStyle}>Scan distance</th><th style={thStyle}>Code width</th></tr>
              </thead>
              <tbody>
                <tr><td style={tdStyle}>Badge or program in the hand</td><td style={tdStyle}>30 cm (12 in)</td><td style={tdStyle}>3 cm (1.2 in)</td></tr>
                <tr><td style={tdStyle}>Sign on a check-in table</td><td style={tdStyle}>1 m (3.3 ft)</td><td style={tdStyle}>10 cm (4 in)</td></tr>
                <tr><td style={tdStyle}>Banner by the entrance</td><td style={tdStyle}>3 m (10 ft)</td><td style={tdStyle}>30 cm (12 in)</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>On the day</h2>
          <p style={pStyle}>Keep the computer you used at the event, with My QR Codes open. If a room changes, click Edit, paste the new link and save. The next scan goes to the new address.</p>
          <p style={pStyle}>Scan every printed code again that morning. Safe-Scan checks a link when you create or edit a code, not on every scan, and it cannot see a sticker placed over your sign.</p>
          <p style={pStyle}>The dashboard shows total and unique scans, the share from phones, the top countries and the last 24 hours. A scan is not proof that someone attended.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>What this tool does not do</h2>
          <p style={pStyle}>It does not sell or validate tickets, scan badges or create codes in bulk. You make each code by hand. If you need one unique code per attendee, use a ticketing service.</p>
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
          <h2 style={{ fontSize: "clamp(18px,3vw,26px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 10px" }}>Make your event codes</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", margin: "0 0 24px" }}>Free, no account, no watermark. Designed to be funded by advertising, not subscriptions.</p>
          <Link href="/" style={{ display: "inline-block", padding: "13px 32px", background: "linear-gradient(135deg,#0058c3,#0070f3)", color: "#fff", borderRadius: 4, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>Create a Free QR Code</Link>
        </div>

        <div style={{ borderTop: "1px solid rgba(74,85,104,0.09)", paddingTop: 32 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#718096", marginBottom: 16 }}>RELATED ARTICLES</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Link href="/blog/qr-code-wifi-password-free" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>QR Code for a WiFi Password</Link>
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
