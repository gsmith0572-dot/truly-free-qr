import AuthorBox from "@/components/blog/AuthorBox";
import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"

const TITLE = "QR Code Design: Colors, Logos and What Affects Scanning"
const DESCRIPTION = "How to style a QR code without breaking it: which colors work, how big a logo can be, how much margin to leave, and how to test the final print."
const PAGE_URL = "https://trulyfreeqr.com/blog/qr-code-design-principles-colors-logos-and-what-affects-scan"

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, type: "article" },
}

const FAQS = [
  { q: "What colors work best for a QR code?", a: "A dark code on a light background. Black on white has the most contrast. Pale colors, and light codes on dark backgrounds, are the riskiest." },
  { q: "How big can the logo be?", a: "Keep it under about a quarter of the code's width at error correction level M. Our generator uses 22%." },
  { q: "Does the logo appear in the SVG file?", a: "Yes. The PNG and the SVG both include your colors, frame, shapes and logo." },
  { q: "What is the smallest size I should print?", a: "2 cm wide for close-up scanning. For longer distances, divide the distance by 10." },
]

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "QR Code Design: Colors, Logos and What Affects Scanning",
  description: DESCRIPTION,
  datePublished: "2026-10-23",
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

export default function ArticleQrCodeDesignPrinciplesColorsLogosAndWhatAffectsScan() {
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f7fafc", minHeight: "100vh", color: "#181c1e" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />

      <div style={{ background: "linear-gradient(160deg,#08122a 0%,#0c1e45 55%,#08122a 100%)", color: "#fff", padding: "56px 20px 44px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", background: "rgba(22,163,74,0.15)", border: "1px solid rgba(22,163,74,0.3)", borderRadius: 2, padding: "4px 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#4ade80", marginBottom: 20 }}>DESIGN GUIDE</div>
          <h1 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.12, margin: "0 0 18px" }}>QR Code Design: Colors, Logos and What Affects Scanning</h1>
          <p className="aeo-capsule" style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", lineHeight: 1.65, margin: "0 0 24px" }}>A QR code can carry your colors and logo and still scan, if you keep four things: a dark code on a light background, a logo no wider than about a quarter of the code, an empty margin on every side, and a print size that suits the distance. Then test the finished print with real phones.</p>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Updated December 24, 2026 · George Smith</div>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32, paddingBottom: 24, borderBottom: "1px solid rgba(74,85,104,0.1)" }}>
          <Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} />
          <div><span style={{ fontSize: 14, fontWeight: 600, color: "#181c1e" }}>George Smith</span><span style={{ fontSize: 13, color: "#718096" }}> — Founder, Klickify Agency</span></div>
        </div>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Color: dark code, light background</h2>
          <p style={pStyle}>A camera has to separate the squares from the background, often in poor light. Contrast can be measured: black on white is 21:1, the highest ratio possible. These are the code colors in our generator on a white background, calculated with the <a href="https://www.w3.org/TR/WCAG22/#dfn-contrast-ratio" target="_blank" rel="noopener noreferrer" style={aStyle}>WCAG contrast formula</a>:</p>
          <div style={{ overflowX: "auto", background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", marginBottom: 16 }}>
            <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 300 }}>
              <thead>
                <tr>
                  <th scope="col" style={thStyle}>Color</th>
                  <th scope="col" style={thStyle}>Contrast on white</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Near-black (#181c1e)</th>
                  <td style={tdStyle}>17.2:1</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Blue (#0058c3)</th>
                  <td style={tdStyle}>6.6:1</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Purple (#7c3aed)</th>
                  <td style={tdStyle}>5.7:1</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Red (#dc2626)</th>
                  <td style={tdStyle}>4.8:1</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Orange (#ea580c)</th>
                  <td style={tdStyle}>3.6:1</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Green (#16a34a)</th>
                  <td style={tdStyle}>3.3:1</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={pStyle}>WCAG was written for people reading text, not for scanners, so its limits are not a pass mark for QR codes. Use the ratio to compare options: for a dim restaurant or a sign in the sun, near-black or blue is a safer choice than orange or green. The generator warns you when a pair falls below 3:1.</p>
          <p style={pStyle}>Avoid reversed codes, with light squares on a dark background. Some readers handle them and some do not, and you cannot know which one your customer has.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Logo: measure its width, not its area</h2>
          <p style={pStyle}>A logo hides part of the data, and error correction has to rebuild it. In our <Link href="/blog/qr-code-scan-test-logo-size-blur-contrast" style={aStyle}>scan test</Link>, codes at level M read every time with a round logo between 14% and 30% of the code&apos;s width. At 35%, only 38% of them did. That test used one decoder on computer images, not phones and paper, so treat it as an upper limit.</p>
          <p style={pStyle}>Our generator places the logo in the center at 22% of the width, which is about 5% of the area (0.22 × 0.22). Never cover the three corner squares. The phone uses them to find the code, and <a href="https://www.qrcode.com/en/about/error_correction.html" target="_blank" rel="noopener noreferrer" style={aStyle}>error correction</a> does not repair them.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Margin: four empty modules</h2>
          <p style={pStyle}>A QR code needs an <a href="https://www.qrcode.com/en/howto/code.html" target="_blank" rel="noopener noreferrer" style={aStyle}>empty margin four modules wide</a> on every side. Our PNG and SVG files include it, so do not crop the file. Keep text, borders and photos outside that margin. If your background is a photo, put the code on a plain white panel first.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Shapes and frames</h2>
          <p style={pStyle}>Dots and rounded squares cover less of each module than plain squares do, so they leave the camera less to work with. They are fine on a large, clean print. For small codes, or for rough material such as cardboard and fabric, use plain squares. A frame with a few words, such as &quot;Scan for the menu&quot;, does more good than decoration, because it tells people what they will get. Our frame says only &quot;SCAN ME&quot;, so print your own words next to the code.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Size: distance divided by 10</h2>
          <p style={pStyle}>For a poster read from 2 meters, make the code about 20 cm wide. For something held in the hand, do not go below 2 cm. Short content helps too, because it needs fewer squares. See the <Link href="/blog/qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor" style={aStyle}>size guide</Link> for more cases.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Test the print, not the screen</h2>
          <ol style={{ ...listStyle, listStyleType: "decimal" }}>
            <li style={{ marginBottom: 8 }}>Print one copy at the final size, on the final material.</li>
            <li style={{ marginBottom: 8 }}>Scan it from the distance people will really use, with two or three different phones.</li>
            <li style={{ marginBottom: 8 }}>Try it in the light of the place where it will hang, including glare on glossy surfaces.</li>
            <li style={{ marginBottom: 8 }}>If one phone hesitates, make the code larger, darker or plainer before you print the rest.</li>
          </ol>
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
          <h2 style={{ fontSize: "clamp(18px,3vw,26px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 10px" }}>Design your code</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", margin: "0 0 24px" }}>Colors, frames, shapes and a logo. Free, no account.</p>
          <Link href="/" style={{ display: "inline-block", padding: "13px 32px", background: "linear-gradient(135deg,#0058c3,#0070f3)", color: "#fff", borderRadius: 4, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>Create a Free QR Code</Link>
        </div>

        <div style={{ borderTop: "1px solid rgba(74,85,104,0.09)", paddingTop: 32 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#718096", marginBottom: 16 }}>RELATED ARTICLES</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Link href="/blog/qr-code-scan-test-logo-size-blur-contrast" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>What Breaks a QR Scan: Lab Results on Logos, Size and Blur</Link>
            <Link href="/blog/qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>QR Code Size Guide</Link>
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
