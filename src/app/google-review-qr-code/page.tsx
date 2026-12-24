import type { Metadata } from 'next'
import Link from 'next/link'

const URL = 'https://trulyfreeqr.com/google-review-qr-code'

export const metadata: Metadata = {
  title: 'Google Review QR Code: Google’s Free One or an Editable One | Truly Free QR',
  description: 'Google Business Profile gives you a free review QR code. How to get it, when it is enough, and when a free editable code with scan counts is more useful.',
  keywords: ['google review qr code', 'qr code for google reviews', 'google review qr code generator', 'how to create a qr code for google reviews'],
  alternates: { canonical: URL },
  openGraph: {
    title: 'Google Review QR Code: Free, With Google or Without',
    description: 'Get your Google review link, turn it into a QR code, and print it on a counter card or receipt. Free, no account.',
    url: URL,
    siteName: 'Truly Free QR',
    type: 'website',
  },
}

const FAQS: [string, string][] = [
  ['Does Google give you a free review QR code?', 'Yes. In Google Business Profile, open Read reviews, then Get more reviews. Google shows a link you can copy and a QR code you can save as an image. Google’s help page says this QR code can only be generated from a computer browser, not from a phone.'],
  ['Why use a different generator if Google already has one?', 'Often you do not need to. Use a dynamic code from Truly Free QR if you want to change the link later without reprinting, see how many times the code was scanned, download an SVG for a large sign, or make the code on a phone.'],
  ['Can I offer a discount in exchange for a Google review?', 'No. Google’s policy for merchants says not to offer incentives such as payment, discounts, free goods or services in exchange for a review. It also says not to discourage negative reviews or selectively ask only happy customers. Put the code where every customer can see it and ask everyone the same way.'],
  ['Will my review QR code stop working?', 'A static code works for as long as the review link inside it works. A dynamic code made on Truly Free QR has no expiration date or trial, but it depends on our service being online. If your review link changes, edit the code in My QR Codes from the browser where you made it.'],
  ['How big should I print a review QR code?', 'Divide the scanning distance by 10, with a 2 cm minimum for close-up scans. A counter card read from 40 cm needs a 4 cm code. Keep the white margin around the code and print it dark on a light background.'],
  ['Can I see how many people scanned it?', 'Yes, for dynamic codes. My QR Codes shows total and unique scans, the share from mobile phones, the top five countries and the last 24 hours. It counts scans, not reviews: we cannot see whether the person left one.'],
]

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'Truly Free QR — Google Review QR Code Generator',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      url: URL,
      offers: { '@type': 'Offer', price: '0.00', priceCurrency: 'USD' },
    },
    {
      '@type': 'HowTo',
      name: 'How to make a QR code for Google reviews',
      step: [
        { '@type': 'HowToStep', name: 'Copy your review link', text: 'In Google Business Profile, open Read reviews, then Get more reviews, and select Copy.' },
        { '@type': 'HowToStep', name: 'Paste it into the generator', text: 'Open trulyfreeqr.com, keep the URL tab selected and paste the link.' },
        { '@type': 'HowToStep', name: 'Make it dynamic', text: 'Select Make Dynamic (Free) so you can change the destination later and count scans.' },
        { '@type': 'HowToStep', name: 'Download and test', text: 'Download PNG or SVG, print one copy and scan it with two different phones before printing the rest.' },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ],
}

const card = { background: '#fff', borderRadius: 8, padding: 'clamp(20px, 5vw, 32px)', marginBottom: 32, boxShadow: '0px 8px 24px rgba(24,28,30,0.06)' }
const h2 = { fontSize: 20, fontWeight: 700, color: '#181c1e', letterSpacing: '-0.02em', margin: '0 0 16px' }
const p = { fontSize: 14, color: '#4a5568', lineHeight: 1.7, margin: '0 0 14px' }
const cta = { display: 'inline-flex', alignItems: 'center', gap: 8, background: 'linear-gradient(135deg,#0058c3,#0070f3)', color: '#fff', borderRadius: 4, padding: '14px 28px', fontSize: 15, fontWeight: 700, textDecoration: 'none' }

