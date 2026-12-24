import AuthorBox from "@/components/blog/AuthorBox";
import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"

const TITLE = "How QR Codes Work: A Plain Explanation"
const DESCRIPTION = "How a QR code stores a link as black and white squares, how a phone reads it at an angle, and why it still works when part of it is dirty. No engineering needed."
const PAGE_URL = "https://trulyfreeqr.com/blog/how-qr-codes-work-the-technical-explanation-for-nonengineers"

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, type: "article" },
}

const FAQS = [
  { q: "What does a QR code store?", a: "Text. It can be a web address, a WiFi login, contact details, an email or a plain message, all written as text that the phone recognizes." },
  { q: "Does a QR code need the internet?", a: "Reading it does not. Opening a web address does. A WiFi or contact code works without a connection." },
  { q: "How much of a QR code can be damaged?", a: "It depends on the error correction level: about 7%, 15%, 25% or 30% of its data units. Damage to a corner square is worse, because the phone uses those squares to find the code." },
  { q: "Can a QR code be changed after printing?", a: "The pattern cannot. If the code is dynamic, the page behind its short link can be changed." },
  { q: "How small can I print one?", a: "At least 2 cm wide for close-up scanning. For anything farther away, divide the distance by 10." },
]

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How QR Codes Work: A Plain Explanation",
  description: DESCRIPTION,
  datePublished: "2026-10-16",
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

export default function ArticleHowQrCodesWorkTheTechnicalExplanationForNonengineers() {
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f7fafc", minHeight: "100vh", color: "#181c1e" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />

      <div style={{ background: "linear-gradient(160deg,#08122a 0%,#0c1e45 55%,#08122a 100%)", color: "#fff", padding: "56px 20px 44px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", background: "rgba(22,163,74,0.15)", border: "1px solid rgba(22,163,74,0.3)", borderRadius: 2, padding: "4px 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#4ade80", marginBottom: 20 }}>HOW IT WORKS</div>
          <h1 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.12, margin: "0 0 18px" }}>How QR Codes Work: A Plain Explanation</h1>
          <p className="aeo-capsule" style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", lineHeight: 1.65, margin: "0 0 24px" }}>A QR code stores text, usually a web address, as a grid of dark and light squares. Your phone finds the three large corner squares, straightens the image, reads the grid as ones and zeros, repairs any damaged parts and turns the result back into text. The code itself does nothing else: opening the link is the phone&apos;s job.</p>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Updated December 24, 2026 · George Smith</div>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32, paddingBottom: 24, borderBottom: "1px solid rgba(74,85,104,0.1)" }}>
          <Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} />
          <div><span style={{ fontSize: 14, fontWeight: 600, color: "#181c1e" }}>George Smith</span><span style={{ fontSize: 13, color: "#718096" }}> — Founder, Klickify Agency</span></div>
        </div>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>The parts of the pattern</h2>
          <p style={pStyle}>Each small square is called a module. The smallest QR code has 21 modules on each side and the largest has 177, in 40 sizes called versions. Each version adds four modules per side, according to <a href="https://www.qrcode.com/en/about/version.html" target="_blank" rel="noopener noreferrer" style={aStyle}>DENSO WAVE</a>, the company that created the QR code. More text needs a larger version.</p>
          <p style={pStyle}>Not every module holds your data. Some are there to help the camera:</p>
          <ul style={{ ...listStyle, listStyleType: "disc" }}>
            <li style={{ marginBottom: 8 }}><strong>Finder patterns</strong> are the three large squares in the corners, 7 by 7 modules each. They tell the phone where the code is and which way up it is.</li>
            <li style={{ marginBottom: 8 }}><strong>Timing patterns</strong> are two lines of alternating squares that set the spacing of the grid.</li>
            <li style={{ marginBottom: 8 }}><strong>Alignment patterns</strong> are smaller squares that help when the code is bent or tilted. The smallest version has none.</li>
            <li style={{ marginBottom: 8 }}><strong>The quiet zone</strong> is the <a href="https://www.qrcode.com/en/howto/code.html" target="_blank" rel="noopener noreferrer" style={aStyle}>four-module empty margin</a> on every side. It separates the code from whatever is printed around it.</li>
          </ul>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>From letters to squares</h2>
          <p style={pStyle}>Take the letter H. In the ASCII table its number is 72, which in binary is 01001000. In the mode used for web addresses, each character like this becomes eight bits, and each bit takes one module.</p>
          <p style={pStyle}>You cannot find that exact sequence in a finished code, though. Two more things happen first. Extra repair data is added, and then a <strong>mask</strong> flips some of the modules in a regular pattern. Without the mask, a code could end up with large plain areas, or shapes that look like a finder pattern and confuse the camera. The generator picks one of eight masks and records its choice inside the code, so the reader can undo it.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>How a phone reads it</h2>
          <ol style={{ ...listStyle, listStyleType: "decimal" }}>
            <li style={{ marginBottom: 8 }}>It looks for the three finder patterns.</li>
            <li style={{ marginBottom: 8 }}>It uses them to correct the angle and work out the size of the grid.</li>
            <li style={{ marginBottom: 8 }}>It decides whether each module is dark or light.</li>
            <li style={{ marginBottom: 8 }}>It reads which mask was used and reverses it.</li>
            <li style={{ marginBottom: 8 }}>It repairs errors with the extra data, and shows you the text or link.</li>
          </ol>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Why a scratched code still works</h2>
          <p style={pStyle}>The repair data uses a method called Reed-Solomon, also used on music CDs. There are <a href="https://www.qrcode.com/en/about/error_correction.html" target="_blank" rel="noopener noreferrer" style={aStyle}>four levels</a>: L restores about 7% of the code&apos;s data units, M about 15%, Q about 25% and H about 30%. These units are groups of eight modules, not a share of the picture&apos;s area.</p>
          <p style={pStyle}>There are limits. A higher level needs more modules for the same text. And the repair covers the data, not the finder patterns, so damage to a corner can stop a code from being found at all. This site uses level M.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Static and dynamic codes look the same</h2>
          <p style={pStyle}>The grid does not know what its text is for. In a static code, the text is your own address. In a dynamic code, it is a short link that a server redirects to your address, which is why you can change the destination later. We compare them in <Link href="/blog/dynamic-vs-static-qr-codes" style={aStyle}>dynamic vs static QR codes</Link>.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>What this means when you make one</h2>
          <ul style={{ ...listStyle, listStyleType: "disc" }}>
            <li style={{ marginBottom: 8 }}><strong>Keep the content short.</strong> At level M, a 35-character link needs 29 modules per side and a 186-character link needs 57. In the same space, the longer code has squares about half as wide.</li>
            <li style={{ marginBottom: 8 }}><strong>Print dark on light.</strong> The phone has to tell the two apart in poor light.</li>
            <li style={{ marginBottom: 8 }}><strong>Leave the margin empty.</strong> Our downloads already include it.</li>
            <li style={{ marginBottom: 8 }}><strong>Size it by distance.</strong> Divide the scanning distance by 10, and do not go below 2 cm close up. The <Link href="/blog/qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor" style={aStyle}>size guide</Link> explains the rule.</li>
          </ul>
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
            <Link href="/blog/dynamic-vs-static-qr-codes" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Dynamic vs Static QR Codes: How Each One Works</Link>
            <Link href="/blog/qr-code-scan-test-logo-size-blur-contrast" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>What Breaks a QR Scan: Lab Results on Logos, Size and Blur</Link>
            <Link href="/blog/qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>QR Code Size Guide</Link>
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
