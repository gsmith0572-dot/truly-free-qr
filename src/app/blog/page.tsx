import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "QR Code Guides — Truly Free QR Blog",
  description: "Guides on static and dynamic QR codes, print size, logos, phishing protection, and why some free QR codes stop working.",
  alternates: { canonical: "https://trulyfreeqr.com/blog" },
}

const blogListSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Truly Free QR Blog",
  url: "https://trulyfreeqr.com/blog",
  description: "Guides on static and dynamic QR codes, print size, logos, phishing protection, and codes that stop working.",
  publisher: {
    "@type": "Organization",
    name: "Truly Free QR",
    url: "https://trulyfreeqr.com",
  },
}

const POSTS = [
  { slug: "dynamic-vs-static-qr-codes", label: "TECHNICAL GUIDE", labelColor: "#0058c3", title: "Dynamic vs Static QR Codes: How Each One Works", excerpt: "A static QR code holds your data; a dynamic one holds a short link that redirects. What that means for editing, scan counts, code density and reliability.", readTime: "3 min read", date: "Updated December 2026" },
  { slug: "how-to-update-qr-code-without-reprinting", label: "QR CODE GUIDES", labelColor: "#7c3aed", title: "How to Update a QR Code Without Reprinting", excerpt: "A dynamic QR code holds a short link that redirects to your destination, so you can change where it goes without reprinting. The exact flow, and how to check what a printed code really contains.", readTime: "4 min read", date: "Updated December 2026" },
  { slug: "free-dynamic-qr-code-generator-no-expiration", label: "QR CODE GUIDES", labelColor: "#16a34a", title: "How to Make a Free Dynamic QR Code That Does Not Expire", excerpt: "Make a free QR code step by step: paste the link, design it, make it dynamic, then download PNG or SVG. No account, and the code does not expire.", readTime: "4 min read", date: "Updated December 2026" },
  { slug: "qr-code-stopped-working", label: "INDUSTRY PROBLEM", labelColor: "#dc2626", title: "Why Your QR Code Stopped Working, and How to Fix It", excerpt: "Find out why a QR code stopped working: a damaged print, a dead page, or a dynamic link that was turned off. How to check each one and what to do.", readTime: "4 min read", date: "Updated December 2026" },
  { slug: "qr-code-scan-test-logo-size-blur-contrast", label: "TEST RESULTS", labelColor: "#0058c3", title: "What Breaks a QR Scan: Test Results on Logos, Size and Blur", excerpt: "We generated 480 QR codes and ran more than 20,000 decode tests: how big a logo can be, the smallest readable size, and what blur and contrast do.", readTime: "7 min read", date: "Updated December 2026" },
  { slug: "best-free-qr-code-generator", label: "COMPARISON", labelColor: "#0058c3", title: "Best Free QR Code Generator 2026: 5 Tools Compared", excerpt: "Five free QR code generators compared on what matters before you print: static or dynamic, account needed, editing after printing, and download formats.", readTime: "3 min read", date: "Updated December 2026" },
  { slug: "qr-code-phishing-protection", label: "SECURITY", labelColor: "#7c3aed", title: "QR Code Phishing (Quishing): How It Works and What to Check", excerpt: "What quishing is, what the APWG figures do and do not show, how to check a code before you open it, and what a link check cannot catch.", readTime: "3 min read", date: "Updated December 2026" },
  { slug: "how-starbucks-uses-qr-codes", label: "BRAND CASE STUDY", labelColor: "#16a34a", title: "How Starbucks Uses QR Codes: App Payments and Rewards", excerpt: "What the code in the Starbucks app does, whether Starbucks calls it a QR code or a barcode, how many members it has, and what a small shop can copy.", readTime: "3 min read", date: "Updated December 2026" },
  { slug: "how-brands-use-qr-codes", label: "BRAND EXAMPLES", labelColor: "#0058c3", title: "How Big Brands Use QR Codes: What Is Confirmed", excerpt: "Coca-Cola, McDonald's, Nike and Starbucks: the QR code uses we could confirm in the companies' own words, and the popular claims we could not.", readTime: "3 min read", date: "December 2026" },
  { slug: "qr-code-restaurant-menu-free", label: "RESTAURANTS", labelColor: "#ea580c", title: "Free QR Code for a Restaurant Menu, No Watermark", excerpt: "Make a free menu QR code with no watermark and no account. When a static code is enough, when to use a dynamic one, and how to update a PDF menu.", readTime: "3 min read", date: "Updated December 2026" },
  { slug: "qr-code-business-card-free", label: "BUSINESS CARDS", labelColor: "#7c3aed", title: "QR Code for Business Cards: vCard or Link? (Free)", excerpt: "Put a free QR code on your business card. When to use a vCard that saves your contact, when to use an editable link, what size to print, and how to test it.", readTime: "3 min read", date: "Updated December 2026" },
  { slug: "qr-code-product-packaging-free", label: "PRODUCT PACKAGING", labelColor: "#0058c3", title: "QR Code for Product Packaging: Free and Editable", excerpt: "How to choose the link, size and type of QR code for packaging, and why it does not replace the barcode used at checkout.", readTime: "3 min read", date: "Updated December 2026" },
  { slug: "qr-code-real-estate-flyer-free", label: "REAL ESTATE", labelColor: "#7c3aed", title: "QR Code for Real Estate Flyers: Free and Editable", excerpt: "Make a free QR code for a listing flyer or yard sign, change the link when the home sells, and print it at a size people can scan.", readTime: "3 min read", date: "Updated December 2026" },
  { slug: "qr-code-generator-events-free", label: "EVENTS", labelColor: "#ea580c", title: "Free QR Code Generator for Events: What to Make and How", excerpt: "Which event QR codes should be static and which should be dynamic, how big to print them, and how to change a link on the day. Free, no account.", readTime: "3 min read", date: "Updated December 2026" },
  { slug: "qr-code-wifi-password-free", label: "WIFI", labelColor: "#16a34a", title: "QR Code for a WiFi Password: Free, Made in Your Browser", excerpt: "Make a free WiFi QR code. The password stays in your browser, no account needed. How it works, what to select and what to do if it does not connect.", readTime: "3 min read", date: "Updated December 2026" },
  { slug: "qr-code-analytics-free", label: "ANALYTICS", labelColor: "#16a34a", title: "Free QR Code Analytics: What You Can and Cannot Measure", excerpt: "See total and unique scans, mobile share, countries and the last 24 hours for free on dynamic QR codes. What the numbers mean and how to compare two flyers.", readTime: "3 min read", date: "Updated December 2026" },
  { slug: "qr-code-alternatives-bitly-free", label: "HONEST COMPARISON", labelColor: "#dc2626", title: "Free Alternatives to Bitly for QR Codes", excerpt: "Bitly's free plan includes 2 QR codes a month and no destination changes. Which free tools do more, when Bitly is still the better choice, and how to switch.", readTime: "3 min read", date: "Updated December 2026" },
  { slug: "qr-code-statistics", label: "MARKET RESEARCH", labelColor: "#16a34a", title: "QR Code Statistics for 2026: Only Numbers With a Source", excerpt: "QR code figures we could trace to a named survey, report or regulator: use in the U.S., restaurant menus, India, retail barcodes and phishing.", readTime: "3 min read", date: "Updated December 2026" },
  { slug: "qr-codes-for-home-services-plumbers-electricians-and-contrac", label: "HOW-TO GUIDE", labelColor: "#16a34a", title: "QR Codes for Plumbers, Electricians and Contractors", excerpt: "Which QR codes help a home service business, where to put them, how big to print them, and when Google's own review code is enough.", readTime: "3 min read", date: "Updated December 2026" },
  { slug: "qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor", label: "QR CODE GUIDES", labelColor: "#0058c3", title: "QR Code Size Guide: Minimum Size for Print, Fabric, and Outdoor Signage", excerpt: "How big should a QR code be? The 2 cm minimum, the 10:1 distance rule, why a long URL needs a bigger code, and how to print and proof it.", readTime: "6 min read", date: "Updated December 2026" },
  { slug: "qr-code-for-churches-nonprofits", label: "NONPROFITS & CHURCHES", labelColor: "#16a34a", title: "Free QR Codes for Churches and Nonprofits", excerpt: "Free QR codes for giving pages, bulletins, sign-ups and livestreams. When one printed code can serve every week, who can edit it, and how to protect donors.", readTime: "3 min read", date: "Updated December 2026" },
  { slug: "codigo-qr-menu-restaurante", label: "GUÍA EN ESPAÑOL", labelColor: "#ea580c", title: "Código QR para el Menú de un Restaurante, Gratis", excerpt: "Cómo crear gratis el código QR del menú de tu restaurante, cuándo basta uno estático, cómo cambiar la carta sin reimprimir y a qué tamaño imprimirlo.", readTime: "3 min", date: "Actualizado en diciembre de 2026" },
  { slug: "generador-codigos-qr-gratis", label: "GUÍA EN ESPAÑOL", labelColor: "#16a34a", title: "Generador de Códigos QR Gratis: Comparativa y Pasos", excerpt: "Qué generador de códigos QR gratis elegir según lo que necesitas: códigos estáticos o dinámicos, con o sin cuenta, y cómo crear el tuyo paso a paso.", readTime: "3 min", date: "Actualizado en diciembre de 2026" },
  { slug: "how-qr-codes-work-the-technical-explanation-for-nonengineers", label: "HOW-TO GUIDE", labelColor: "#16a34a", title: "How QR Codes Work: A Plain Explanation", excerpt: "How a QR code stores a link as black and white squares, how a phone reads it at an angle, and why it still works when part of it is dirty. No engineering needed.", readTime: "3 min read", date: "Updated December 2026" },
  { slug: "qr-code-design-principles-colors-logos-and-what-affects-scan", label: "HOW-TO GUIDE", labelColor: "#16a34a", title: "QR Code Design: Colors, Logos and What Affects Scanning", excerpt: "How to style a QR code without breaking it: which colors work, how big a logo can be, how much margin to leave, and how to test the final print.", readTime: "3 min read", date: "Updated December 2026" },
]

