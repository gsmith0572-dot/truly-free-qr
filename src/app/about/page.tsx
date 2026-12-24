import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Truly Free QR | Built by George Smith, Klickify Agency",
  description: "Truly Free QR was built by George Smith, founder of Klickify Agency, as a free QR code generator with no account and no expiration dates. How it works, how it is meant to be funded, and its limits.",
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
          <h1 style={{ fontSize: "clamp(32px,5vw,52px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.1, margin: "0 0 24px", color: "#181c1e" }}>A free QR code generator without a trial</h1>
          <p style={{ fontSize: "18px", color: "#4a5568", lineHeight: 1.7, letterSpacing: "-0.01em", margin: "0 auto", maxWidth: "600px" }}>Truly Free QR is a free QR code generator built by George Smith of Klickify Agency. It makes static and dynamic codes with no account, subscription or expiration date. You can edit a dynamic code after printing, only from the browser where you made it.</p>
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
          <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 700, letterSpacing: "-0.02em", color: "#181c1e", margin: "0 0 20px" }}>Printed codes that depend on a paid plan</h2>
          <p style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.75, marginBottom: "16px" }}>
            Many generators give dynamic codes a trial of about 14 days and then deactivate them unless you pay, often $111 to $180 a year.
          </p>
          <p style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.75, marginBottom: "16px" }}>
            When that happens, a code already printed on a menu, package or sign no longer opens the owner&apos;s page. The owner has to pay or print again.
          </p>
          <p style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.75, marginBottom: "0" }}>
            Truly Free QR is designed to be funded by advertising, not subscriptions, so there is no plan to lapse. If your link will never change, a static code is simpler still, because it does not depend on us or on anyone else.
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
            Safe-Scan checks the destination when you create or edit a dynamic code. It only accepts https links, rejects URL shorteners and high-risk address patterns, and looks the address up on Google Safe Browsing. Each dynamic code also gets a Safe-Scan page that shows where it leads and what the checks found. The check has limits: it does not run on every scan, and it cannot detect a sticker placed over a printed code. See <Link href="/safe-qr-code-generator" style={{ color: "#0058c3" }}>what Safe-Scan checks</Link>.
          </p>
        </div>
      </section>

      <section style={{ background: "#ffffff", padding: "80px 24px" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <div style={{ fontSize: "11px", fontWeight: 600, letterSpacing: "0.08em", color: "#718096", textTransform: "uppercase", marginBottom: "32px" }}>OUR PRINCIPLES</div>
          <div style={{ display: "grid", gap: "32px" }}>
            <div>
              <h3 style={{ fontSize: "18px", fontWeight: 700, letterSpacing: "-0.02em", color: "#181c1e", margin: "0 0 8px" }}>No expiration dates.</h3>
              <p style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.7, letterSpacing: "-0.01em", margin: 0 }}>Dynamic codes do not expire and do not depend on a payment from you. They do depend on this service being online.</p>
            </div>
            <div>
              <h3 style={{ fontSize: "18px", fontWeight: 700, letterSpacing: "-0.02em", color: "#181c1e", margin: "0 0 8px" }}>No account required.</h3>
              <p style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.7, letterSpacing: "-0.01em", margin: 0 }}>Generate, customize, and download QR codes instantly. We do not ask for your email address, your credit card, or your personal information.</p>
            </div>
            <div>
              <h3 style={{ fontSize: "18px", fontWeight: 700, letterSpacing: "-0.02em", color: "#181c1e", margin: "0 0 8px" }}>Safe-Scan link checks.</h3>
              <p style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.7, letterSpacing: "-0.01em", margin: 0 }}>The destination of a dynamic code is looked up on Google Safe Browsing when you create or edit it, and each dynamic code has a Safe-Scan page that shows where it leads.</p>
            </div>
            <div>
              <h3 style={{ fontSize: "18px", fontWeight: 700, letterSpacing: "-0.02em", color: "#181c1e", margin: "0 0 8px" }}>Transparent monetization.</h3>
              <p style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.7, letterSpacing: "-0.01em", margin: 0 }}>The service is designed to be funded by advertising, not subscriptions. The redirect that runs when someone scans a code never shows an ad.</p>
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
              ["Expiration", "Dynamic codes do not expire. They depend on this service being online. Static codes do not depend on our service, unless they open a PDF you uploaded here."],
              ["Downloads", "PNG (1100 x 1100 px) and SVG, with no watermark. Both include your colors, frame, shapes and logo."],
              ["Scan statistics", "For each dynamic code: total and unique scans, the share from mobile phones, the top five countries and activity in the last 24 hours."],
              ["Not offered", "Team accounts, bulk creation, password-protected codes, custom domains, scheduled changes or retargeting pixels."],
            ].map(([k, v]) => (
              <div key={k}>
                <dt style={{ fontSize: "15px", fontWeight: 700, color: "#181c1e" }}>{k}</dt>
                <dd style={{ fontSize: "15px", color: "#4a5568", lineHeight: 1.7, margin: 0 }}>{v}</dd>
              </div>
            ))}
          </dl>
          <p style={{ fontSize: "13px", color: "#718096", marginTop: "16px" }}>Checked December 24, 2026.</p>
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
