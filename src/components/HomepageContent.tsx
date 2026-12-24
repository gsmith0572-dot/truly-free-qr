import Link from "next/link"

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Are dynamic QR codes on Truly Free QR really free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. There is no subscription, trial, paid plan or credit card. The service is designed to be funded by advertising, not subscriptions. Dynamic codes do not expire, but they depend on this service being online.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need to create an account to generate a QR code?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. You can make, customize and download a QR code without an email address, phone number or credit card. Dynamic codes are listed in the browser where you made them. Static codes are not saved, so download them before you leave the page.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between a static and a dynamic QR code?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A static QR code holds your content in the image, so it cannot be changed after printing and does not depend on our redirect service. The exception is a PDF you upload here: the file is on our server. A dynamic QR code holds a short link, so you can change its destination and see scan statistics. On Truly Free QR, web link and PDF codes can be dynamic. WiFi, vCard, email and text codes are always static.",
      },
    },
    {
      "@type": "Question",
      name: "Can I change a QR code after printing it?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, if you clicked Make Dynamic (Free) before you downloaded it. Open My QR Codes in the same browser on the same device, click Edit and save the new link. If you clear that browser's site data, you can no longer edit the code, but it keeps opening its last link.",
      },
    },
    {
      "@type": "Question",
      name: "Why did my QR code stop working?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Check whether the page it opens was moved or deleted, whether the print is damaged or too small, and whether the code came from a service with a trial or plan that ended. A static code has no trial or plan that can end, so check the page, the print, the colors and the link you typed.",
      },
    },
    {
      "@type": "Question",
      name: "What does Safe-Scan check?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "When you create or edit a dynamic code, Safe-Scan accepts only https links, refuses URL shorteners and high-risk address patterns, and looks the link up on Google Safe Browsing. It does not run when someone scans the code.",
      },
    },
  ],
}

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: "https://trulyfreeqr.com/",
  name: "Truly Free QR — Free Dynamic QR Code Generator",
  dateModified: "2026-12-24",
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: [".aeo-capsule", ".aeo-answer"],
  },
}