export default function BlogIndex() {
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f7fafc", minHeight: "100vh", color: "#181c1e" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListSchema) }} />
      <div style={{ background: "linear-gradient(160deg,#08122a 0%,#0c1e45 55%,#08122a 100%)", color: "#fff", padding: "56px 20px 44px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <h1 style={{ fontSize: "clamp(26px,4vw,40px)", fontWeight: 800, letterSpacing: "-0.03em", margin: "0 0 16px" }}>QR Code Guides</h1>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.65)", lineHeight: 1.65, margin: 0 }}>How static and dynamic codes work, what size to print, what breaks a scan, and why some free codes stop working.</p>
        </div>
      </div>
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "48px 20px 64px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {POSTS.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} style={{ textDecoration: "none" }}>
              <article style={{ background: "#fff", borderRadius: 8, padding: "32px 28px", border: "1px solid rgba(74,85,104,0.09)", cursor: "pointer" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: post.labelColor, padding: "3px 10px", borderRadius: 2, background: "rgba(0,0,0,0.05)" }}>{post.label}</span>
                  <span style={{ fontSize: 12, color: "#718096" }}>{post.date} · {post.readTime}</span>
                </div>
                <h2 style={{ fontSize: "clamp(17px,2.5vw,22px)", fontWeight: 700, letterSpacing: "-0.02em", margin: "0 0 12px", color: "#181c1e", lineHeight: 1.25 }}>{post.title}</h2>
                <p style={{ fontSize: 14, color: "#4a5568", lineHeight: 1.7, margin: "0 0 16px" }}>{post.excerpt}</p>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#0058c3" }}>Read article</span>
              </article>
            </Link>
          ))}
        </div>
        <div style={{ marginTop: 48, background: "linear-gradient(160deg,#08122a,#0c1e45)", borderRadius: 12, padding: "40px 28px", textAlign: "center", color: "#fff" }}>
          <h2 style={{ fontSize: "clamp(18px,3vw,26px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 10px" }}>Create a free QR code</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", margin: "0 0 24px" }}>No account. No trial. No expiration.</p>
          <Link href="/" style={{ padding: "13px 32px", background: "linear-gradient(135deg,#0058c3,#0070f3)", color: "#fff", borderRadius: 4, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>Create Free QR Code</Link>
        </div>
      </div>
      <footer style={{ background: "#fff", borderTop: "1px solid rgba(74,85,104,0.09)", padding: "24px 20px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontSize: 12, color: "#718096" }}>
          <span>2026 Truly Free QR</span>
          <div style={{ display: "flex", gap: 20 }}>
            <Link href="/" style={{ color: "#718096", textDecoration: "none" }}>Generator</Link>
            <Link href="/blog" style={{ color: "#718096", textDecoration: "none" }}>Blog</Link>
            <Link href="/about" style={{ color: "#718096", textDecoration: "none" }}>About</Link>
            <Link href="/privacy-policy" style={{ color: "#718096", textDecoration: "none" }}>Privacy</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
