import AuthorBox from "@/components/blog/AuthorBox";
import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"

const TITLE = "How to Make a Free Dynamic QR Code That Does Not Expire"
const DESCRIPTION = "Make a free QR code step by step: paste the link, design it, make it dynamic, then download PNG or SVG. No account, and the code does not expire."
const PAGE_URL = "https://trulyfreeqr.com/blog/free-dynamic-qr-code-generator-no-expiration"

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, type: "article" },
}

const FAQS = [
  { q: "Do the codes keep working if I never come back?", a: "Yes. Dynamic codes do not expire and are not switched off for lack of use. They do need this service to be online. Static codes do not, unless they open a PDF you uploaded here." },
  { q: "Do I need an account or an email address?", a: "No. Dynamic codes are listed in My QR Codes in the browser you used, and that browser holds the key to edit them." },
  { q: "Can I download the code as a PDF?", a: "No. The downloads are PNG (1100 × 1100 pixels) and SVG. For print, send the SVG." },
  { q: "Can I add a logo?", a: "Yes. The logo covers 22% of the width of the code, and the generator uses error correction level M. Test the finished file with two or three phones before a large print run." },
  { q: "Can I make many codes at once?", a: "No. The generator makes one code at a time, and there is no bulk tool or API." },
  { q: "Can I edit a static code after printing?", a: "No. Its content is the pattern itself. If it points to a page on your own website, you can redirect that page from your site." },
]

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How to Make a Free Dynamic QR Code That Does Not Expire",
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
const cardStyle = { background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", padding: "18px 22px", marginBottom: 10 } as const
const thStyle = { textAlign: "left", fontSize: 12, fontWeight: 700, color: "#181c1e", padding: "10px 12px", borderBottom: "2px solid rgba(74,85,104,0.15)", verticalAlign: "bottom" } as const
const tdStyle = { fontSize: 13, color: "#4a5568", lineHeight: 1.5, padding: "10px 12px", borderBottom: "1px solid rgba(74,85,104,0.09)", verticalAlign: "top" } as const

export default function ArticleFreeDynamicQrCodeGeneratorNoExpiration() {
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f7fafc", minHeight: "100vh", color: "#181c1e" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />

      <div style={{ background: "linear-gradient(160deg,#08122a 0%,#0c1e45 55%,#08122a 100%)", color: "#fff", padding: "56px 20px 44px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", background: "rgba(22,163,74,0.15)", border: "1px solid rgba(22,163,74,0.3)", borderRadius: 2, padding: "4px 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#4ade80", marginBottom: 20 }}>STEP-BY-STEP GUIDE</div>
          <h1 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.12, margin: "0 0 18px" }}>How to Make a Free Dynamic QR Code That Does Not Expire</h1>
          <p className="aeo-capsule" style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", lineHeight: 1.65, margin: "0 0 24px" }}>To make a free dynamic QR code, paste your link in the <Link href="/" style={{ color: "#93c5fd", fontWeight: 600 }}>generator</Link>, choose a design, click Make Dynamic (Free), and then download the PNG or SVG. You need no account, and the code does not expire. You can change its destination later, but only from the same browser and device where you made it.</p>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Updated December 24, 2026 · George Smith</div>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32, paddingBottom: 24, borderBottom: "1px solid rgba(74,85,104,0.1)" }}>
          <Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} />
          <div><span style={{ fontSize: 14, fontWeight: 600, color: "#181c1e" }}>George Smith</span><span style={{ fontSize: 13, color: "#718096" }}> — Founder, Klickify Agency</span></div>
        </div>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Make the code in six steps</h2>
          <div style={cardStyle}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: "#181c1e", margin: "0 0 8px" }}>1. Choose the type and fill it in</h3>
            <p style={{ fontSize: 14, color: "#4a5568", lineHeight: 1.7, margin: 0 }}>Pick URL, PDF, WiFi, vCard, Email or Text. For a link, paste the full address, starting with https. For a PDF, upload a file of up to 20 MB or paste its link. The preview draws itself as you type.</p>
          </div>
          <div style={cardStyle}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: "#181c1e", margin: "0 0 8px" }}>2. Design it</h3>
            <p style={{ fontSize: 14, color: "#4a5568", lineHeight: 1.7, margin: 0 }}>There are six code colors, six backgrounds, frames and module shapes, and you can add a logo. Keep the code darker than the background. The generator shows a warning when the contrast is poor.</p>
          </div>
          <div style={cardStyle}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: "#181c1e", margin: "0 0 8px" }}>3. Click Make Dynamic (Free), if the link may change</h3>
            <p style={{ fontSize: 14, color: "#4a5568", lineHeight: 1.7, margin: 0 }}>This works for URL and PDF codes. The image now holds a short link, trulyfreeqr.link/r/ plus eight characters, instead of your address. Skip this step if you want a static code.</p>
          </div>
          <div style={cardStyle}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: "#181c1e", margin: "0 0 8px" }}>4. Download after that, not before</h3>
            <p style={{ fontSize: 14, color: "#4a5568", lineHeight: 1.7, margin: 0 }}>The order matters. A file you download before step 3 contains your address directly, so you can never edit it. PNG is 1100 × 1100 pixels. SVG stays sharp at any size, which suits print. Both include your colors, frame, shapes and logo.</p>
          </div>
          <div style={cardStyle}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: "#181c1e", margin: "0 0 8px" }}>5. Test the file you will print</h3>
            <p style={{ fontSize: 14, color: "#4a5568", lineHeight: 1.7, margin: 0 }}>Scan it with your phone and read the link before you open it. A dynamic code shows trulyfreeqr.link/r/. Then check that the right page opens.</p>
          </div>
          <div style={cardStyle}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: "#181c1e", margin: "0 0 8px" }}>6. Note the short link</h3>
            <p style={{ fontSize: 14, color: "#4a5568", lineHeight: 1.7, margin: 0 }}>Write down each short link, what it opens and where you printed it. It is how you will recognize the code in the list months later.</p>
          </div>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Change the destination later</h2>
          <p style={pStyle}>Open <Link href="/dashboard" style={aStyle}>My QR Codes</Link> in the same browser, click Edit, paste the new address and save. The next scan goes to the new page. Our guide to <Link href="/blog/how-to-update-qr-code-without-reprinting" style={aStyle}>updating a printed code</Link> covers this in detail, including how to check a code you printed long ago.</p>
          <p style={pStyle}>There is no account behind this, so there is no password to recover. If you clear the browser&apos;s site data or change devices, you can no longer edit the code. It keeps opening its last destination.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Do you need a dynamic code at all?</h2>
          <div style={{ overflowX: "auto", background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", marginBottom: 16 }}>
            <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 320 }}>
              <thead>
                <tr>
                  <th scope="col" style={thStyle}>Your case</th>
                  <th scope="col" style={thStyle}>Use</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>WiFi password, contact card, email or plain text</th>
                  <td style={tdStyle}>Static. These types cannot be dynamic, because the data is inside the code</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Your home page or another address you control for good</th>
                  <td style={tdStyle}>Static is enough</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>A menu, booking page, form or offer that may move</th>
                  <td style={tdStyle}>Dynamic</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>You want to know if anyone scans it</th>
                  <td style={tdStyle}>Dynamic. Static codes cannot be counted</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={pStyle}>There is a third way if you manage your own website: print a static code to an address such as yoursite.com/menu and redirect that page yourself. You can then change the destination without depending on us. For more on the difference, read <Link href="/blog/dynamic-vs-static-qr-codes" style={aStyle}>dynamic vs static QR codes</Link>.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Why there is no expiry date</h2>
          <p style={pStyle}>Many generators give dynamic codes a trial of about 14 days and then deactivate them unless you pay, often $111 to $180 a year. Truly Free QR has no trial and no paid plan. It is designed to be funded by advertising, not subscriptions, and the person who scans goes straight to your link, with no page in between.</p>
          <p style={pStyle}>&quot;Does not expire&quot; has one honest limit. A dynamic code needs our service to be online, because the short link passes through it. A static code does not pass through our service, unless it opens a PDF you uploaded here.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>What we check, and what we cannot</h2>
          <p style={pStyle}>When you create or edit a dynamic code, Safe-Scan accepts only https links, refuses URL shorteners such as bit.ly, youtu.be and wa.me, and looks the address up on Google Safe Browsing. A link that fails is refused. The check does not run again at each scan, so it cannot catch a page that turns bad later or a sticker placed over your code. See <Link href="/blog/qr-code-phishing-protection" style={aStyle}>QR code phishing</Link> for what to look out for.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Print it at the right size</h2>
          <p style={pStyle}>Divide the scanning distance by 10. A code read from 50 cm needs to be about 5 cm wide. Close up, do not go below 2 cm. The <Link href="/blog/qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor" style={aStyle}>size guide</Link> has worked examples.</p>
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
          <h2 style={{ fontSize: "clamp(18px,3vw,26px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 10px" }}>Make your code</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", margin: "0 0 24px" }}>Free, no account. Fill in, design, make dynamic, download.</p>
          <Link href="/" style={{ display: "inline-block", padding: "13px 32px", background: "linear-gradient(135deg,#0058c3,#0070f3)", color: "#fff", borderRadius: 4, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>Open the Generator</Link>
        </div>

        <div style={{ borderTop: "1px solid rgba(74,85,104,0.09)", paddingTop: 32 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#718096", marginBottom: 16 }}>RELATED ARTICLES</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Link href="/blog/how-to-update-qr-code-without-reprinting" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>How to Update a QR Code Without Reprinting</Link>
            <Link href="/blog/dynamic-vs-static-qr-codes" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Dynamic vs Static QR Codes: How Each One Works</Link>
            <Link href="/blog/best-free-qr-code-generator" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Best Free QR Code Generators Compared</Link>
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
