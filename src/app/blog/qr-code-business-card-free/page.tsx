import AuthorBox from "@/components/blog/AuthorBox";
import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"

const TITLE = "QR Code for Business Cards: vCard or Link? (Free)"
const DESCRIPTION = "Put a free QR code on your business card. When to use a vCard that saves your contact, when to use an editable link, what size to print, and how to test it."
const PAGE_URL = "https://trulyfreeqr.com/blog/qr-code-business-card-free"

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, type: "article" },
}

const FAQS = [
  { q: "Can I make a vCard QR code here?", a: "Yes. Choose the vCard type and fill in your details. It is free, needs no account, and the contact is stored in the code itself." },
  { q: "Can I edit a vCard code after printing?", a: "No. The details are inside the pattern. If you expect changes, use a dynamic link to a contact page instead." },
  { q: "How big should the code be on a card?", a: "At least 2 cm wide for close-up scanning, plus the white margin around it. A vCard with many fields needs more space than a short link." },
  { q: "Can I link to WhatsApp?", a: "Not with a dynamic code that uses a wa.me address, because our link check refuses shortened links. A static code can hold it, but you cannot edit it later." },
  { q: "Can I see how many people scanned my card?", a: "Yes, with a dynamic code: total and unique scans, mobile share, countries and the last 24 hours. A vCard code cannot be counted." },
]

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "QR Code for Business Cards: vCard or Link?",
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
const listStyle = { fontSize: 15, color: "#4a5568", lineHeight: 1.7, margin: "0 0 16px", paddingLeft: 22 } as const
const cardStyle = { background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", padding: "18px 22px", marginBottom: 10 } as const
const thStyle = { textAlign: "left", fontSize: 12, fontWeight: 700, color: "#181c1e", padding: "10px 12px", borderBottom: "2px solid rgba(74,85,104,0.15)", verticalAlign: "bottom" } as const
const tdStyle = { fontSize: 13, color: "#4a5568", lineHeight: 1.5, padding: "10px 12px", borderBottom: "1px solid rgba(74,85,104,0.09)", verticalAlign: "top" } as const

export default function ArticleQrCodeBusinessCardFree() {
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f7fafc", minHeight: "100vh", color: "#181c1e" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />

      <div style={{ background: "linear-gradient(160deg,#08122a 0%,#0c1e45 55%,#08122a 100%)", color: "#fff", padding: "56px 20px 44px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", background: "rgba(22,163,74,0.15)", border: "1px solid rgba(22,163,74,0.3)", borderRadius: 2, padding: "4px 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#4ade80", marginBottom: 20 }}>BUSINESS CARDS</div>
          <h1 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.12, margin: "0 0 18px" }}>QR Code for Business Cards: vCard or Link?</h1>
          <p className="aeo-capsule" style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", lineHeight: 1.65, margin: "0 0 24px" }}>For a business card you have two free options, neither of which needs an account. A vCard code saves your contact details to the phone and works offline, but it is static, so it cannot be changed after printing. A dynamic link code opens a page and can be edited later, but only from the browser where you made it.</p>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Updated December 24, 2026 · George Smith</div>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32, paddingBottom: 24, borderBottom: "1px solid rgba(74,85,104,0.1)" }}>
          <Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} />
          <div><span style={{ fontSize: 14, fontWeight: 600, color: "#181c1e" }}>George Smith</span><span style={{ fontSize: 13, color: "#718096" }}> — Founder, Klickify Agency</span></div>
        </div>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Which one to choose</h2>
          <div style={{ overflowX: "auto", background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", marginBottom: 16 }}>
            <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 320 }}>
              <thead>
                <tr>
                  <th scope="col" style={thStyle}></th>
                  <th scope="col" style={thStyle}>vCard code</th>
                  <th scope="col" style={thStyle}>Dynamic link code</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>What the person gets</th>
                  <td style={tdStyle}>A prompt to save your contact</td>
                  <td style={tdStyle}>Your page, profile or booking link</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Works without internet</th>
                  <td style={tdStyle}>Yes</td>
                  <td style={tdStyle}>No</td>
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
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Best when</th>
                  <td style={tdStyle}>Your phone and email will not change</td>
                  <td style={tdStyle}>Your job, site or links may change</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={pStyle}>If you have your own website, there is a third choice: a static code to a contact page on it. You update the page whenever you like, and nothing depends on a QR service.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>What to put in a vCard</h2>
          <p style={pStyle}>The <Link href="/vcard-qr-code-generator" style={aStyle}>vCard generator</Link> has fields for first name, last name, company, phone, email, website and address. Only the first name is required. Fill in what a new contact needs and stop there: every extra field adds characters, and more characters mean smaller squares in the same space.</p>
          <p style={pStyle}>A link code avoids that problem. The dynamic short link is always 35 characters, which gives a pattern 29 squares wide. At 2 cm, each square is about 0.7 mm (20 ÷ 29).</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Make it and place it on the card</h2>
          <ol style={{ ...listStyle, listStyleType: "decimal" }}>
            <li style={{ marginBottom: 8 }}>Choose vCard, or URL for a link, in the <Link href="/" style={aStyle}>generator</Link>. For a LinkedIn profile, use your public address.</li>
            <li style={{ marginBottom: 8 }}>Pick a dark color on a light background.</li>
            <li style={{ marginBottom: 8 }}>For a link, click Make Dynamic (Free) before you download.</li>
            <li style={{ marginBottom: 8 }}>Download the SVG. It stays sharp at any size, and it includes your colors and logo.</li>
            <li style={{ marginBottom: 8 }}>Print it at least 2 cm wide, with nothing touching the white margin around it.</li>
            <li style={{ marginBottom: 8 }}>Say what it does: &quot;Save my contact&quot; or &quot;See my work&quot;.</li>
            <li style={{ marginBottom: 8 }}>Ask the printer for one proof, and scan it with two or three phones, under a lamp as well as in daylight. Glossy finishes can reflect light.</li>
          </ol>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Accountants, insurance agents and other advisers</h2>
          <p style={pStyle}>If your card leads to a page where clients send personal or financial details, the code itself protects nothing. It only opens an address. Link to the secure portal your firm already uses, not to a general form, and never put private data inside a code: anyone who scans it can read it.</p>
          <p style={pStyle}>A booking page is often the more useful link. Check that it opens without a login on someone else&apos;s phone.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>If your details change</h2>
          <p style={pStyle}>With a dynamic code, open <Link href="/dashboard" style={aStyle}>My QR Codes</Link> in the same browser, click Edit and paste the new address. If you clear that browser&apos;s data, you lose the ability to edit, although the cards keep opening the last page. With a vCard, you need new cards.</p>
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
          <h2 style={{ fontSize: "clamp(18px,3vw,26px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 10px" }}>Make the code for your card</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", margin: "0 0 24px" }}>vCard or link, free, with no account.</p>
          <Link href="/" style={{ display: "inline-block", padding: "13px 32px", background: "linear-gradient(135deg,#0058c3,#0070f3)", color: "#fff", borderRadius: 4, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>Create a Free QR Code</Link>
        </div>

        <div style={{ borderTop: "1px solid rgba(74,85,104,0.09)", paddingTop: 32 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#718096", marginBottom: 16 }}>RELATED ARTICLES</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Link href="/blog/qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>QR Code Size Guide</Link>
            <Link href="/blog/dynamic-vs-static-qr-codes" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Dynamic vs Static QR Codes: How Each One Works</Link>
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
