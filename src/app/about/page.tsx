import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Truly Free QR | Built by George Smith, Klickify Agency",
  description: "Truly Free QR was built by George Smith, founder of Klickify Agency, to end the 14-day QR bait-and-switch. How it works, why it is free, and what Safe-Scan link checks do.",
  alternates: { canonical: "https://trulyfreeqr.com/about" },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Truly Free QR",
  url: "https://trulyfreeqr.com",
  logo: "https://trulyfreeqr.com/logo.png",
  founder: {
    "@type": "Person",
    name: "George Smith",
    url: "https://www.linkedin.com/in/george-smith-832113217/",
    jobTitle: "Founder",
    worksFor: {
      "@type": "Organization",
      name: "Klickify Agency",
    },
  },
  description: "Free dynamic QR code generator with no expiration, no account required, and Safe-Scan link checks built in.",
  foundingDate: "2026",
  sameAs: ["https://www.linkedin.com/in/george-smith-832113217/"],
};

export default function AboutPage() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", letterSpacing: "-0.02em", color: "#0a0f1e", overflowX: "hidden" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      <section style={{ background: "#ffffff", padding: "96px 24px 80px", textAlign: "center" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <p style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#0058c3", marginBottom: "20px" }}>About Truly Free QR</p>
          <h1 style={{ fontSize: "clamp(32px,5vw,52px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, margin: "0 0 24px", color: "#181c1e" }}>Built to end the QR bait-and-switch</h1>
          <p style={{ fontSize: "18px", color: "#4a5568", lineHeight: 1.7, letterSpacing: "-0.01em", margin: "0 auto", maxWidth: "600px" }}>Dynamic QR codes that never expire. No subscription. No 14-day trial. No blackmail.</p>
        </div>
      </section>

      <section style={{ background: "#f7fafc", padding: "80px 24px" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "32px", flexWrap: "wrap" }}>
            <div style={{ flexShrink: 0 }}>
              <Image src="/george-smith.png" alt="George Smith — Founder of Klickify Agency and Truly Free QR" width={120} height={120} style={{ borderRadius: "50%", objectFit: "cover", display: "block" }} />
            </div>
            <div style={{ flex: 1, minWidth: "260px" }}>
              <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em", color: "#718096", textTransform: "uppercase", marginBottom: "8px" }}>THE FOUNDER</div>
              <h2 style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.02em", color: "#181c1e", margin: "0 0 4px" }}>George Smith</h2>
              <p style={{ fontSize: "14px", color: "#0058c3", fontWeight: 600, letterSpacing: "-0.01em", margin: "0 0 16px" }}>Founder, Klickify Agency</p>
              <p style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.7, letterSpacing: "-0.01em", margin: "0 0 12px" }}>I built Truly Free QR after watching small business owners get burned by QR generators that deactivate codes after 14 days unless you pay over $100 a year. I had already printed menus, flyers, and packaging. The code stopped working. The provider wanted an annual subscription to turn it back on.</p>
              <p style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.7, letterSpacing: "-0.01em", margin: "0 0 12px" }}>That felt like blackmail. So I built the alternative: dynamic QR codes that never expire, free forever. No subscriptions. No tricks.</p>
              <p style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.7, letterSpacing: "-0.01em", margin: "0 0 20px" }}>Klickify Agency is my digital product studio focused on building ethical, ad-supported utility tools that solve real problems without extracting money from the people who can least afford it. Truly Free QR is the first product in that portfolio.</p>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <a href="mailto:info@klickifyagency.com" style={{ fontSize: "13px", color: "#718096", textDecoration: "none", letterSpacing: "-0.01em" }}>info@klickifyagency.com</a>
                <a href="https://www.linkedin.com/in/george-smith-832113217/" target="_blank" rel="noopener noreferrer" style={{ fontSize: "13px", color: "#0058c3", fontWeight: 600, textDecoration: "none", letterSpacing: "-0.01em" }}>LinkedIn →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: "#ffffff", padding: "80px 24px" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em", color: "#718096", textTransform: "uppercase", marginBottom: "20px" }}>THE PROBLEM WE SOLVE</div>
          <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 700, letterSpacing: "-0.02em", color: "#181c1e", margin: "0 0 20px" }}>How QR code providers trap small businesses</h2>
          <p style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.75, marginBottom: "16px" }}>
            Many QR code platforms follow the same pattern. They offer a free trial, often around 14 days, for dynamic QR codes. During the trial, users generate codes and put them on printed materials: restaurant table cards, product packaging, real estate signs, event flyers.
          </p>
          <p style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.75, marginBottom: "16px" }}>
            When the trial ends without a paid plan, the codes can stop working. The redirect stops resolving, and any code already printed on physical materials becomes a dead link. Reprinting often costs more than a subscription, so the real choice is to pay or to reprint.
          </p>
          <p style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.75, marginBottom: "0" }}>
            A printed code is a promise to whoever scans it. Truly Free QR is built on the opposite assumption: a dynamic code you create stays active, and you can change where it points whenever you need to. The service is designed to be funded by advertising rather than subscriptions, so there is no plan to lapse.
          </p>
        </div>
      </section>

      <section style={{ background: "#f7fafc", padding: "80px 24px" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em", color: "#718096", textTransform: "uppercase", marginBottom: "20px" }}>TECHNICAL ARCHITECTURE</div>
          <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 700, letterSpacing: "-0.02em", color: "#181c1e", margin: "0 0 20px" }}>How the platform stays free and fast</h2>
          <p style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.75, marginBottom: "16px" }}>
            Truly Free QR is split into two services. The website is a Next.js application that handles the QR generator interface, the analytics dashboard, and all content pages. The redirect engine runs separately on our own VPS with Redis caching, so a scan resolves with a quick cache lookup on the server.
          </p>
          <p style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.75, marginBottom: "16px" }}>
            The separation is intentional. If the website is restarted or updated, existing dynamic QR codes keep resolving, because the redirect engine is a separate service.
          </p>
          <p style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.75, marginBottom: "0" }}>
            Safe-Scan — the anti-phishing layer — checks every destination when you create or edit a code. It only accepts https links, rejects URL shorteners and high-risk address patterns, and looks the address up on Google Safe Browsing. Each code also gets a Safe-Scan page that shows where it leads and what the checks found. QR phishing (quishing) keeps growing: the Anti-Phishing Working Group counted 716,306 malicious QR codes in the third quarter of 2025 alone. Safe-Scan is our contribution to that problem, and it has limits: the check runs at creation and edit time, not on every scan.
          </p>
        </div>
      </section>

      <section style={{ background: "#ffffff", padding: "80px 24px" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em", color: "#718096", textTransform: "uppercase", marginBottom: "32px" }}>OUR PRINCIPLES</div>
          <div style={{ display: "grid", gap: "32px" }}>
            <div>
              <h3 style={{ fontSize: "18px", fontWeight: 700, letterSpacing: "-0.02em", color: "#181c1e", margin: "0 0 8px" }}>No expiration. Ever.</h3>
              <p style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.7, letterSpacing: "-0.01em", margin: 0 }}>Every dynamic QR code created on Truly Free QR stays active permanently. The service is designed to be funded by advertising, not by holding your codes hostage. Your codes do not depend on a payment from you.</p>
            </div>
            <div>
              <h3 style={{ fontSize: "18px", fontWeight: 700, letterSpacing: "-0.02em", color: "#181c1e", margin: "0 0 8px" }}>No account required.</h3>
              <p style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.7, letterSpacing: "-0.01em", margin: 0 }}>Generate, customize, and download QR codes instantly. We do not ask for your email address, your credit card, or your personal information. The tool works from the moment you land on the page. No registration wall, no onboarding sequence.</p>
            </div>
            <div>
              <h3 style={{ fontSize: "18px", fontWeight: 700, letterSpacing: "-0.02em", color: "#181c1e", margin: "0 0 8px" }}>Safe-Scan link checks.</h3>
              <p style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.7, letterSpacing: "-0.01em", margin: 0 }}>Every destination is checked against Google Safe Browsing when you create or edit a code, and each code has a Safe-Scan page that shows where it leads.</p>
            </div>
            <div>
              <h3 style={{ fontSize: "18px", fontWeight: 700, letterSpacing: "-0.02em", color: "#181c1e", margin: "0 0 8px" }}>Transparent monetization.</h3>
              <p style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.7, letterSpacing: "-0.01em", margin: 0 }}>The platform is designed to be ad-supported. Ads are limited to the generator page, the dashboard and content pages. The redirect that runs when someone scans a code never shows an ad. The goal is a service funded by advertising, not subscriptions.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="facts" style={{ background: "#f7fafc", padding: "80px 24px 0" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 700, letterSpacing: "-0.02em", color: "#181c1e", margin: "0 0 20px" }}>Quick facts</h2>
          <dl style={{ display: "grid", gap: "14px", margin: 0 }}>
            {[
              ["Cost", "Free. No subscription, trial, account, email or credit card."],
              ["Code types", "URL, WiFi, vCard, email, text and PDF."],
              ["Editable after printing", "URL and PDF codes can be made dynamic. You edit them in My QR Codes, in the same browser and device where you made them. There is no recovery if that browser data is lost; the code keeps working with its last link."],
              ["Expiration", "Dynamic codes do not expire. They depend on this service being online. Static codes do not depend on any service."],
              ["Downloads", "PNG and SVG, with no watermark. Colors, frames, shapes and your own logo."],
              ["Scan statistics", "Scans, devices, countries and hours for each dynamic code."],
              ["Not offered", "Team accounts, bulk creation, password-protected codes, custom domains, scheduled changes or retargeting pixels."],
            ].map(([k, v]) => (
              <div key={k}>
                <dt style={{ fontSize: "15px", fontWeight: 700, color: "#181c1e" }}>{k}</dt>
                <dd style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.7, margin: 0 }}>{v}</dd>
              </div>
            ))}
          </dl>
          <p style={{ fontSize: "13px", color: "#718096", marginTop: "16px" }}>Checked December 23, 2026.</p>
        </div>
      </section>

      <section style={{ background: "#f7fafc", padding: "80px 24px" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em", color: "#718096", textTransform: "uppercase", marginBottom: "16px" }}>CONTACT</div>
          <p style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.7, letterSpacing: "-0.01em", marginBottom: "8px" }}>Questions, feedback, or partnership inquiries:</p>
          <a href="mailto:info@klickifyagency.com" style={{ color: "#0058c3", fontWeight: 600, textDecoration: "none", fontSize: "16px" }}>info@klickifyagency.com</a>
          <p style={{ fontSize: "13px", color: "#718096", marginTop: "8px" }}>Typical response time: 24–48 hours.</p>
        </div>
      </section>
    </div>
  );
}
