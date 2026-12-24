import type { NextConfig } from "next"
import path from "path"

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  async redirects() {
    return [
      {
        source: "/blog/best-free-qr-code-generator-2026",
        destination: "/blog/best-free-qr-code-generator",
        permanent: true,
      },
      {
        source: "/blog/dynamic-vs-static-qr-code",
        destination: "/blog/dynamic-vs-static-qr-codes",
        permanent: true,
      },
      {
        source: "/blog/qr-code-phishing-quishing-protect",
        destination: "/blog/qr-code-phishing-protection",
        permanent: true,
      },
      {
        source: "/blog/qr-codes-for-pharmacies-and-medical-supply-companies",
        destination: "/blog/qr-code-statistics",
        permanent: true,
      },
      {
        source: "/blog/qr-codes-for-spas-and-salons-booking-links-and-loyalty-progr",
        destination: "/blog/qr-code-statistics",
        permanent: true,
      },
      {
        source: "/blog/qr-codes-for-personal-trainers-and-health-coaches",
        destination: "/blog/qr-code-statistics",
        permanent: true,
      },
      {
        source: "/blog/qr-codes-for-childcare-centers-and-preschools",
        destination: "/blog/qr-code-statistics",
        permanent: true,
      },
      {
        source: "/blog/how-small-businesses-use-qr-codes-to-compete-with-larger-cha",
        destination: "/blog/free-dynamic-qr-code-generator-no-expiration",
        permanent: true,
      },
      {
        source: "/blog/how-to-use-qr-codes-in-email-campaigns",
        destination: "/blog/free-dynamic-qr-code-generator-no-expiration",
        permanent: true,
      },
      {
        source: "/blog/qr-code-market-size",
        destination: "/blog/qr-code-statistics",
        permanent: true,
      },
      {
        source: "/blog/qr-code-industry-usage",
        destination: "/blog/qr-code-statistics",
        permanent: true,
      },
      {
        source: "/blog/how-nike-uses-qr-codes",
        destination: "/blog/how-brands-use-qr-codes",
        permanent: true,
      },
      {
        source: "/blog/how-mcdonalds-uses-qr-codes",
        destination: "/blog/how-brands-use-qr-codes",
        permanent: true,
      },
      {
        source: "/blog/how-coca-cola-uses-qr-codes",
        destination: "/blog/how-brands-use-qr-codes",
        permanent: true,
      },
      {
        source: "/blog/how-to-create-qr-code-free",
        destination: "/blog/free-dynamic-qr-code-generator-no-expiration",
        permanent: true,
      },
      {
        source: "/blog/why-do-qr-codes-expire",
        destination: "/blog/qr-code-stopped-working",
        permanent: true,
      },
      {
        source: "/blog/qr-code-printing-tips-what-printers-get-right-and-wrong",
        destination: "/blog/qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor",
        permanent: true,
      },
      {
        source: "/blog/qr-codes-for-accountants-and-financial-advisors",
        destination: "/blog/qr-code-business-card-free",
        permanent: true,
      },
      {
        source: "/blog/qr-codes-for-insurance-agents-and-brokers",
        destination: "/blog/qr-code-business-card-free",
        permanent: true,
      },
      {
        source: "/permanent-qr-code-free",
        destination: "/dynamic-qr-code-generator",
        permanent: true,
      },
      {
        source: "/qr-code-no-subscription",
        destination: "/dynamic-qr-code-generator",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