export default function HomepageContent() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }}
      />

      <div style={{ fontFamily: "'Inter', sans-serif", letterSpacing: "-0.02em", color: "#0a0f1e" }}>

        <section style={{ background: "#f7fafc", padding: "72px 24px 64px", borderTop: "1px solid #e5e9eb" }}>
          <div style={{ maxWidth: "760px", margin: "0 auto" }}>
            <p style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#0058c3", marginBottom: "16px" }}>
              How it works
            </p>
            <h2 style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.15, margin: "0 0 20px", color: "#181c1e" }}>
              Free QR codes you can edit after printing
            </h2>
            <div className="aeo-capsule" style={{ background: "#f0f4ff", borderLeft: "4px solid #2563eb", borderRadius: 8, padding: "24px 28px", marginBottom: "24px" }}>
              <p className="aeo-answer" style={{ fontSize: "16px", color: "#181c1e", lineHeight: 1.75, margin: 0, fontWeight: 500 }}>
                Truly Free QR is a free QR code generator with no account, subscription or expiration dates. It makes static codes for links, WiFi, contacts, email, text and PDFs, and dynamic codes for links and PDFs. A dynamic code holds a short link, so you can change where it leads after printing. You edit it only from the browser where you made it.
              </p>
            </div>
            <p style={{ fontSize: "16px", color: "#4a5568", lineHeight: 1.75, marginBottom: "16px" }}>
              The order matters. Fill in your content, choose the design, click <strong>Make Dynamic (Free)</strong> if you may need to change the link, and only then download. A code downloaded before that step is static.
            </p>
            <p style={{ fontSize: "16px", color: "#4a5568", lineHeight: 1.75, marginBottom: "0" }}>
              For each dynamic code, <Link href="/dashboard" style={{ color: "#0058c3" }}>My QR Codes</Link> shows total and unique scans, the share from mobile phones, the top five countries and the last 24 hours of activity.
            </p>
          </div>
        </section>

        <section style={{ background: "#ffffff", padding: "72px 24px 64px" }}>
          <div style={{ maxWidth: "760px", margin: "0 auto" }}>
            <p style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#0058c3", marginBottom: "16px" }}>
              Static or dynamic
            </p>
            <h2 style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.15, margin: "0 0 20px", color: "#181c1e" }}>
              When a static code is the better choice
            </h2>
            <p style={{ fontSize: "16px", color: "#4a5568", lineHeight: 1.75, marginBottom: "16px" }}>
              Use a static code if the content will never change and you do not need scan statistics. It does not depend on our redirect service. A code for a PDF you upload here still needs our server, because the file is stored there.
            </p>
            <p style={{ fontSize: "16px", color: "#4a5568", lineHeight: 1.75, marginBottom: "16px" }}>
              Use a dynamic code if the link may change. Many generators give dynamic codes a trial of about 14 days and then deactivate them unless you pay, often $111 to $180 a year. Truly Free QR has no trial or paid plan: it is designed to be funded by advertising, not subscriptions.
            </p>
            <p style={{ fontSize: "16px", color: "#4a5568", lineHeight: 1.75, marginBottom: "0" }}>
              A dynamic code does depend on our service being online. The redirect runs as a separate service from this website, so updating the website does not stop your codes.
            </p>
          </div>
        </section>

        <section style={{ background: "#f7fafc", padding: "72px 24px 64px" }}>
          <div style={{ maxWidth: "760px", margin: "0 auto" }}>
            <p style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#0058c3", marginBottom: "16px" }}>
              Safe-Scan
            </p>
            <h2 style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.15, margin: "0 0 20px", color: "#181c1e" }}>
              Link checks built into every dynamic code
            </h2>
            <p style={{ fontSize: "16px", color: "#4a5568", lineHeight: 1.75, marginBottom: "16px" }}>
              When you create or edit a dynamic code, Safe-Scan accepts only https links, refuses URL shorteners and high-risk address patterns, and looks the link up on Google Safe Browsing. It does not run at each scan, and it cannot detect a sticker placed over your code. See <Link href="/safe-qr-code-generator" style={{ color: "#0058c3" }}>what Safe-Scan checks and what it cannot</Link>.
            </p>
            <p style={{ fontSize: "16px", color: "#4a5568", lineHeight: 1.75, marginBottom: "0" }}>
              Mimecast found 716,306 malicious QR codes in email attachments in Q3 2025 and 655,673 in Q4 2025, according to the <a href="https://docs.apwg.org/reports/apwg_trends_report_q4_2025.pdf" target="_blank" rel="noopener noreferrer" style={{ color: "#0058c3" }}>Anti-Phishing Working Group</a>.
            </p>
          </div>
        </section>

        <section style={{ background: "#ffffff", padding: "72px 24px 64px" }}>
          <div style={{ maxWidth: "760px", margin: "0 auto" }}>
            <p style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#0058c3", marginBottom: "16px" }}>
              Guides
            </p>
            <h2 style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.15, margin: "0 0 32px", color: "#181c1e" }}>
              QR code types and uses
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "24px" }}>
              {[
                { href: "/dynamic-qr-code-generator", title: "Dynamic QR codes", body: "Change the link after printing. How it works, and when static is enough." },
                { href: "/wifi-qr-code-generator", title: "WiFi", body: "Let guests join without typing the password. Static: a new password needs a new code." },
                { href: "/vcard-qr-code-generator", title: "Contact card (vCard)", body: "Let people save your contact details. Static: new details need a new code." },
                { href: "/qr-code-for-restaurants", title: "Restaurant menus", body: "Link a table card to a menu page or PDF, and choose the right size." },
                { href: "/qr-code-for-real-estate", title: "Real estate signs", body: "Point a sign or flyer to a listing, then to the next one." },
                { href: "/google-review-qr-code", title: "Google reviews", body: "When Google's own free code is enough, and when an editable one helps." },
                { href: "/safe-qr-code-generator", title: "Link safety", body: "What the link checks refuse, and what they cannot detect." },
                { href: "/qr-code-generator-without-login", title: "No login or email", body: "What stays in your browser, what we store and what you give up." },
              ].map(({ href, title, body }) => (
                <Link key={href} href={href} style={{ display: "block", background: "#f7fafc", borderRadius: "8px", padding: "24px", textDecoration: "none" }}>
                  <h3 style={{ fontSize: "15px", fontWeight: 700, letterSpacing: "-0.02em", color: "#0058c3", margin: "0 0 8px" }}>{title}</h3>
                  <p style={{ fontSize: "14px", color: "#4a5568", lineHeight: 1.65, margin: 0 }}>{body}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section style={{ background: "#f7fafc", padding: "72px 24px 80px" }}>
          <div style={{ maxWidth: "760px", margin: "0 auto" }}>
            <p style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#0058c3", marginBottom: "16px" }}>
              FAQ
            </p>
            <h2 style={{ fontSize: "clamp(24px, 4vw, 36px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.15, margin: "0 0 40px", color: "#181c1e" }}>
              Frequently asked questions
            </h2>
            <div style={{ display: "grid", gap: "32px" }}>
              {faqSchema.mainEntity.map((item) => (
                <div key={item.name} style={{ borderBottom: "1px solid #e5e9eb", paddingBottom: "32px" }}>
                  <h3 style={{ fontSize: "16px", fontWeight: 700, letterSpacing: "-0.02em", color: "#181c1e", margin: "0 0 10px" }}>{item.name}</h3>
                  <p className="aeo-answer" style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.7, margin: 0 }}>{item.acceptedAnswer.text}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "48px", textAlign: "center" }}>
              <p style={{ fontSize: "14px", color: "#718096", marginBottom: "12px" }}>
                Want to understand the technical details?
              </p>
              <Link href="/blog/dynamic-vs-static-qr-codes" style={{ color: "#0058c3", fontWeight: 600, fontSize: "14px", textDecoration: "none" }}>
                Read: Dynamic vs Static QR Codes: How Each One Works →
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  )
}
