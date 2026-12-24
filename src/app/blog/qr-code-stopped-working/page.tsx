import AuthorBox from "@/components/blog/AuthorBox";
import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Why Your QR Code Stopped Working, and How to Fix It",
  description: "Find out why a QR code stopped working: a damaged print, a dead page, or a dynamic link that was turned off. How to check each one and what to do.",
  alternates: { canonical: "https://trulyfreeqr.com/blog/qr-code-stopped-working" },
}

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Why Your QR Code Stopped Working, and How to Fix It",
  datePublished: "2026-03-01",
  dateModified: "2026-12-24",
  author: { "@type": "Person", name: "George Smith", url: "https://www.linkedin.com/in/george-smith-832113217/" },
  publisher: { "@type": "Organization", name: "Truly Free QR", url: "https://trulyfreeqr.com" },
  mainEntityOfPage: "https://trulyfreeqr.com/blog/qr-code-stopped-working",
}

// One source for both the visible FAQ and its structured data.
const FAQS = [
  { q: "Do QR codes expire?", a: "The pattern does not. A static code keeps opening the same address for as long as that address exists. A dynamic code works only while the service behind its short link keeps it active." },
  { q: "Can I fix a deactivated QR code without paying?", a: "Usually not. Only the service that made the code controls its short link. If it will not reactivate the code, make a new one and replace the printed copies." },
  { q: "Can I tell whether a code will expire before I print it?", a: "Scan it. If it shows the exact address of your page, it is almost certainly static, and no QR service can turn it off. The exception is a paid service that uses your own domain for its short links. If it shows a short address from another company, read that company's terms on trials and cancelled plans." },
  { q: "Do codes made on Truly Free QR expire?", a: "No. Static codes do not depend on us, unless they open a PDF you uploaded here, and dynamic codes have no trial or expiry date. Dynamic codes need our service to be online in order to redirect." },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
}

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: "https://trulyfreeqr.com/blog/qr-code-stopped-working",
  speakable: { "@type": "SpeakableSpecification", cssSelector: [".aeo-capsule", ".aeo-answer"] },
}

