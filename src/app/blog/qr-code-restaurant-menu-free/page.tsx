import AuthorBox from "@/components/blog/AuthorBox";
import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "QR Code for Restaurant Menu (Free, Never Expires)",
  description: "How to make a free QR code for a restaurant menu that does not expire, and change the menu link later without reprinting.",
  alternates: { canonical: "https://trulyfreeqr.com/blog/qr-code-restaurant-menu-free" },
}

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "QR Code for Restaurant Menu (Free, Never Expires)",
  datePublished: "2026-06-10",
  dateModified: "2026-08-29",
  author: { "@type": "Person", name: "George Smith", url: "https://www.linkedin.com/in/george-smith-832113217/" },
  publisher: { "@type": "Organization", name: "Truly Free QR", url: "https://trulyfreeqr.com" },
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "What happens if I change my menu? Do I need a new QR code?", acceptedAnswer: { "@type": "Answer", text: "No. That's the beauty of dynamic codes. If your menu is a PDF on Google Drive, just replace the PDF file. The link stays the same, so the QR code still works. If your menu is a webpage, update the webpage. The QR code doesn't care. Only if you change to a completely different URL (like moving from a PDF to a website menu) do you need to edit the code in My QR Codes. No reprinting needed either way." } },
    { "@type": "Question", name: "Can I use this for a digital menu that changes daily?", acceptedAnswer: { "@type": "Answer", text: "Yes. Create a Google Doc with your daily specials. Set sharing to \"anyone with link can view.\" Paste that link into your QR code. Every day, edit the Google Doc. The QR code points to the same link, but the content changes. Customers scan and see the current specials. No need to touch the QR code settings at all." } },
    { "@type": "Question", name: "Will my QR code work on laminated menus or coasters?", acceptedAnswer: { "@type": "Answer", text: "Yes, as long as the printing is high contrast and not reflective. Matte finish is better than glossy. Glossy laminate can create glare that confuses phone cameras. Test one before laminating your whole batch. Hold it under different lighting – bright sun, dim restaurant lighting, phone flashlight. If it scans in all conditions, you're safe." } },
    { "@type": "Question", name: "How does this compare to a paid QR code plan?", acceptedAnswer: { "@type": "Answer", text: "Paid plans often add team accounts, bulk creation and detailed reports. Truly Free QR covers the basics for free: codes that do not expire, a destination you can edit from the same browser, and scan counts by country and device. For many restaurants that is enough." } },
    { "@type": "Question", name: "What if I lose access to my QR codes? Can I still update them?", acceptedAnswer: { "@type": "Answer", text: "Not from another browser. There are no accounts, so your list of codes and the key that lets you edit them stay in the browser where you made them. If you clear site data or switch devices, you can no longer edit those codes, but the printed codes keep working with their last destination. Keep using the same browser for edits, and note each code's short link and destination in a document." } },
    { "@type": "Question", name: "Is Safe-Scan really necessary for a restaurant menu?", acceptedAnswer: { "@type": "Answer", text: "Yes. QR phishing (quishing) is real: someone can print a sticker with a malicious QR code and place it over yours, and their code might link to a fake payment page or malware. Safe-Scan checks the destination when you create or edit your menu code. It only accepts https links, rejects URL shorteners and high-risk addresses, and asks Google Safe Browsing about the link. It cannot stop a sticker placed over your printed code, so look at your codes in person from time to time." } },
  ],
}

const STEPS = [
  { t: "1. Go to trulyfreeqr.com", d: "No account. No email. Just the generator. I built this specifically for restaurant owners who don't have time for signup forms." },
  { t: "2. Prepare your menu link first", d: "Your QR code needs to point somewhere. Best options: a PDF of your menu uploaded to Google Drive (set sharing to \"anyone with link can view\"), a page on your website, or a Google Doc. I recommend Google Drive because it's free and you can update the PDF anytime. If you change your menu, just replace the PDF in Drive. The link stays the same. No need to edit the QR code at all." },
  { t: "3. Paste that link into the URL field", d: "Make sure it works. Click the link yourself before creating the code. If the file is private, customers will get a permission error. Test with your phone in incognito mode." },
  { t: "4. Select \"Dynamic QR Code\"", d: "Dynamic means you can change the destination later. Even if you think your menu link will never change, choose dynamic anyway. It gives you scan analytics – you'll see how many people scan, at what times, and from what devices. That data helps you know if your table tents are working." },
  { t: "5. Customize the design", d: "Make it match your brand. Use your restaurant's colors (dark colors only – high contrast is critical). Add your logo in the center small. I recommend a dark brown or black code on a white background. Avoid red, green, or yellow – some scanners struggle with those. Test the code with three different phones before printing. An iPhone, an Android, and an older phone if you have one." },
  { t: "6. Add a call to action", d: "Below the QR code on your printed material, add text: \"Scan for our menu\" or \"View specials.\" Not everyone knows what a QR code does. A simple \"Scan with your phone camera\" helps." },
  { t: "7. Download as SVG for your printer", d: "SVG is vector format – it scales infinitely without losing quality. Most professional printers prefer SVG or PDF. Send them the SVG file. Ask them to print it at least 1.5 inches (4cm) on each side. Smaller than that, some phones struggle to scan. 2 inches is ideal for table tents." },
  { t: "8. Keep a record of your short link", d: "After you click Make Dynamic, the code appears in My QR Codes with its short link. Note it in a document called \"Restaurant QR Codes\" together with the table or menu it belongs to, so you can recognize it later. Edits are made in My QR Codes in the same browser; if you clear that browser's site data you lose the ability to edit (the printed codes still work with whatever URL you set)." },
]

