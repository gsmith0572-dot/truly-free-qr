import AuthorBox from "@/components/blog/AuthorBox";
import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"

const TITLE = "How Big Brands Use QR Codes: What Is Confirmed"
const DESCRIPTION = "Coca-Cola, McDonald's, Nike and Starbucks: the QR code uses we could confirm in the companies' own words, and the popular claims we could not."
const PAGE_URL = "https://trulyfreeqr.com/blog/how-brands-use-qr-codes"

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, type: "article" },
}

const FAQS = [
  { q: "Did McDonald's put QR codes on its packaging?", a: "Yes. In January 2013 McDonald's announced QR codes on all carry-out bags and fountain beverage cups, starting in the US, to give access to nutrition information." },
  { q: "Did the Coca-Cola Byte can open the Fortnite island?", a: "Not according to Coca-Cola's announcement. It described the Pixel Point island in Fortnite and, separately, an augmented reality game reached by scanning the package." },
  { q: "Does Nike use QR codes?", a: "Nike's SNKRS Scanner app listing says partners scan a QR code generated in the SNKRS app to confirm a reservation. We found no Nike source for QR codes on shoe boxes." },
]

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "How Big Brands Use QR Codes: What Is Confirmed",
  description: DESCRIPTION,
  datePublished: "2026-12-24",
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

