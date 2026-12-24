import AuthorBox from "@/components/blog/AuthorBox";
import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Free QR Code for a Restaurant Menu, No Watermark",
  description: "Make a free menu QR code with no watermark and no account. When a static code is enough, when to use a dynamic one, and how to update a PDF menu.",
  alternates: { canonical: "https://trulyfreeqr.com/blog/qr-code-restaurant-menu-free" },
}

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Free QR Code for a Restaurant Menu",
  datePublished: "2026-06-10",
  dateModified: "2026-12-24",
  author: { "@type": "Person", name: "George Smith", url: "https://www.linkedin.com/in/george-smith-832113217/" },
  publisher: { "@type": "Organization", name: "Truly Free QR", url: "https://trulyfreeqr.com" },
  mainEntityOfPage: "https://trulyfreeqr.com/blog/qr-code-restaurant-menu-free",
}

// One source for both the visible FAQ and its structured data.
const FAQS = [
  { q: "What free QR generator without a watermark can I use for a menu?", a: "Truly Free QR makes menu codes with no watermark, no account and no payment. You can download a PNG or an SVG, with your colors and logo." },
  { q: "Do I need a new code when the menu changes?", a: "Not if the address stays the same. Update your page or Google Doc, or upload a new version of the PDF through Manage versions in Google Drive. If the address changes, edit the link of a dynamic code." },
  { q: "Can I see how many people scan the menu?", a: "Yes, with a dynamic code. The dashboard shows total and unique scans, the share from phones, the top countries and the last 24 hours. Static codes are not counted." },
  { q: "What happens if I clear my browser data?", a: "You can no longer edit your dynamic codes. The printed codes keep opening their last link. There are no accounts, so we cannot restore access." },
  { q: "Can guests order and pay with this code?", a: "Only if the link opens an ordering page from another service. Truly Free QR makes the code. It does not take orders or payments." },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
}

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: "https://trulyfreeqr.com/blog/qr-code-restaurant-menu-free",
  speakable: { "@type": "SpeakableSpecification", cssSelector: [".aeo-capsule", ".aeo-answer"] },
}

