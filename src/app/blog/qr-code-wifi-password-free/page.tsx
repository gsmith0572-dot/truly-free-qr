import AuthorBox from "@/components/blog/AuthorBox";
import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "QR Code for a WiFi Password: Free, Made in Your Browser",
  description: "Make a free WiFi QR code. The password stays in your browser, no account needed. How it works, what to select and what to do if it does not connect.",
  alternates: { canonical: "https://trulyfreeqr.com/blog/qr-code-wifi-password-free" },
}

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "QR Code for a WiFi Password",
  datePublished: "2026-06-10",
  dateModified: "2026-12-24",
  author: { "@type": "Person", name: "George Smith", url: "https://www.linkedin.com/in/george-smith-832113217/" },
  publisher: { "@type": "Organization", name: "Truly Free QR", url: "https://trulyfreeqr.com" },
  mainEntityOfPage: "https://trulyfreeqr.com/blog/qr-code-wifi-password-free",
}

// One source for both the visible FAQ and its structured data.
const FAQS = [
  { q: "Can I change the password without printing a new code?", a: "No. The password is part of the image. When you change it, make and print a new code. A dynamic code cannot help here, because it can only open a web address." },
  { q: "Is my WiFi password sent to Truly Free QR?", a: "No. The code is built in your browser, and WiFi codes are never saved on our server." },
  { q: "Does the WiFi code work if Truly Free QR is offline?", a: "Yes. Once you have downloaded it, the code does not depend on us." },
  { q: "Can I add a logo?", a: "Yes. The logo takes up 22% of the width of the code and is included in the PNG and the SVG. Test the finished code before you print it." },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
}

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: "https://trulyfreeqr.com/blog/qr-code-wifi-password-free",
  speakable: { "@type": "SpeakableSpecification", cssSelector: [".aeo-capsule", ".aeo-answer"] },
}

const pStyle = { fontSize: 15, color: "#4a5568", lineHeight: 1.75, margin: "0 0 16px", overflowWrap: "anywhere" } as const
const h2Style = { fontSize: "clamp(19px,2.5vw,24px)", fontWeight: 700, letterSpacing: "-0.02em", margin: "0 0 16px", color: "#181c1e" } as const
const cardStyle = { background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", padding: "18px 22px", marginBottom: 10 } as const
const linkStyle = { color: "#0058c3", fontWeight: 600 } as const

export default function ArticleQRWifiPasswordFree() {
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f7fafc", minHeight: "100vh", color: "#181c1e" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />

      <div style={{ background: "linear-gradient(160deg,#08122a 0%,#0c1e45 55%,#08122a 100%)", color: "#fff", padding: "56px 20px 44px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", background: "rgba(0,88,195,0.18)", border: "1px solid rgba(0,88,195,0.35)", borderRadius: 2, padding: "4px 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#93c5fd", marginBottom: 20 }}>WIFI</div>
          <h1 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.12, margin: "0 0 18px" }}>QR Code for a WiFi Password</h1>
          <p className="aeo-capsule" style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", lineHeight: 1.65, margin: "0 0 24px" }}>You can make a WiFi QR code free on Truly Free QR with no account. Type the network name and password, choose the security type and download the code. Guests scan it and their phone offers to join the network. WiFi codes are always static: the password is inside the image, so if you change the password you must print a new code.</p>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Updated December 24, 2026 · By George Smith</div>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px", paddingBottom: "24px", borderBottom: "1px solid rgba(74,85,104,0.1)" }}><Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} /><div><span style={{ fontSize: "14px", fontWeight: 600, color: "#181c1e", letterSpacing: "-0.01em" }}>George Smith</span><span style={{ fontSize: "13px", color: "#718096", letterSpacing: "-0.01em" }}> — Founder, Klickify Agency</span></div></div>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Make the code</h2>
          <ol style={{ margin: "0 0 16px", paddingLeft: 22, listStyle: "decimal" }}>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Open the <Link href="/" style={linkStyle}>generator</Link> and choose the <strong>WiFi</strong> tab.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Type the network name (SSID) exactly as it appears on your phone. Capital letters and spaces count.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Type the password. Symbols such as ; , : and \ are fine.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Choose the security type: WPA/WPA2, WEP or None. WPA/WPA2 is already selected.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>The preview draws itself as you type. Scan it from the screen to test it.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Download the SVG for printing or the PNG for a screen.</li>
          </ol>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>What is inside the code</h2>
          <p style={pStyle}>A WiFi code holds a line of text, not a web address. For a network called Cafe with the password latte2026 it looks like this:</p>
          <p style={pStyle}><code style={{ overflowWrap: "anywhere" }}>WIFI:T:WPA;S:Cafe;P:latte2026;;</code></p>
          <p style={pStyle}>T is the security type, S is the network name and P is the password. The format is <a href="https://github.com/zxing/zxing/wiki/Barcode-Contents" target="_blank" rel="noopener noreferrer" style={linkStyle}>documented by the ZXing project</a>. Some symbols need a backslash in front of them, and the generator adds it for you.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Who can read the password</h2>
          <p style={pStyle}>Anyone who can see or photograph the code can read the password, because it is not hidden or encrypted. In a cafe that is the point. In an office or a rental, use a guest network, so visitors do not get the password for your main one.</p>
          <p style={pStyle}>The generator builds WiFi codes in your browser and does not send the password to our server. We also cannot count scans of a WiFi code.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>If it does not connect</h2>
          <ul style={{ margin: "0 0 16px", paddingLeft: 22, listStyle: "disc" }}>
            <li style={{ ...pStyle, margin: "0 0 8px" }}><strong>The phone shows text instead of an offer to join.</strong> Its camera app may not support WiFi codes. Try another phone or type the password.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}><strong>It tries to join and fails.</strong> Check the name and password letter by letter, then check the security type.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}><strong>It worked before.</strong> Someone probably changed the password or the network name. Make a new code.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}><strong>Your network is hidden.</strong> The generator has no option for hidden networks. Those guests need to join by hand.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}><strong>Your router is set to WPA3 only.</strong> There is no separate WPA3 option. Test the code with your own phones before you print it.</li>
          </ul>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Size and placement</h2>
          <p style={pStyle}>Divide the scan distance by 10, with a minimum of 2 cm close up. A card on a table read from 40 cm needs a 4 cm code. A wall sign read from 1 m needs 10 cm. The <Link href="/blog/qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor" style={linkStyle}>size guide</Link> has more examples. Print the network name next to the code so people know what they are joining.</p>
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
          <h2 style={{ fontSize: "clamp(18px,3vw,26px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 10px" }}>Make a WiFi code</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", margin: "0 0 24px" }}>Free, no account. The password stays in your browser.</p>
          <Link href="/" style={{ display: "inline-block", padding: "13px 32px", background: "linear-gradient(135deg,#0058c3,#0070f3)", color: "#fff", borderRadius: 4, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>Create a Free WiFi QR Code</Link>
        </div>

        <div style={{ borderTop: "1px solid rgba(74,85,104,0.09)", paddingTop: 32 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#718096", marginBottom: 16 }}>RELATED ARTICLES</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Link href="/blog/qr-code-generator-events-free" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>QR Codes for Events</Link>
            <Link href="/blog/dynamic-vs-static-qr-codes" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Dynamic vs Static QR Codes</Link>
            <Link href="/blog/qr-code-scan-test-logo-size-blur-contrast" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>What Breaks a QR Scan: Test Results</Link>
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