const pStyle = { fontSize: 15, color: "#4a5568", lineHeight: 1.75, margin: "0 0 16px" } as const
const h2Style = { fontSize: "clamp(19px,2.5vw,24px)", fontWeight: 700, letterSpacing: "-0.02em", margin: "0 0 16px", color: "#181c1e" } as const

export default function ArticleQRRestaurantMenuFree() {
  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f7fafc", minHeight: "100vh", color: "#181c1e" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", url: "https://trulyfreeqr.com/blog/qr-code-restaurant-menu-free", speakable: { "@type": "SpeakableSpecification", cssSelector: [".aeo-capsule", ".aeo-answer"] } }) }} />

      <div style={{ background: "linear-gradient(160deg,#08122a 0%,#0c1e45 55%,#08122a 100%)", color: "#fff", padding: "56px 20px 44px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", background: "rgba(22,163,74,0.15)", border: "1px solid rgba(22,163,74,0.3)", borderRadius: 2, padding: "4px 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#4ade80", marginBottom: 20 }}>RESTAURANTS</div>
          <h1 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.12, margin: "0 0 18px" }}>QR Code for Restaurant Menu (Free, Never Expires)</h1>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.65)", lineHeight: 1.65, margin: "0 0 24px" }}>You run a small taco shop. You spent $400 printing new table tents with a QR code for your digital menu. Two weeks later, the code stops working.</p>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)" }}>June 2026 · 12 min read · Truly Free QR Editorial Team</div>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 64px" }}>

        <section style={{ marginBottom: 40 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px", paddingBottom: "24px", borderBottom: "1px solid rgba(74,85,104,0.1)" }}><Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} /><div><span style={{ fontSize: "14px", fontWeight: 600, color: "#181c1e", letterSpacing: "-0.01em" }}>George Smith</span><span style={{ fontSize: "13px", color: "#718096", letterSpacing: "-0.01em" }}> — Founder, Klickify Agency</span></div></div>
          <p style={pStyle}>You run a small taco shop. You spent $400 printing new table tents with a QR code for your digital menu. Two weeks later, the code stops working. A customer shows you: &quot;This link is broken.&quot; You scan it yourself. Dead. You check the QR service you used. Buried in your email confirmation: &quot;Free dynamic QR codes expire after 14 days. Upgrade for $9/month to reactivate.&quot;</p>
          <p style={pStyle}>A QR code that stops working after you print it turns your menus into waste. I built Truly Free QR after a printed code of mine stopped working and the provider wanted an annual subscription to turn it back on. Here there is no expiration and no subscription, and you can edit your menu link without reprinting.</p>
          <p style={{ ...pStyle, margin: 0 }}>Many generators give dynamic codes a trial of about 14 days and then deactivate them unless you pay. For a restaurant with codes on every table, that means paying or reprinting. Here is how to set up a menu QR code that does not depend on a trial.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>The Restaurant QR Code Trap: Why Competitors Want You to Fail</h2>
          <p style={pStyle}>Let me show you exactly how the bait-and-switch works. You search &quot;free QR code for restaurant menu.&quot; You find QR Code Generator. Their homepage screams &quot;Free QR Code Generator.&quot; You create a dynamic code, download it, send it to your printer. What you don&apos;t see is the fine print: &quot;Free dynamic codes expire after 14 days.&quot; They don&apos;t email you a warning. They don&apos;t put a countdown in your dashboard. On day 15, your code just stops. Your customers scan and get nothing.</p>
          <p style={pStyle}>The trial can end after the menus are already printed. Then you have two choices: pay for the plan or reprint everything. Check the terms before you send anything to the printer.</p>
          <p style={pStyle}>Some free tools only offer static codes. Static means the link is inside the printed pattern. If your menu gets a new link, you have to make a new code and reprint. A static code is still a good choice when the link will never change.</p>
          <p style={{ ...pStyle, margin: 0 }}>Truly Free QR solves this. Dynamic code, never expires, edit the destination anytime. Change your menu daily if you want. The printed coaster stays the same. The customer scans and gets whatever link you set. No reprinting. No subscription. No expiration.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Step-by-Step: Create a QR Code for Your Restaurant Menu (Free)</h2>
          <p style={pStyle}>Here&apos;s how to set up a menu QR code that works forever, costs nothing, and updates instantly.</p>
          {STEPS.map((s) => (
            <div key={s.t} style={{ background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", padding: "18px 22px", marginBottom: 10 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#181c1e", marginBottom: 8 }}>{s.t}</div>
              <div style={{ fontSize: 13, color: "#4a5568", lineHeight: 1.65 }}>{s.d}</div>
            </div>
          ))}
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Why Truly Free QR Never Expires</h2>
          <p style={pStyle}>Truly Free QR is designed to be funded by advertising, not subscriptions. Ads never go on the scan redirect: whoever scans your code goes straight to your link. There is no monthly fee.</p>
          <p style={pStyle}>The technical reason your code never expires: it&apos;s just a redirect. My server stores a tiny piece of data: your QR code ID points to a URL. Every time someone scans, my server looks up that mapping. There&apos;s no clock ticking. No &quot;expiration date&quot; column in my database. I would have to actively delete your code to make it expire. I don&apos;t do that. I have no reason to. The storage cost is negligible – a million QR codes take up less space than a single restaurant&apos;s security camera footage.</p>
          <p style={{ ...pStyle, margin: 0 }}>Safe-Scan checks the link behind your menu code. When you create or edit the code, my system only accepts https links, rejects URL shorteners and high-risk addresses, and asks Google Safe Browsing whether the destination is known for malware or phishing. Every code also gets a Safe-Scan page that shows the destination and the results. The check runs when you create or edit the code, not on every scan, so it cannot catch a menu page that gets hacked later or a sticker placed over your printed code. Look at your codes in person from time to time.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Frequently Asked Questions</h2>
          {faqSchema.mainEntity.map((item, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", padding: "18px 22px", marginBottom: 10 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#181c1e", marginBottom: 8 }}>{item.name}</div>
              <div className="aeo-answer" style={{ fontSize: 13, color: "#4a5568", lineHeight: 1.65 }}>{item.acceptedAnswer.text}</div>
            </div>
          ))}
        </section>

        <section style={{ marginBottom: 40 }}>
          <p style={{ ...pStyle, margin: 0 }}>Try it now. Create a QR code for your menu. Print one copy, put it on your table, test it with your phone. Change the destination a few times. See how fast it updates. No subscription, no expiration, no account. That&apos;s how it should have been from the start.</p>
        </section>

        <div style={{ background: "linear-gradient(160deg,#08122a,#0c1e45)", borderRadius: 12, padding: "40px 28px", textAlign: "center", color: "#fff", marginBottom: 40 }}>
          <h2 style={{ fontSize: "clamp(18px,3vw,26px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 10px" }}>Make a free QR code, no account needed</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.6)", margin: "0 0 8px" }}>Free dynamic QR codes. No account. No expiration. No subscription. Ever.</p>
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", margin: "0 0 24px" }}>Designed to be funded by advertising, not by locking your printed materials behind a paywall.</p>
          <Link href="/" style={{ padding: "13px 32px", background: "linear-gradient(135deg,#0058c3,#0070f3)", color: "#fff", borderRadius: 4, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>Create Free QR Code Now</Link>
        </div>

        <div style={{ borderTop: "1px solid rgba(74,85,104,0.09)", paddingTop: 32 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#718096", marginBottom: 16 }}>RELATED ARTICLES</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Link href="/blog/codigo-qr-menu-restaurante" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Código QR para Menú de Restaurante: Guía Completa</Link>
            <Link href="/blog/free-dynamic-qr-code-generator-no-expiration" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Free Dynamic QR Code Generator (Codes Never Expire)</Link>
            <Link href="/blog/qr-code-stopped-working" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Why Your QR Code Stopped Working — The Bait-and-Switch Explained</Link>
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
