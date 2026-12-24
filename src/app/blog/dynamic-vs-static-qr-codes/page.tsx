import AuthorBox from "@/components/blog/AuthorBox";
import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"

const TITLE = "Dynamic vs Static QR Codes: How Each One Works"
const DESCRIPTION = "A static QR code holds your data; a dynamic one holds a short link that redirects. What that means for editing, scan counts, code density and reliability."
const PAGE_URL = "https://trulyfreeqr.com/blog/dynamic-vs-static-qr-codes"

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, type: "article" },
}

const FAQS = [
  { q: "Can you tell a dynamic code from a static one by looking?", a: "Not reliably. Scan it and read the link before you open it. A generator's short link means it is dynamic; your own address means it is static." },
  { q: "Do static QR codes expire?", a: "No. A static code keeps giving the same content for as long as it can be read. The page it links to can still disappear." },
  { q: "Can I turn a printed static code into a dynamic one?", a: "No. The pattern would have to change. If the code points to a page on your own website, you can redirect that page." },
  { q: "Can a WiFi code be dynamic?", a: "Not here. The network name and password are inside the code, so it is always static." },
]

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Dynamic vs Static QR Codes: How Each One Works",
  description: DESCRIPTION,
  datePublished: "2026-04-01",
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
const h3Style = { fontSize: 16, fontWeight: 700, margin: "20px 0 8px", color: "#181c1e" } as const
const aStyle = { color: "#0058c3", fontWeight: 600 } as const
const listStyle = { fontSize: 15, color: "#4a5568", lineHeight: 1.7, margin: "0 0 16px", paddingLeft: 22 } as const
const cardStyle = { background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", padding: "18px 22px", marginBottom: 10 } as const
const thStyle = { textAlign: "left", fontSize: 12, fontWeight: 700, color: "#181c1e", padding: "10px 12px", borderBottom: "2px solid rgba(74,85,104,0.15)", verticalAlign: "bottom" } as const
const tdStyle = { fontSize: 13, color: "#4a5568", lineHeight: 1.5, padding: "10px 12px", borderBottom: "1px solid rgba(74,85,104,0.09)", verticalAlign: "top" } as const

export default function ArticleDynamicVsStaticQrCodes() {
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f7fafc", minHeight: "100vh", color: "#181c1e" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />

      <div style={{ background: "linear-gradient(160deg,#08122a 0%,#0c1e45 55%,#08122a 100%)", color: "#fff", padding: "56px 20px 44px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", background: "rgba(22,163,74,0.15)", border: "1px solid rgba(22,163,74,0.3)", borderRadius: 2, padding: "4px 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#4ade80", marginBottom: 20 }}>TECHNICAL GUIDE</div>
          <h1 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.12, margin: "0 0 18px" }}>Dynamic vs Static QR Codes: How Each One Works</h1>
          <p className="aeo-capsule" style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", lineHeight: 1.65, margin: "0 0 24px" }}>A static QR code holds your content inside the pattern, so it cannot be changed and depends on no one. A dynamic QR code holds a short link that a server redirects to your page, so you can change the destination after printing and count scans. The cost is that a dynamic code only works while that server does. Both are free here, with no account.</p>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Updated December 24, 2026 · George Smith</div>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32, paddingBottom: 24, borderBottom: "1px solid rgba(74,85,104,0.1)" }}>
          <Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} />
          <div><span style={{ fontSize: 14, fontWeight: 600, color: "#181c1e" }}>George Smith</span><span style={{ fontSize: 13, color: "#718096" }}> — Founder, Klickify Agency</span></div>
        </div>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Side by side</h2>
          <div style={{ overflowX: "auto", background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", marginBottom: 16 }}>
            <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 320 }}>
              <thead>
                <tr>
                  <th scope="col" style={thStyle}></th>
                  <th scope="col" style={thStyle}>Static</th>
                  <th scope="col" style={thStyle}>Dynamic</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>What the pattern holds</th>
                  <td style={tdStyle}>Your URL, WiFi login, contact or text</td>
                  <td style={tdStyle}>A short link</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Change it after printing</th>
                  <td style={tdStyle}>No</td>
                  <td style={tdStyle}>Yes</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Scan counts</th>
                  <td style={tdStyle}>No</td>
                  <td style={tdStyle}>Yes</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Depends on a service</th>
                  <td style={tdStyle}>No, unless it opens a PDF you uploaded to us</td>
                  <td style={tdStyle}>Yes, the redirect must be online</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Internet needed</th>
                  <td style={tdStyle}>Only to open a web link. WiFi, contact and text codes work offline</td>
                  <td style={tdStyle}>Yes</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Size of the pattern</th>
                  <td style={tdStyle}>Grows with the content</td>
                  <td style={tdStyle}>Always small</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Types on this site</th>
                  <td style={tdStyle}>URL, WiFi, vCard, Email, Text, PDF</td>
                  <td style={tdStyle}>URL and PDF</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>What happens when someone scans</h2>
          <p style={pStyle}><strong>Static.</strong> The camera reads the pattern and gets your content directly. If that content is a web address, the phone opens it. No generator is involved, which is also why no generator can count the scan.</p>
          <p style={pStyle}><strong>Dynamic.</strong> The camera reads a short link, such as trulyfreeqr.link/r/ followed by eight characters. The phone asks our server for it. The server looks up the current destination and answers with an HTTP 302, a temporary redirect, and the phone opens your page. The scan is recorded with its time, device type and country.</p>
          <p style={pStyle}>The redirect is a 302 for a reason. A browser may remember a permanent redirect (301) and skip our server next time, so it could keep opening an old destination. The <a href="https://www.rfc-editor.org/rfc/rfc9110.html#name-301-moved-permanently" target="_blank" rel="noopener noreferrer" style={aStyle}>HTTP standard</a> treats a 301 as cacheable by default.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>How long content makes a code harder to scan</h2>
          <p style={pStyle}>The more characters a code holds, the more small squares, called modules, it needs. We generated codes at error correction level M, the level this site uses, and counted:</p>
          <div style={{ overflowX: "auto", background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", marginBottom: 16 }}>
            <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 320 }}>
              <thead>
                <tr>
                  <th scope="col" style={thStyle}>Content</th>
                  <th scope="col" style={thStyle}>Modules per side</th>
                  <th scope="col" style={thStyle}>Width of each module in a 3 cm code</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>35 characters (our short link)</th>
                  <td style={tdStyle}>29</td>
                  <td style={tdStyle}>1.03 mm</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>81 characters</th>
                  <td style={tdStyle}>37</td>
                  <td style={tdStyle}>0.81 mm</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>186 characters (a long tracked URL)</th>
                  <td style={tdStyle}>57</td>
                  <td style={tdStyle}>0.53 mm</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={pStyle}>The last column is 30 mm divided by the number of modules. Smaller modules are harder for a camera to separate. A dynamic code always holds the 35-character link, however long your real address is. The method is in our <Link href="/blog/qr-code-scan-test-logo-size-blur-contrast" style={aStyle}>scan test</Link>.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Which one to use</h2>
          <h3 style={h3Style}>Static is enough when</h3>
          <ul style={{ ...listStyle, listStyleType: "disc" }}>
            <li style={{ marginBottom: 8 }}>The code is for WiFi, a contact card, an email or plain text.</li>
            <li style={{ marginBottom: 8 }}>The link goes to an address you control and will keep, such as your own home page.</li>
            <li style={{ marginBottom: 8 }}>The code must last for many years without depending on any company.</li>
          </ul>
          <h3 style={h3Style}>Dynamic is worth it when</h3>
          <ul style={{ ...listStyle, listStyleType: "disc" }}>
            <li style={{ marginBottom: 8 }}>The link may change after you print: a menu file, an event page, an offer.</li>
            <li style={{ marginBottom: 8 }}>You want to know whether anyone scans it.</li>
            <li style={{ marginBottom: 8 }}>The address is long and the print is small.</li>
          </ul>
          <p style={pStyle}>You can also combine them. Print a static code to an address on your own domain, such as yoursite.com/card, and redirect that page yourself. It takes some technical knowledge, but the control stays with you.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>The limits of our dynamic codes</h2>
          <p style={pStyle}>They do not expire and there is no paid plan; the site is designed to be funded by advertising, not subscriptions. There are three limits to know:</p>
          <ul style={{ ...listStyle, listStyleType: "disc" }}>
            <li style={{ marginBottom: 8 }}>You can edit a code only in the browser and on the device where you made it. There are no accounts, so a lost browser means a code you can no longer edit. It keeps its last destination.</li>
            <li style={{ marginBottom: 8 }}>If our service were offline, dynamic codes would not open until it came back.</li>
            <li style={{ marginBottom: 8 }}>Only the current destination is stored. There is no history and no scheduling.</li>
          </ul>
          <p style={pStyle}>Redirects are served from a Redis cache on our own server and take a few milliseconds there, plus network time.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Error correction applies to both</h2>
          <p style={pStyle}>Static and dynamic codes use the same <a href="https://www.iso.org/standard/83389.html" target="_blank" rel="noopener noreferrer" style={aStyle}>ISO/IEC 18004</a> standard. It has four error correction levels, which can restore about 7% (L), 15% (M), 25% (Q) or 30% (H) of the code&apos;s data units, according to <a href="https://www.qrcode.com/en/about/error_correction.html" target="_blank" rel="noopener noreferrer" style={aStyle}>DENSO WAVE</a>, the company that created the QR code. It repairs dirt and scratches. It cannot repair a link that no longer works.</p>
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
          <h2 style={{ fontSize: "clamp(18px,3vw,26px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 10px" }}>Make either type</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", margin: "0 0 24px" }}>Static or dynamic, free, with no account.</p>
          <Link href="/" style={{ display: "inline-block", padding: "13px 32px", background: "linear-gradient(135deg,#0058c3,#0070f3)", color: "#fff", borderRadius: 4, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>Create a Free QR Code</Link>
        </div>

        <div style={{ borderTop: "1px solid rgba(74,85,104,0.09)", paddingTop: 32 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#718096", marginBottom: 16 }}>RELATED ARTICLES</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Link href="/blog/how-to-update-qr-code-without-reprinting" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>How to Update a QR Code Without Reprinting</Link>
            <Link href="/blog/free-dynamic-qr-code-generator-no-expiration" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>How to Make a Free Dynamic QR Code, Step by Step</Link>
            <Link href="/blog/qr-code-scan-test-logo-size-blur-contrast" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>What Breaks a QR Scan: Lab Results on Logos, Size and Blur</Link>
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