export default function ArticleHowBrandsUseQrCodes() {
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f7fafc", minHeight: "100vh", color: "#181c1e" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />

      <div style={{ background: "linear-gradient(160deg,#08122a 0%,#0c1e45 55%,#08122a 100%)", color: "#fff", padding: "56px 20px 44px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", background: "rgba(22,163,74,0.15)", border: "1px solid rgba(22,163,74,0.3)", borderRadius: 2, padding: "4px 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#4ade80", marginBottom: 20 }}>BRAND FACT CHECK</div>
          <h1 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.12, margin: "0 0 18px" }}>How Big Brands Use QR Codes: What Is Confirmed</h1>
          <p className="aeo-capsule" style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", lineHeight: 1.65, margin: "0 0 24px" }}>The brands we checked use QR codes to send people from a package or a phone to one specific thing. McDonald&apos;s printed them on bags and cups in 2013 for nutrition information, Coca-Cola put one on its Y3000 cans in 2023 for a photo filter, and Nike uses one to confirm SNKRS reservations. Many other claims about these brands have no company source, and we list those too.</p>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Updated December 24, 2026 · George Smith</div>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32, paddingBottom: 24, borderBottom: "1px solid rgba(74,85,104,0.1)" }}>
          <Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} />
          <div><span style={{ fontSize: 14, fontWeight: 600, color: "#181c1e" }}>George Smith</span><span style={{ fontSize: 13, color: "#718096" }}> — Founder, Klickify Agency</span></div>
        </div>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>What the companies themselves say</h2>
          <div style={{ overflowX: "auto", background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", marginBottom: 16 }}>
            <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 620 }}>
              <thead>
                <tr>
                  <th scope="col" style={thStyle}>Brand and year</th>
                  <th scope="col" style={thStyle}>What the code or scan did</th>
                  <th scope="col" style={thStyle}>Source</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>McDonald&apos;s, 2013</th>
                  <td style={tdStyle}>QR codes on carry-out bags and fountain drink cups led to nutrition information and facts about the brand</td>
                  <td style={tdStyle}><a href="https://www.globenewswire.com/news-release/2013/01/17/1103976/0/en/McDonald-s-Launches-New-Global-Packaging-Designs.html" target="_blank" rel="noopener noreferrer" style={aStyle}>Press release</a></td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Coca-Cola Starlight, 2022</th>
                  <td style={tdStyle}>Scanning a can or bottle opened an augmented reality concert by Ava Max</td>
                  <td style={tdStyle}><a href="https://investors.coca-colacompany.com/news-events/press-releases/detail/1048/coca-cola-launches-global-innovation-platform-coca-cola-creations" target="_blank" rel="noopener noreferrer" style={aStyle}>Press release</a></td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Coca-Cola Byte, 2022</th>
                  <td style={tdStyle}>Scanning the package through the Creations website opened an augmented reality game</td>
                  <td style={tdStyle}><a href="https://web.archive.org/web/20230116165407/https://www.coca-colacompany.com/news/coca-cola-creations-zero-sugar-byte-launch" target="_blank" rel="noopener noreferrer" style={aStyle}>Release, archived copy</a></td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Coca-Cola Y3000, 2023</th>
                  <td style={tdStyle}>An on-pack QR code opened the Creations Hub, with a photo filter called the Y3000 AI Cam</td>
                  <td style={tdStyle}><a href="https://www.coca-colacompany.com/media-center/coca-cola-creations-imagines-year-3000-futuristic-flavor-ai-powered-experience.html" target="_blank" rel="noopener noreferrer" style={aStyle}>Company page</a></td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Nike SNKRS</th>
                  <td style={tdStyle}>The SNKRS app generates a QR code that store partners scan to confirm a reservation</td>
                  <td style={tdStyle}><a href="https://apps.apple.com/us/app/snkrs-scanner/id6738395932" target="_blank" rel="noopener noreferrer" style={aStyle}>Nike&apos;s App Store listing</a></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>McDonald&apos;s: a plain use, early</h2>
          <p style={pStyle}>On January 17, 2013, McDonald&apos;s announced new packaging for all carry-out bags and fountain drink cups. The launch began that week in the US and was due to continue worldwide through 2013, with the text translated into 18 languages. The code answered a question customers might have while holding the food: what is in it?</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Coca-Cola: the package as a ticket</h2>
          <p style={pStyle}>The Coca-Cola Creations flavors used the package to open something digital. The details are often mixed up. For Byte, the company described two separate things: a Fortnite island called Pixel Point, and an augmented reality game reached by scanning the package. Scanning the can did not open Pixel Point.</p>
          <p style={pStyle}>The wording also matters. The Y3000 page says &quot;on-pack QR code&quot;. The Starlight and Byte announcements only say that you scan the can, bottle or package, so we do not call those QR codes.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Nike and Starbucks: codes for the staff to scan</h2>
          <p style={pStyle}>Not every code is for the customer&apos;s camera. Nike&apos;s SNKRS Scanner is an app for its retail partners. It scans a QR code that the customer&apos;s SNKRS app creates, to show that the customer reserved a product. Starbucks works in a similar direction: the barista scans a code in your app. Starbucks calls it a &quot;member barcode&quot; in the US, as we explain in <Link href="/blog/how-starbucks-uses-qr-codes" style={aStyle}>how Starbucks uses its app code</Link>.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>What we could not confirm</h2>
          <p style={pStyle}>We found these claims on marketing blogs, and some appeared on earlier versions of our own pages. We did not find a company source for them, which does not prove they are false:</p>
          <ul style={{ ...listStyle, listStyleType: "disc" }}>
            <li style={{ marginBottom: 8 }}>That Coca-Cola prints dynamic QR codes on its standard packaging and re-points them from one campaign to the next.</li>
            <li style={{ marginBottom: 8 }}>That Coca-Cola&apos;s 2022 World Cup packaging carried QR codes.</li>
            <li style={{ marginBottom: 8 }}>That McDonald&apos;s uses QR codes on tray liners and receipts to drive app downloads.</li>
            <li style={{ marginBottom: 8 }}>That Nike puts QR codes on shoe boxes, hangtags or Nike By You displays.</li>
            <li style={{ marginBottom: 8 }}>Scan counts or sales results for any of these campaigns.</li>
          </ul>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>What a small business can take from this</h2>
          <p style={pStyle}>In each confirmed case the scan does one job: nutrition facts, a concert, a photo filter, a reserved pair of shoes. You can apply that at any size. Say next to the code what it opens, and link to that exact page instead of your home page.</p>
          <p style={pStyle}>If the page may move after you print, use a <Link href="/blog/free-dynamic-qr-code-generator-no-expiration" style={aStyle}>dynamic code</Link>. If it will not, a static one is enough.</p>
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
            <Link href="/blog/how-starbucks-uses-qr-codes" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>How Starbucks Uses Scannable Codes</Link>
            <Link href="/blog/qr-code-statistics" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>QR Code Statistics</Link>
            <Link href="/blog/qr-code-restaurant-menu-free" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>QR Codes for Restaurant Menus</Link>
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
