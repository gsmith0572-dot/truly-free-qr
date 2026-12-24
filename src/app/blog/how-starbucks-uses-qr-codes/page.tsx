import AuthorBox from "@/components/blog/AuthorBox";
import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"

const TITLE = "How Starbucks Uses QR Codes: App Payments and Rewards"
const DESCRIPTION = "What the code in the Starbucks app does, whether Starbucks calls it a QR code or a barcode, how many members it has, and what a small shop can copy."
const PAGE_URL = "https://trulyfreeqr.com/blog/how-starbucks-uses-qr-codes"

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, type: "article" },
}

const FAQS = [
  { q: "Does Starbucks use a QR code or a barcode?", a: "Starbucks uses both words. Its US Rewards terms say \"member barcode\", and its UK app page says \"QR/Barcode\". In both cases it is a personal code in the app that store staff scan." },
  { q: "Can I scan the Starbucks app and pay with cash?", a: "Yes. The US Rewards terms list scanning your member barcode in the app and then paying with cash, a credit or debit card, or a mobile wallet as a way to earn Stars." },
  { q: "How many active members does Starbucks Rewards have?", a: "Starbucks reported 36.0 million US members active in the last 90 days for the fourth quarter of fiscal 2026, up from 34.2 million a year earlier." },
  { q: "Can a coffee shop make its own version with a free QR code?", a: "Only the link part. A QR code can open a loyalty sign-up page, a menu or a feedback form. Taking payments or keeping points needs a payment or loyalty service behind that page." },
]

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How Starbucks Uses QR Codes: App Payments and Rewards",
  description: DESCRIPTION,
  datePublished: "2026-05-04",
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