const pStyle = { fontSize: 15, color: "#4a5568", lineHeight: 1.75, margin: "0 0 16px", overflowWrap: "anywhere" } as const
const h2Style = { fontSize: "clamp(19px,2.5vw,24px)", fontWeight: 700, letterSpacing: "-0.02em", margin: "0 0 16px", color: "#181c1e" } as const
const cardStyle = { background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", padding: "18px 22px", marginBottom: 10 } as const
const linkStyle = { color: "#0058c3", fontWeight: 600 } as const

export default function ArticleQRRestaurantMenuFree() {
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f7fafc", minHeight: "100vh", color: "#181c1e" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />

      <div style={{ background: "linear-gradient(160deg,#08122a 0%,#0c1e45 55%,#08122a 100%)", color: "#fff", padding: "56px 20px 44px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", background: "rgba(0,88,195,0.18)", border: "1px solid rgba(0,88,195,0.35)", borderRadius: 2, padding: "4px 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#93c5fd", marginBottom: 20 }}>RESTAURANTS</div>
          <h1 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.12, margin: "0 0 18px" }}>Free QR Code for a Restaurant Menu</h1>
          <p className="aeo-capsule" style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", lineHeight: 1.65, margin: "0 0 24px" }}>You can use Truly Free QR to make a restaurant menu QR code with no watermark, no account and no payment. If your menu lives at a permanent address, such as yourrestaurant.com/menu, a static code is enough. If the address may change, make the code dynamic: you can edit its link later, but only from the browser where you created it.</p>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Updated December 24, 2026 · By George Smith</div>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px", paddingBottom: "24px", borderBottom: "1px solid rgba(74,85,104,0.1)" }}><Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} /><div><span style={{ fontSize: "14px", fontWeight: 600, color: "#181c1e", letterSpacing: "-0.01em" }}>George Smith</span><span style={{ fontSize: "13px", color: "#718096", letterSpacing: "-0.01em" }}> — Founder, Klickify Agency</span></div></div>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Do you need a dynamic code?</h2>
          <p style={pStyle}>For many restaurants, no. A static code that opens your own /menu page never needs editing: you change the page, and every table shows the new menu. It also works without our service.</p>
          <p style={pStyle}>Choose a dynamic code if you do not have a website, if you may switch from a PDF to a web page, or if you want to see how many people scan. Many generators give dynamic codes a trial of about 14 days and then deactivate them unless you pay, often $111 to $180 a year. Ours do not expire, but read the terms of any tool before you print.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Where to put the menu</h2>
          <div style={cardStyle}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#181c1e", margin: "0 0 8px" }}>A page on your website</h3>
            <p style={{ fontSize: 13, color: "#4a5568", lineHeight: 1.65, margin: 0 }}>The best option. It loads quickly, is easy to read on a phone and keeps the same address. Text on a page is also easier to resize than a PDF.</p>
          </div>
          <div style={cardStyle}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#181c1e", margin: "0 0 8px" }}>A Google Doc</h3>
            <p style={{ fontSize: 13, color: "#4a5568", lineHeight: 1.65, margin: 0 }}>Good for daily specials. Set sharing so anyone with the link can view it. Edits appear at the same address.</p>
          </div>
          <div style={cardStyle}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#181c1e", margin: "0 0 8px" }}>A PDF in Google Drive</h3>
            <p style={{ fontSize: 13, color: "#4a5568", lineHeight: 1.65, margin: 0 }}>Do not upload a second file to replace the first, because it gets its own link. Open the file&apos;s menu, choose File information, then Manage versions, and upload the new version there.</p>
          </div>
          <div style={cardStyle}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#181c1e", margin: "0 0 8px" }}>A PDF uploaded here</h3>
            <p style={{ fontSize: 13, color: "#4a5568", lineHeight: 1.65, margin: 0 }}>Choose the PDF tab and upload a file of up to 20 MB. It is stored on our server. For a new menu, make the code dynamic so you can change its link.</p>
          </div>
          <p style={pStyle}>Google explains the steps in <a href="https://support.google.com/drive/answer/2409045?hl=en" target="_blank" rel="noopener noreferrer" style={linkStyle}>its help page on file versions</a>.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Make and print it</h2>
          <ol style={{ margin: "0 0 16px", paddingLeft: 22, listStyle: "decimal" }}>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Open the menu link in a private window first. If it asks you to sign in, your guests will see the same thing.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Paste the link in the <Link href="/" style={linkStyle}>generator</Link>. The preview appears as you type.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Choose dark colors on a light background, and add your logo if you want one.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>For an editable link, click <strong>Make Dynamic (Free)</strong> now, before downloading.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Download the SVG for a print shop, or the PNG (1100 x 1100 px) for your own printer.</li>
            <li style={{ ...pStyle, margin: "0 0 8px" }}>Test one table before you print them all.</li>
          </ol>
          <p style={pStyle}>For a menu held in the hand, print the code about 3 cm wide. For a table tent read from 50 cm, use 5 cm. That is the <Link href="/blog/qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor" style={linkStyle}>scan distance divided by 10</Link>. Matte paper avoids the glare that shiny laminate can give under lamps.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Keep a few printed menus</h2>
          <p style={pStyle}>In the <a href="https://go.restaurant.org/rs/078-ZLA-461/images/NatRestAssoc_TechLandscapeReport_2024.pdf" target="_blank" rel="noopener noreferrer" style={linkStyle}>National Restaurant Association&apos;s 2024 technology report</a>, 59% of table-service customers said they would open a menu with a QR code. That leaves many who may prefer paper. Baby boomers were the least likely to say they would use one.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Check the tables</h2>
          <p style={pStyle}>Someone can place a sticker with another code over yours. Safe-Scan checks the link when you create or edit a dynamic code, but it cannot see a sticker. Look at the codes when you clean the tables, and print your web address beside them so guests know what to expect. Read more about <Link href="/blog/qr-code-phishing-protection" style={linkStyle}>QR code phishing</Link>.</p>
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
          <h2 style={{ fontSize: "clamp(18px,3vw,26px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 10px" }}>Make your menu code</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", margin: "0 0 24px" }}>Free, no account, no watermark. Designed to be funded by advertising, not subscriptions.</p>
          <Link href="/" style={{ display: "inline-block", padding: "13px 32px", background: "linear-gradient(135deg,#0058c3,#0070f3)", color: "#fff", borderRadius: 4, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>Create a Free Menu QR Code</Link>
        </div>

        <div style={{ borderTop: "1px solid rgba(74,85,104,0.09)", paddingTop: 32 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#718096", marginBottom: 16 }}>RELATED ARTICLES</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Link href="/blog/codigo-qr-menu-restaurante" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Código QR para menú de restaurante (español)</Link>
            <Link href="/blog/dynamic-vs-static-qr-codes" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Dynamic vs Static QR Codes</Link>
            <Link href="/blog/qr-code-wifi-password-free" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>QR Code for a WiFi Password</Link>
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