export default function GoogleReviewQRPage() {
  return (
    <div style={{ fontFamily: 'Inter, system-ui, sans-serif', background: '#f7fafc', minHeight: '100vh' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div style={{ maxWidth: 860, margin: '0 auto', padding: '48px 16px 80px' }}>
        <div style={{ marginBottom: 48 }}>
          <div style={{ display: 'inline-flex', background: 'rgba(0,88,195,0.07)', border: '1px solid rgba(0,88,195,0.2)', borderRadius: 2, padding: '4px 10px', fontSize: 11, fontWeight: 700, color: '#0058c3', letterSpacing: '0.06em', marginBottom: 16 }}>FREE · NO ACCOUNT · NO EXPIRATION</div>
          <h1 style={{ fontSize: 36, fontWeight: 700, color: '#181c1e', letterSpacing: '-0.02em', lineHeight: 1.2, margin: '0 0 16px' }}>Google Review QR Code: Use Google’s Free One or Make an Editable One</h1>
          <p style={{ ...p, fontSize: 16 }}>Google Business Profile gives you a free QR code that opens your review form, and for one simple sign it is enough. A dynamic code from Truly Free QR is useful when you want to change the link later, count scans, download an SVG or work from a phone. It is also free and needs no account, but you can edit it only from the browser where you made it.</p>
          <Link href="/" style={cta}>Create a Google Review QR Code →</Link>
        </div>

        <div style={card}>
          <h2 style={h2}>Get Google’s own code and your review link</h2>
          <p style={p}>On a computer, go to your Business Profile (business.google.com or search your business name on Google while signed in as the owner). Select <strong>Read reviews</strong>, then <strong>Get more reviews</strong>. Google shows a review link: select <strong>Copy</strong>.</p>
          <p style={p}>The same place shows Google’s QR code. Right-click it and choose Save image as. Google’s help page says review QR codes can currently be generated only in a computer browser, not on a phone. If that code covers what you need, you can stop here.</p>
          <p style={{ ...p, margin: 0, fontSize: 12, color: '#718096' }}>Source: <a href="https://support.google.com/business/answer/16816815" target="_blank" rel="noopener noreferrer" style={{ color: '#0058c3' }}>Google Business Profile Help, “Create a Google link or QR code to request reviews”</a>.</p>
        </div>

        <div style={card}>
          <h2 style={h2}>Make an editable code from the same link</h2>
          {[
            ['Paste the link', 'Open the generator, keep the URL tab selected and paste the review link you copied.'],
            ['Select Make Dynamic (Free)', 'The QR code now points to a short trulyfreeqr.link address that forwards to your review form. You can change the destination later from My QR Codes, in the same browser, without reprinting.'],
            ['Download PNG or SVG', 'Use SVG for signs, because it stays sharp at any size. The PNG is 1100 px wide, which prints at about 9 cm at 300 dpi (1100 ÷ 300 = 3.7 in).'],
            ['Test before you print the batch', 'Print one copy and scan it with an iPhone and an Android phone. It should open the review form for your business, not a search page.'],
          ].map(([t, d], i) => (
            <div key={t} style={{ display: 'flex', gap: 16, marginBottom: 18 }}>
              <div style={{ flexShrink: 0, width: 32, height: 32, background: 'linear-gradient(135deg,#0058c3,#0070f3)', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 13, fontWeight: 700 }}>{i + 1}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#181c1e', marginBottom: 4 }}>{t}</div>
                <div style={{ fontSize: 13, color: '#4a5568', lineHeight: 1.6 }}>{d}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ ...card, background: '#f1f4f6', boxShadow: 'none' }}>
          <h2 style={h2}>Google’s QR code or a dynamic one?</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr)', gap: 1, background: 'rgba(74,85,104,0.1)', borderRadius: 6, overflow: 'hidden' }}>
            {[
              ['', 'Google’s QR', 'Truly Free QR'],
              ['Cost', 'Free', 'Free'],
              ['Made from a phone', 'No, computer only', 'Yes'],
              ['Change link later', 'Not described in Google’s guide', 'Yes, from the same browser'],
              ['Scan count', 'Not described in Google’s guide', 'Yes'],
              ['File', 'Saved as an image', 'PNG or SVG'],
              ['Depends on our service', 'No', 'Yes'],
            ].map(([a, b, c], i) => (
              <div key={i} style={{ display: 'contents' }}>
                {[a, b, c].map((v, j) => (
                  <div key={j} style={{ background: i === 0 ? '#181c1e' : '#fff', padding: '10px 14px', fontSize: 13, fontWeight: i === 0 || j === 0 ? 700 : 500, color: i === 0 ? '#fff' : j === 2 ? '#0058c3' : '#181c1e', overflowWrap: 'anywhere' }}>{v}</div>
                ))}
              </div>
            ))}
          </div>
          <p style={{ ...p, margin: '16px 0 0' }}>For one sign, Google’s code is fine. To compare several counters or locations, make a separate dynamic code for each, because one shared code gives one combined total.</p>
        </div>

        <div style={card}>
          <h2 style={h2}>Where to put it, and what Google does not allow</h2>
          <p style={p}>Put it where every customer will see it: the checkout counter, a table card, the receipt, the delivery bag or the back of a business card. In an email, use the link itself instead of a code. Add one short line above the code, for example “Tell us how we did on Google”.</p>
          <p style={p}>Google’s policy for merchants says not to offer incentives, such as payment, discounts or free goods and services, in exchange for a review, and not to discourage negative reviews or selectively ask only happy customers. Google also says not to require or pressure customers to write a review while they are on the premises, so let the sign invite them and leave it there. Ask every customer the same way.</p>
          <p style={{ ...p, margin: 0, fontSize: 12, color: '#718096' }}>Source: <a href="https://support.google.com/contributionpolicy/answer/7400114" target="_blank" rel="noopener noreferrer" style={{ color: '#0058c3' }}>Google Maps user-generated content policy, “Fake Engagement” and “Rating Manipulation”</a>.</p>
        </div>

        <div style={card}>
          <h2 style={{ ...h2, marginBottom: 24 }}>Frequently Asked Questions</h2>
          {FAQS.map(([q, a], i) => (
            <div key={q} style={{ borderTop: i === 0 ? 'none' : '1px solid rgba(74,85,104,0.1)', paddingTop: i === 0 ? 0 : 20, marginTop: i === 0 ? 0 : 20 }}>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: '#181c1e', margin: '0 0 8px' }}>{q}</h3>
              <div style={{ fontSize: 13, color: '#4a5568', lineHeight: 1.7 }}>{a}</div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <Link href="/" style={cta}>Create Your Free Review QR Code →</Link>
          <p style={{ fontSize: 12, color: '#718096', marginTop: 12 }}>No account · No credit card · No expiration</p>
          <p style={{ fontSize: 13, color: '#4a5568', marginTop: 20 }}>Related: <Link href="/blog/qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor" style={{ color: '#0058c3' }}>QR code size guide</Link> · <Link href="/qr-code-for-restaurants" style={{ color: '#0058c3' }}>QR codes for restaurants</Link> · <Link href="/dynamic-qr-code-generator" style={{ color: '#0058c3' }}>Dynamic QR code generator</Link></p>
        </div>
      </div>
    </div>
  )
}