export default function ArticleHowStarbucksUsesQrCodes() {
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f7fafc", minHeight: "100vh", color: "#181c1e" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />

      <div style={{ background: "linear-gradient(160deg,#08122a 0%,#0c1e45 55%,#08122a 100%)", color: "#fff", padding: "56px 20px 44px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", background: "rgba(22,163,74,0.15)", border: "1px solid rgba(22,163,74,0.3)", borderRadius: 2, padding: "4px 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#4ade80", marginBottom: 20 }}>BRAND FACT CHECK</div>
          <h1 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.12, margin: "0 0 18px" }}>How Starbucks Uses QR Codes: App Payments and Rewards</h1>
          <p className="aeo-capsule" style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", lineHeight: 1.65, margin: "0 0 24px" }}>Starbucks puts a scannable code in its app. The barista scans it to identify you as a Rewards member and, if you choose, to charge your stored Starbucks Card or linked payment method. Starbucks&apos; US terms call it a &quot;member barcode&quot;, while its UK site says &quot;QR/Barcode&quot;. It is a personal code for the register, not a public QR code that opens a web page.</p>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Updated December 24, 2026 · George Smith</div>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32, paddingBottom: 24, borderBottom: "1px solid rgba(74,85,104,0.1)" }}>
          <Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} />
          <div><span style={{ fontSize: 14, fontWeight: 600, color: "#181c1e" }}>George Smith</span><span style={{ fontSize: 13, color: "#718096" }}> — Founder, Klickify Agency</span></div>
        </div>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>What the app code is, and what it is not</h2>
          <p style={pStyle}>People often describe this as &quot;the Starbucks QR code&quot;. Starbucks&apos; own wording is more careful, so here is what its pages say.</p>
          <div style={{ overflowX: "auto", background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", marginBottom: 16 }}>
            <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 320 }}>
              <thead>
                <tr>
                  <th scope="col" style={thStyle}>Question</th>
                  <th scope="col" style={thStyle}>What Starbucks says</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Is it a QR code?</th>
                  <td style={tdStyle}>The <a href="https://www.starbucks.com/terms/rewards" target="_blank" rel="noopener noreferrer" style={aStyle}>US Rewards terms</a> say &quot;member barcode&quot;. The <a href="https://www.starbucks.co.uk/coffeehouse/mobile-apps" target="_blank" rel="noopener noreferrer" style={aStyle}>UK app page</a> says &quot;scan your QR/Barcode in store before you pay&quot;.</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Does scanning always pay?</th>
                  <td style={tdStyle}>No. You can pay in the app, or scan the member barcode and then pay with cash, a credit or debit card, or a mobile wallet.</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Does it earn Stars?</th>
                  <td style={tdStyle}>Yes, on qualifying purchases at participating US stores. Some stores give Stars only when you pay with a Starbucks Card.</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>What else is it for?</th>
                  <td style={tdStyle}>Redeeming a Birthday Reward, and some personal offers.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={pStyle}>The practical difference matters. A QR code on a poster holds the same link for everyone and opens in your camera. The code in the Starbucks app belongs to your account and is meant for the store&apos;s scanner.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>How paying and earning work</h2>
          <p style={pStyle}>According to the US terms, there are three everyday ways to earn Stars in a store:</p>
          <ol style={{ ...listStyle, listStyleType: "decimal" }}>
            <li style={{ marginBottom: 8 }}>Pay with a digital or physical Starbucks Card in the app.</li>
            <li style={{ marginBottom: 8 }}>Pay with a card or mobile wallet that you linked to your account.</li>
            <li style={{ marginBottom: 8 }}>Scan the member barcode, then pay separately with cash, a card or a mobile wallet.</li>
          </ol>
          <p style={pStyle}>The first two put payment and loyalty into one scan. The third needs a scan and a payment. In the US, the <a href="https://www.starbucks.com/terms/rewards" target="_blank" rel="noopener noreferrer" style={aStyle}>current terms</a> give 1 Star per dollar at Green level, 1.2 at Gold and 1.7 at Reserve.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>How many people use it</h2>
          <p style={pStyle}>Starbucks publishes these figures in its <a href="https://s203.q4cdn.com/326826266/files/content_files/FY26-Q4-Digital-IR-Dashboard.pdf" target="_blank" rel="noopener noreferrer" style={aStyle}>loyalty and mobile dashboard</a>, updated October 2, 2026 with data to September 27, 2026. They cover the US only.</p>
          <div style={{ overflowX: "auto", background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", marginBottom: 16 }}>
            <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 320 }}>
              <thead>
                <tr>
                  <th scope="col" style={thStyle}>Measure</th>
                  <th scope="col" style={thStyle}>Q4 fiscal 2025</th>
                  <th scope="col" style={thStyle}>Q4 fiscal 2026</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Rewards members active in the last 90 days</th>
                  <td style={tdStyle}>34.2 million</td>
                  <td style={tdStyle}>36.0 million</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Share of spending from Rewards members (company-operated stores)</th>
                  <td style={tdStyle}>58%</td>
                  <td style={tdStyle}>59%</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Mobile orders as a share of transactions (company-operated stores)</th>
                  <td style={tdStyle}>31%</td>
                  <td style={tdStyle}>33%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={pStyle}>That is about 5% more active members in a year (36.0 ÷ 34.2 = 1.05). None of these figures counts scans. Starbucks does not say in the dashboard how many purchases start with the code, so we cannot tell you.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>What about gift cards?</h2>
          <p style={pStyle}>Starbucks sells digital gift cards, called eGifts, at <a href="https://www.starbucks.com/gift" target="_blank" rel="noopener noreferrer" style={aStyle}>starbucks.com/gift</a>. The Rewards terms say you can add one to your account with its 16-digit number and security code. We found no Starbucks page saying that eGifts are delivered as QR codes, so treat that claim with caution when you see it elsewhere.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>What a small coffee shop can copy</h2>
          <p style={pStyle}>You cannot copy the app with a QR code generator. The useful part of the idea is smaller: put the next step where people already are.</p>
          <ul style={{ ...listStyle, listStyleType: "disc" }}>
            <li style={{ marginBottom: 8 }}><strong>Loyalty sign-up at the counter.</strong> Link a code to the sign-up page of the loyalty tool you use. The QR code only opens the page; the tool keeps the points.</li>
            <li style={{ marginBottom: 8 }}><strong>The menu.</strong> If the web address stays the same when the menu changes, a static code is enough. If the address may change, use a <Link href="/blog/dynamic-vs-static-qr-codes" style={aStyle}>dynamic code</Link>.</li>
            <li style={{ marginBottom: 8 }}><strong>Reviews.</strong> Google Business Profile already offers <a href="https://support.google.com/business/answer/16816815" target="_blank" rel="noopener noreferrer" style={aStyle}>its own review link and QR code</a>, so start there. Google makes the QR code only in a computer browser.</li>
          </ul>
          <p style={pStyle}>One code per purpose keeps the counts readable. For sizes and placement, see our guide to <Link href="/blog/qr-code-restaurant-menu-free" style={aStyle}>QR codes for menus</Link>.</p>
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
          <h2 style={{ fontSize: "clamp(18px,3vw,26px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 10px" }}>Make a QR code for your shop</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", margin: "0 0 24px" }}>Free, no account. Link to a menu, a sign-up page or a form.</p>
          <Link href="/" style={{ display: "inline-block", padding: "13px 32px", background: "linear-gradient(135deg,#0058c3,#0070f3)", color: "#fff", borderRadius: 4, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>Create a Free QR Code</Link>
        </div>

        <div style={{ borderTop: "1px solid rgba(74,85,104,0.09)", paddingTop: 32 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#718096", marginBottom: 16 }}>RELATED ARTICLES</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Link href="/blog/how-brands-use-qr-codes" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>How Big Brands Use QR Codes: What Is Confirmed</Link>
            <Link href="/blog/qr-code-restaurant-menu-free" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>QR Codes for Restaurant Menus</Link>
            <Link href="/blog/dynamic-vs-static-qr-codes" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Dynamic vs Static QR Codes: How Each One Works</Link>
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