const pStyle = { fontSize: 15, color: "#4a5568", lineHeight: 1.75, margin: "0 0 16px", overflowWrap: "anywhere" } as const
const h2Style = { fontSize: "clamp(19px,2.5vw,24px)", fontWeight: 700, letterSpacing: "-0.02em", margin: "0 0 16px", color: "#181c1e" } as const
const cardStyle = { background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", padding: "18px 22px", marginBottom: 10 } as const
const linkStyle = { color: "#0058c3", fontWeight: 600 } as const
const thStyle = { textAlign: "left", fontSize: 12, fontWeight: 700, color: "#181c1e", padding: "10px", borderBottom: "2px solid rgba(74,85,104,0.15)", verticalAlign: "bottom" } as const
const tdStyle = { fontSize: 13, color: "#4a5568", lineHeight: 1.55, padding: "10px", borderBottom: "1px solid rgba(74,85,104,0.09)", verticalAlign: "top" } as const

export default function ArticleQRStopped() {
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f7fafc", minHeight: "100vh", color: "#181c1e" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />

      <div style={{ background: "linear-gradient(160deg,#08122a 0%,#0c1e45 55%,#08122a 100%)", color: "#fff", padding: "56px 20px 44px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", background: "rgba(0,88,195,0.18)", border: "1px solid rgba(0,88,195,0.35)", borderRadius: 2, padding: "4px 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#93c5fd", marginBottom: 20 }}>TROUBLESHOOTING</div>
          <h1 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.12, margin: "0 0 18px" }}>Why Your QR Code Stopped Working, and How to Fix It</h1>
          <p className="aeo-capsule" style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", lineHeight: 1.65, margin: "0 0 24px" }}>A QR code usually stops working for one of three reasons: the phone cannot read the print, the page it opens is gone, or it is a dynamic code whose short link was turned off, for example when a trial ended. Scan it and look at the address your phone shows. That tells you which one you have. The printed pattern itself never expires.</p>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Updated December 24, 2026 · By George Smith</div>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px", paddingBottom: "24px", borderBottom: "1px solid rgba(74,85,104,0.1)" }}><Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} /><div><span style={{ fontSize: "14px", fontWeight: 600, color: "#181c1e", letterSpacing: "-0.01em" }}>George Smith</span><span style={{ fontSize: "13px", color: "#718096", letterSpacing: "-0.01em" }}> — Founder, Klickify Agency</span></div></div>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Find the cause</h2>
          <div style={{ overflowX: "auto", marginBottom: 16 }}>
            <table style={{ borderCollapse: "collapse", minWidth: 620, width: "100%", background: "#fff" }}>
              <thead>
                <tr><th style={thStyle}>What you see</th><th style={thStyle}>Likely cause</th><th style={thStyle}>What to do</th></tr>
              </thead>
              <tbody>
                <tr><td style={tdStyle}>The phone does not react to the code</td><td style={tdStyle}>The print: too small, damaged, blurry, shiny or low in contrast</td><td style={tdStyle}>Scan the original file on a screen. If that works, reprint it</td></tr>
                <tr><td style={tdStyle}>It shows your own web address, then an error</td><td style={tdStyle}>The page was moved, deleted or made private</td><td style={tdStyle}>Restore the page or redirect the old address. No reprint needed</td></tr>
                <tr><td style={tdStyle}>It shows a short address you do not recognize, then an error or a payment notice</td><td style={tdStyle}>A dynamic code that was turned off, deleted, or hosted by a service that is down</td><td style={tdStyle}>Sign in to the service that made the code. For a trulyfreeqr.link code there is no account: open My QR Codes in the browser where you made it</td></tr>
                <tr><td style={tdStyle}>It opens the wrong page</td><td style={tdStyle}>The destination is out of date</td><td style={tdStyle}>Edit the link if the code is dynamic. If it is static, change the page</td></tr>
                <tr><td style={tdStyle}>A WiFi code no longer connects</td><td style={tdStyle}>The network name or password changed</td><td style={tdStyle}>Make and print a new WiFi code</td></tr>
                <tr><td style={tdStyle}>It opens a page that asks for a payment or a login you do not expect</td><td style={tdStyle}>Possibly a sticker over the original</td><td style={tdStyle}>Do not enter anything. Inspect the print and see our <Link href="/blog/qr-code-phishing-protection" style={linkStyle}>phishing guide</Link></td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Is it static or dynamic?</h2>
          <p style={pStyle}>Scan the code but do not open the link yet. Most phones show the address first.</p>
          <ul style={{ margin: "0 0 16px", paddingLeft: 22, listStyle: "disc" }}>
            <li style={{ ...pStyle, margin: "0 0 8px" }}><strong>Your own address</strong>, such as yourbrand.com/menu: the code is almost certainly static, so no QR service can turn it off. The exception is a paid QR service that you connected to your own domain.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}><strong>A short address on another domain</strong>, often followed by random letters: the code is probably dynamic. The service behind that address decides where people go.</li>
          </ul>
          <p style={pStyle}>If you are not sure, look for the site where you made the code and check whether it is listed in your account there. Our guide to <Link href="/blog/dynamic-vs-static-qr-codes" style={linkStyle}>dynamic and static codes</Link> explains the difference in more detail.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>If the print is the problem</h2>
          <p style={pStyle}>Look for scratches, folds, fading, glare and anything printed in the white margin. Then measure it: the width should be at least the scan distance divided by 10, and never under 2 cm close up. The <Link href="/blog/qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor" style={linkStyle}>size guide</Link> covers long links, which need a larger code. If you still have the file, print the same code again. You do not need a new one.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>If the page is the problem</h2>
          <p style={pStyle}>Type the address into a browser on a computer. If it fails there too, the QR code is fine. Common causes are a renamed page, a deleted file, an expired domain or a shared document that became private. Put a page back at the old address, or redirect the old address to the new one, and every printed code works again.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>If the short link was turned off</h2>
          <p style={pStyle}>A dynamic code depends on the service that made it. Many generators give dynamic codes a trial of about 14 days and then deactivate them unless you pay, often $111 to $180 a year. Sign in and check whether the plan ended, the code was deleted or the destination is wrong. Check the service&apos;s status page as well, because it may be a temporary outage.</p>
          <p style={pStyle}>If the code was deactivated, you have two choices:</p>
          <ul style={{ margin: "0 0 16px", paddingLeft: 22, listStyle: "disc" }}>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Pay that service to turn the link back on, if it offers that. The printed copies will work again.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Make a new code and replace the printed ones. A sticker with the new code over the old one can save a reprint. Cover the old code completely and print your web address on the sticker, because people are told to distrust stickers placed over codes.</li>
          </ul>
          <p style={pStyle}>No other service can repair the old code, including ours, because the short address belongs to the company that made it.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>How to avoid it next time</h2>
          <ul style={{ margin: "0 0 16px", paddingLeft: 22, listStyle: "disc" }}>
            <li style={{ ...pStyle, margin: "0 0 8px" }}><strong>Use a static code</strong> when it points to a page you control and plan to keep. It depends only on your website.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}><strong>Read the terms before you print a dynamic code.</strong> Find out whether the free plan is a trial, whether you can edit the link without paying, and what happens to printed codes if you stop paying.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}><strong>Put an address you own in between.</strong> Print a code for yourbrand.com/menu and let your website redirect it. You can then change the destination without any QR service.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}><strong>Scan your printed codes from time to time</strong>, especially after you change your website.</li>
          </ul>
          <p style={pStyle}>Dynamic codes on Truly Free QR do not expire and have no trial. They do need our service to be online, and you can edit them only from the browser where you made them.</p>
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
          <h2 style={{ fontSize: "clamp(18px,3vw,26px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 10px" }}>Replace a code that stopped working</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", margin: "0 0 24px" }}>Free, no account, no watermark. Designed to be funded by advertising, not subscriptions.</p>
          <Link href="/" style={{ display: "inline-block", padding: "13px 32px", background: "linear-gradient(135deg,#0058c3,#0070f3)", color: "#fff", borderRadius: 4, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>Create a Free QR Code</Link>
        </div>

        <div style={{ borderTop: "1px solid rgba(74,85,104,0.09)", paddingTop: 32 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#718096", marginBottom: 16 }}>RELATED ARTICLES</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Link href="/blog/dynamic-vs-static-qr-codes" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Dynamic vs Static QR Codes</Link>
            <Link href="/blog/qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>QR Code Size Guide: Print, Signs and Screens</Link>
            <Link href="/blog/qr-code-phishing-protection" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>QR Code Phishing: How It Works and What to Check</Link>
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
