# trulyfreeqr.com: site facts for the fact-check gate

Verified against the code and the live service on 2026-10-12, updated 2026-12-24. Update this file when the product changes.

## Money, ads and scale (real numbers, measured 2026-10-12)
- The site is DESIGNED to be funded by Google AdSense, but AdSense has not approved it yet: no ad is shown today and there is no ad revenue. Never write that ads "appear" or "are shown" now, that "ad revenue covers" costs or "leaves a surplus", or any revenue figure. Allowed: the site is designed to be funded by advertising rather than subscriptions, and ads never go on the scan redirect (the redirect has no page at all).
- Never state costs or margins: hosting, storage, per-scan or per-code cost, domain cost, profit, "I come out ahead". None of these figures were ever published by George.
- Never claim scale. Real numbers: about 870 scans in total since launch, about 280 in the last 30 days, about 240 printed codes in the field. Forbidden: "millions of scans/redirects", "my server handles millions", "clients/customers with tens of thousands of scans", "thousands of businesses use it". Do not write "no scan limit", "unlimited scans" or "unlimited codes": the servers apply rate limits. Allowed: "no paid plan and no scan quota to buy".
- Speed: the server-side lookup was measured on the VPS (2026-10-12): about 2.6 to 4.1 ms in 10 of 12 requests, two outliers at 85 to 93 ms. Network time to the visitor is on top. Never claim "zero latency", "instantaneous" or "under 5 ms" for the whole scan. At most: redirects are served from a Redis cache on our own server and take a few milliseconds there, plus network time.

## Voice
- George is the author but this file lists every fact about him. Forbidden first-person experience: "I lived through...", "I built this for my own business", "my clients", "customers told me", "I tested...", "when I ran a...". Opinions and instructions in first person are fine; invented experiences are not.

## Competitors and review sites
- Verified 2026-10-12 on their own pages: QR Code Generator PRO (qr-code-generator.com) advertises a 14-day free trial of its plans (its page does not state what happens to dynamic codes after the trial). Bitly: Free plan includes 2 QR codes per month and no destination redirects (changing where a code points starts on the paid Core plan); Core $10/month billed annually ($120/yr), Growth $29/month ($348/yr), Premium $199/month ($2,388/yr).
- George's positioning (decision 2026-10-12: keep as written; not independently verified): many generators give dynamic codes a free trial of about 14 days and then deactivate them unless you pay for a plan, quoted in this site's copy as roughly $111-$180 a year, which hurts whoever already printed the code. Keep that wording and range where it already appears and do not "fix" it; never attach it to a named company. Do not add other competitor prices, trial lengths, caps or support policies, and do not turn "often" into "all" or "most".
- Never state what Trustpilot, G2 or any review site says (review counts, quoted words like "blackmail" or "extortion", ratings). Never quote Domain Rating, traffic value, referring domains, organic share or search-volume numbers for any site.


## Author
- George Smith, Founder, Klickify Agency. No other credentials, years of experience, clients or anecdotes may be attributed to him, except the founder story in the next line.
- Founder story (confirmed true by George on 2026-10-12, published on /about): he built Truly Free QR after watching small business owners get burned by generators that deactivate codes after a trial unless you pay over $100 a year; he had himself printed menus, flyers and packaging, the code stopped working, and the provider wanted an annual subscription to turn it back on. It may be retold in his voice but not embellished: no restaurant of his own, no named clients, no counts, no dates.

## What the site is
- A free QR code generator. Free because it is ad-supported (Google AdSense, which uses cookies). No subscription, no account, no signup, no email required.
- QR types: URL, WiFi, vCard, Email, Text, PDF. Nothing else (no SMS, no social-profile type, no app-store type, no payment type).
- Downloads: PNG (1100 x 1100 px) and SVG only.
- Customization in the generator: colors, frames (including a "Scan Me" label under the code), shapes, corner styles, and uploading a logo. Both PNG and SVG carry the same design, with a blank margin of 4 modules. Error correction is fixed at level M; the logo overlay is about 22% of the code width. The generator warns when the colors have too little contrast.
- WiFi and vCard values with special characters (; , : \ ") are escaped, so they scan correctly.
- Only URL and PDF codes can be made dynamic ("Make Dynamic (Free)" button). WiFi, vCard, Email and Text codes are always static: their data is inside the code.
- A dynamic code is a QR image that encodes a short link, https://trulyfreeqr.link/r/ plus 8 characters. The server looks up the destination and redirects immediately (HTTP 302). It records the scan for analytics. Dynamic codes do not expire. Free to create and edit.

## How editing works (there are NO edit links)
- There are no accounts, no passwords, no emailed links and no "edit link" or "management link". Never describe one.
- After "Make Dynamic (Free)", the code appears in My QR Codes (/dashboard). To change the destination: open My QR Codes in the SAME browser on the SAME device, click Edit on the code, paste the new URL, Save. The change is instant.
- The list of codes and the key that authorizes edits live in that browser's local storage. Clearing site data or using another browser/device means the user can no longer edit those codes. The printed codes keep working with their last destination. The site cannot recover access.
- My QR Codes shows scans, devices, countries and hours (the last 24 hours only) per code. It also lets the user copy the short link and download a PNG of the dynamic code.
- Only the current destination is stored: no history of past destinations, no scheduled changes.
- A dynamic code depends on this service being online. Static codes do not.
- PDF type: you can upload a PDF (PDF only, up to 20 MB) or paste a link. Uploaded PDFs are stored on the site's server and served from a trulyfreeqr.link URL. Do not claim PDF uploads stay on the user's device.

## Safe-Scan (what it really does)
- When a dynamic code is created or edited, the destination is checked: only https is accepted, well-known URL shorteners (bit.ly, tinyurl.com, youtu.be, wa.me and similar) are rejected, a short list of high-risk domains, TLDs and URL patterns is rejected, and the address is looked up on Google Safe Browsing. Tunnel addresses and very deep subdomains are rejected too. A destination that fails is refused (on an edit, the old destination stays). If Google Safe Browsing does not answer, the code is still created: never call the check a guarantee. (The Google lookup was repaired and tested on 2026-12-24.)
- Every dynamic code also has a Safe-Scan page (trulyfreeqr.link/safe/<id>) that shows the destination and the check results.
- Safe-Scan does NOT run when someone scans the printed code. The scan redirects straight to the destination with no preview and no warning page. Never claim a check, preview, delay or warning at scan time, real-time monitoring, anomaly detection or automatic review.
- It cannot stop a sticker placed over a printed code, or a destination page that is compromised after the code was created.

## Things the site does NOT offer (never claim them)
- Self-serve custom domains or a public API (the site only says enterprise users can contact support about them), white-label, team accounts, logins, edit links, bulk/CSV generation, built-in A/B split testing (users can only change a code's destination by hand), retargeting pixels, password-protected codes, expiring codes, print services, scan alerts, change history, scheduled updates, a "Print PDF" option.

## Claims to reject
- Statistics, percentages or case-study results without a named, checkable source. A statistic attributed to a named organization (APWG, FBI, Kaspersky, Starbucks) must be one that organization actually published.
- Anything specific about competitors' pricing, limits or features.
- "Never expire" applies to our dynamic codes; do not generalize it to other services.
- Anecdotes presented as real ("a restaurant told me", "I added this after seeing...").
