import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy | Truly Free QR',
  description: 'What Truly Free QR stores when you make a QR code, upload a PDF, scan a dynamic code or contact us, which cookies are used, and how to ask for deletion.',
  alternates: { canonical: 'https://trulyfreeqr.com/privacy-policy' },
  robots: { index: true, follow: true },
}

// Turns the plain https links and email addresses in the policy text into real links.
// Emails must be links: Cloudflare rewrites a bare address in the HTML and that breaks hydration.
function linkify(text: string) {
  return text.split(/(https:\/\/[^\s,]*[^\s,.]|[\w.]+@[\w.]+\w)/).map((part, i) => {
    if (i % 2 === 0) return part
    if (!part.startsWith('https://')) return <a key={i} href={`mailto:${part}`} style={{ color: '#0058c3' }}>{part}</a>
    return <a key={i} href={part} target="_blank" rel="noopener noreferrer" style={{ color: '#0058c3' }}>{part}</a>
  })
}

export default function PrivacyPolicy() {
  return (
    <div style={{ fontFamily: 'Inter, system-ui, sans-serif', background: '#f7fafc', minHeight: '100vh' }}>

      <div style={{ maxWidth: 740, margin: '0 auto', padding: '48px 24px 80px' }}>
        <div style={{ marginBottom: 40 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#718096', marginBottom: 12 }}>Legal Document</div>
          <h1 style={{ fontSize: 32, fontWeight: 700, color: '#181c1e', letterSpacing: '-0.02em', margin: '0 0 12px' }}>Privacy Policy</h1>
          <p style={{ fontSize: 13, color: '#718096', margin: 0 }}>Truly Free QR — Precision Instruments · Last updated: December 24, 2026</p>
        </div>

        <div style={{ background: 'rgba(0,88,195,0.06)', border: '1px solid rgba(0,88,195,0.2)', borderRadius: 8, padding: '16px 20px', marginBottom: 40 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#0058c3', marginBottom: 6 }}>✦ In Short</div>
          <p style={{ fontSize: 13, color: '#4a5568', lineHeight: 1.7, margin: 0 }}>You can make QR codes without an account or email address. Static codes are made in your browser and are not saved on our server. Dynamic codes, uploaded PDFs and scan data are stored on our server so that the codes can work and show statistics.</p>
        </div>

        {[
          {
            label: '1. Who We Are',
            content: `Truly Free QR ("we," "our," or "us") is a free QR code generation service operated by Klickify Agency. Our registered domain is trulyfreeqr.com. Our redirect infrastructure operates at trulyfreeqr.link. We can be contacted at info@klickifyagency.com.`
          },
          {
            label: '2. What You Do Not Need to Give Us',
            content: `You do not need an account, name, email address or phone number to make QR codes. We do not store passwords for users, because there are no user accounts. We do not sell the data described in this policy.`
          },
          {
            label: '3. Static Codes and Your Browser',
            content: `Static codes are drawn in your browser. Their content, including WiFi passwords and contact details, is not saved on our server. When you make a code dynamic, your browser keeps a list of those codes and a random edit key in its localStorage. My QR Codes is built from that list. Removing a code from the list does not delete it from our server.`
          },
          {
            label: '4. Dynamic Codes and Uploaded PDFs',
            content: `When you make a code dynamic, our server stores a random 8-character ID, the destination URL, the code type, the project name and category you enter, the dates of creation and last change, and the edit key from your browser. The destination URL is also sent to Google Safe Browsing to check it for known threats when you create or edit the code, and when someone opens its Safe-Scan page. If you upload a PDF, the file is stored on our server, and anyone who has its link can open it, so do not upload confidential documents. There are no accounts, so treat a dynamic code and its short link as public: anyone who has the short link can see its destination, and its scan totals can be looked up with its ID. If you hire us to manage a code for you, we keep the phone number and sale details you give us with that code.`
          },
          {
            label: '5. Scan Data and IP Addresses',
            content: `When someone scans a dynamic code, we store the time of the scan, the country, the device type, the operating system, the browser and a hash of the IP address. The hash is made with SHA-256 and a secret salt, and we use it to count unique scans. The raw IP address is not saved with the scan. The country is supplied by Cloudflare, which carries the traffic to our server. Our web server also keeps standard access logs, which include raw IP addresses, for about two weeks for security and troubleshooting.`
          },
          {
            label: '6. Advertising and Third-Party Cookies',
            content: `This site is designed to be funded by advertising and loads Google AdSense code. Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to this website or other websites. Google's use of advertising cookies enables it and its partners to serve ads to users based on their visits to this site and/or other sites on the Internet. You may opt out of personalized advertising by visiting Google Ads Settings at https://adssettings.google.com. You can also opt out of some third-party vendors' use of cookies for personalized advertising at https://www.aboutads.info. Google explains how it uses data from sites that use its services at https://policies.google.com/technologies/partner-sites.`
          },
          {
            label: '7. Messages You Send Us',
            content: `If you use the contact form, we receive the name, email address, topic and message you enter. The form is delivered by the email provider Brevo to our Gmail inbox. We use it to answer you and to act on reports. If you write to us by email, we receive your address and whatever you include.`
          },
          {
            label: '8. Browser Storage and Analytics',
            content: `We store two items in your browser with localStorage: your list of dynamic codes and your edit key. They are not cookies. The edit key and the destination are sent to our server when you create or edit a dynamic code. We also use Google Tag Manager and Google Analytics to understand how visitors use this site. Google Analytics records pages viewed, approximate location, device and browser type and the referring site, and sets first-party cookies such as _ga. You can opt out at https://tools.google.com/dlpage/gaoptout. We use Cloudflare Web Analytics to measure page performance; it does not set cookies.`
          },
          {
            label: '9. How Long We Keep Data',
            content: `We keep dynamic codes, their scan data and uploaded PDFs until you ask us to delete them, or until we remove a code for one of the reasons in section 3 of our Terms of Service. We do not delete codes because they are inactive. Contact messages stay in our inbox until we delete them or you ask us to. Web server access logs are replaced after about two weeks. The data in your browser stays there until you clear it.`
          },
          {
            label: '10. Your Choices and Rights',
            content: `To ask for a dynamic code, its scan data or an uploaded PDF to be deleted, or to ask what we hold about a code, write to info@klickifyagency.com with the short link of the code or the link of the PDF. We need that link because we have no account to look up. A deleted code stops working, including on anything already printed. You can also ask us to delete a message you sent. Depending on where you live, for example in the European Economic Area, the United Kingdom or California, you may have additional rights under laws such as GDPR, UK GDPR or CCPA.`
          },
          {
            label: '11. Security',
            content: `Connections between your browser and our site use HTTPS. IP addresses are hashed before scan events are saved. Raw IP addresses appear only in the web server access logs described in section 5. No system is completely secure, so do not put secrets in a destination link or an uploaded PDF.`
          },
          {
            label: '12. Children',
            content: `Truly Free QR is not directed at children under the age of 13, and we do not knowingly collect personal information from them. If you believe a child has sent us personal information, contact us at info@klickifyagency.com.`
          },
          {
            label: '13. Changes to This Policy',
            content: `We may update this Privacy Policy to reflect changes in our practices or legal requirements. The date at the top of this page indicates the last update. Continued use of the service after changes constitutes acceptance of the updated policy.`
          },
          {
            label: '14. Contact',
            content: `For privacy-related questions or data deletion requests, contact us at info@klickifyagency.com. We respond to all requests within 30 days.`
          },
        ].map(({ label, content }) => (
          <div key={label} style={{ marginBottom: 32 }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#718096', marginBottom: 8 }}>{label}</div>
            <p style={{ fontSize: 14, color: '#4a5568', lineHeight: 1.8, margin: 0, overflowWrap: 'anywhere' }}>{linkify(content)}</p>
          </div>
        ))}

        <div style={{ background: '#f1f4f6', borderRadius: 8, padding: '16px 20px', marginTop: 40, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 12, color: '#718096' }}>Also read our Terms of Service</span>
          <Link href="/terms-of-service" style={{ background: 'linear-gradient(135deg,#0058c3,#0070f3)', color: '#fff', borderRadius: 4, padding: '8px 16px', fontSize: 12, fontWeight: 600, textDecoration: 'none' }}>Terms of Service →</Link>
        </div>
      </div>

      <footer style={{ background: '#fff', borderTop: '1px solid rgba(74,85,104,0.15)', padding: '20px 24px', textAlign: 'center' }}>
        <div style={{ fontSize: 11, color: '#718096' }}>
          © 2026 Truly Free QR · Built by <a href="https://klickifyagency.com" target="_blank" rel="noopener noreferrer" style={{ color: '#0058c3', fontWeight: 600, textDecoration: 'none' }}>Klickify Agency</a>
        </div>
      </footer>
    </div>
  )
}
