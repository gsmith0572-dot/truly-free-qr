import AuthorBox from "@/components/blog/AuthorBox";
import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"

const TITLE = "Generador de Códigos QR Gratis: Comparativa y Pasos"
const DESCRIPTION = "Qué generador de códigos QR gratis elegir según lo que necesitas: códigos estáticos o dinámicos, con o sin cuenta, y cómo crear el tuyo paso a paso."
const PAGE_URL = "https://trulyfreeqr.com/blog/generador-codigos-qr-gratis"

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, type: "article" },
}

const FAQS = [
  { q: "¿Los códigos QR gratis caducan?", a: "Los estáticos no. Los dinámicos duran lo que decida el servicio que los mantiene. Los de Truly Free QR no caducan, pero necesitan que el servicio esté en línea." },
  { q: "¿Necesito registrarme?", a: "No. Los códigos dinámicos quedan guardados en My QR Codes, en el navegador que usaste." },
  { q: "¿Qué estadísticas incluye?", a: "Escaneos totales y únicos, porcentaje desde móviles, países y actividad de las últimas 24 horas. Solo para códigos dinámicos." },
  { q: "¿Sirve para WiFi?", a: "Sí. Escribes el nombre de la red, la contraseña y el tipo de seguridad. Es un código estático: si cambias la contraseña, tienes que imprimir otro." },
]

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Generador de Códigos QR Gratis: Comparativa y Pasos",
  description: DESCRIPTION,
  datePublished: "2026-05-05",
  dateModified: "2026-12-24",
  mainEntityOfPage: PAGE_URL,
  inLanguage: "es",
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

export default function ArticleGeneradorCodigosQrGratis() {
  return (
    <div lang="es" style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f7fafc", minHeight: "100vh", color: "#181c1e" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />

      <div style={{ background: "linear-gradient(160deg,#08122a 0%,#0c1e45 55%,#08122a 100%)", color: "#fff", padding: "56px 20px 44px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", background: "rgba(22,163,74,0.15)", border: "1px solid rgba(22,163,74,0.3)", borderRadius: 2, padding: "4px 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#4ade80", marginBottom: 20 }}>COMPARATIVA</div>
          <h1 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.12, margin: "0 0 18px" }}>Generador de Códigos QR Gratis: Comparativa y Pasos</h1>
          <p className="aeo-capsule" style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", lineHeight: 1.65, margin: "0 0 24px" }}>Truly Free QR es un generador de códigos QR gratis y sin cuenta. Crea códigos estáticos (URL, WiFi, vCard, email, texto y PDF) y dinámicos (solo URL y PDF), que no caducan y cuyo destino puedes cambiar después de imprimir. El límite: solo puedes editarlos desde el mismo navegador donde los creaste.</p>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Actualizado el 24 de diciembre de 2026 · George Smith</div>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32, paddingBottom: 24, borderBottom: "1px solid rgba(74,85,104,0.1)" }}>
          <Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} />
          <div><span style={{ fontSize: 14, fontWeight: 600, color: "#181c1e" }}>George Smith</span><span style={{ fontSize: 13, color: "#718096" }}> — Founder, Klickify Agency</span></div>
        </div>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Comparativa de generadores gratis</h2>
          <p style={pStyle}>Truly Free QR es nuestra herramienta, así que no somos neutrales. Consultamos las páginas oficiales de las demás el 23 de diciembre de 2026.</p>
          <div style={{ overflowX: "auto", background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", marginBottom: 16 }}>
            <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 660 }}>
              <thead>
                <tr>
                  <th scope="col" style={thStyle}>Herramienta</th>
                  <th scope="col" style={thStyle}>Códigos gratis</th>
                  <th scope="col" style={thStyle}>¿Cuenta?</th>
                  <th scope="col" style={thStyle}>¿Se editan tras imprimir?</th>
                  <th scope="col" style={thStyle}>Descargas</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Truly Free QR (la nuestra)</th>
                  <td style={tdStyle}>Estáticos y dinámicos</td>
                  <td style={tdStyle}>No</td>
                  <td style={tdStyle}>Sí, los de URL y PDF, desde el mismo navegador</td>
                  <td style={tdStyle}>PNG, SVG</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}><a href="https://www.the-qrcode-generator.com/pricing" target="_blank" rel="noopener noreferrer" style={aStyle}>TQRCG</a></th>
                  <td style={tdStyle}>Estáticos sin límite y 2 dinámicos (con anuncios)</td>
                  <td style={tdStyle}>Sí, para los dinámicos</td>
                  <td style={tdStyle}>Sí, los 2 dinámicos</td>
                  <td style={tdStyle}><a href="https://www.the-qrcode-generator.com/" target="_blank" rel="noopener noreferrer" style={aStyle}>PNG, SVG</a></td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}><a href="https://www.qrcode-monkey.com/" target="_blank" rel="noopener noreferrer" style={aStyle}>QRCode Monkey</a></th>
                  <td style={tdStyle}>Estáticos</td>
                  <td style={tdStyle}>No lo indica</td>
                  <td style={tdStyle}>No</td>
                  <td style={tdStyle}>PNG, SVG, PDF, EPS</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}><a href="https://www.adobe.com/express/feature/image/qr-code-generator" target="_blank" rel="noopener noreferrer" style={aStyle}>Adobe Express</a></th>
                  <td style={tdStyle}>Estáticos</td>
                  <td style={tdStyle}>No lo indica</td>
                  <td style={tdStyle}>No</td>
                  <td style={tdStyle}>PNG, JPEG, PDF</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={pStyle}>Si tu enlace no va a cambiar, cualquiera de las cuatro sirve. Si tu imprenta pide un PDF o un EPS, QRCode Monkey te conviene más que la nuestra. Sus archivos PDF y EPS no incluyen el logo ni el diseño; el SVG sí. Si quieres editar uno o dos códigos desde varios dispositivos, TQRCG encaja mejor porque usa una cuenta.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Estático y dinámico, en dos frases</h2>
          <p style={pStyle}>Un código estático lleva el contenido dentro del dibujo: funciona siempre y no se puede cambiar. Uno dinámico lleva un enlace corto que nuestro servidor redirige a tu página, por eso puedes cambiar el destino y ver cuántas veces se escanea.</p>
          <p style={pStyle}>Los códigos de WiFi, vCard, email y texto son siempre estáticos.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Cómo crear tu código</h2>
          <ol style={{ ...listStyle, listStyleType: "decimal" }}>
            <li style={{ marginBottom: 8 }}>Abre el <Link href="/" style={aStyle}>generador</Link> y elige el tipo de código.</li>
            <li style={{ marginBottom: 8 }}>Rellena los campos. La vista previa se dibuja sola.</li>
            <li style={{ marginBottom: 8 }}>Elige colores, marco, formas y, si quieres, un logo. Si el contraste es bajo, verás un aviso.</li>
            <li style={{ marginBottom: 8 }}>Si el enlace puede cambiar, pulsa «Make Dynamic (Free)».</li>
            <li style={{ marginBottom: 8 }}>Descarga el PNG (1100 × 1100 píxeles) o el SVG. Hazlo después del paso anterior: el archivo descargado antes contiene tu dirección directa y no se podrá editar.</li>
            <li style={{ marginBottom: 8 }}>Escanéalo antes de imprimir y mira qué enlace muestra.</li>
          </ol>
          <p style={pStyle}>Para cambiar el destino más adelante, abre <Link href="/dashboard" style={aStyle}>My QR Codes</Link> en el mismo navegador y pulsa «Edit». Si borras los datos del navegador, el código seguirá funcionando con su último destino, pero ya no podrás editarlo.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Qué revisar antes de imprimir</h2>
          <p style={pStyle}>Muchos generadores dan a los códigos dinámicos una prueba de unos 14 días y luego los desactivan si no pagas, a menudo entre 111 y 180 dólares al año. Lee las condiciones de la herramienta que uses antes de mandar nada a la imprenta.</p>
          <p style={pStyle}>En Truly Free QR no hay prueba ni plan de pago. El sitio está pensado para financiarse con publicidad, no con suscripciones. Aun así, un código dinámico depende de que nuestro servicio esté en línea. Para algo que deba durar muchos años sin depender de nadie, usa uno estático hacia una página de tu propia web.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Preguntas frecuentes</h2>
          {FAQS.map((f) => (
            <div key={f.q} style={cardStyle}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#181c1e", marginBottom: 8 }}>{f.q}</div>
              <div className="aeo-answer" style={{ fontSize: 14, color: "#4a5568", lineHeight: 1.65 }}>{f.a}</div>
            </div>
          ))}
        </section>

        <div style={{ background: "linear-gradient(160deg,#08122a,#0c1e45)", borderRadius: 12, padding: "40px 28px", textAlign: "center", color: "#fff", marginBottom: 40 }}>
          <h2 style={{ fontSize: "clamp(18px,3vw,26px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 10px" }}>Crea tu código QR</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", margin: "0 0 24px" }}>Gratis y sin cuenta. Los códigos dinámicos de URL y PDF no caducan.</p>
          <Link href="/" style={{ display: "inline-block", padding: "13px 32px", background: "linear-gradient(135deg,#0058c3,#0070f3)", color: "#fff", borderRadius: 4, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>Crear un código QR gratis</Link>
        </div>

        <div style={{ borderTop: "1px solid rgba(74,85,104,0.09)", paddingTop: 32 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#718096", marginBottom: 16 }}>ARTÍCULOS RELACIONADOS</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Link href="/blog/codigo-qr-menu-restaurante" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Código QR para el menú de un restaurante</Link>
            <Link href="/blog/best-free-qr-code-generator" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Best Free QR Code Generators Compared (en inglés)</Link>
            <Link href="/blog/dynamic-vs-static-qr-codes" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Dynamic vs Static QR Codes (en inglés)</Link>
          </div>
        </div>
      </div>

      <footer style={{ background: "#fff", borderTop: "1px solid rgba(74,85,104,0.09)", padding: "24px 20px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontSize: 12, color: "#718096" }}>
          <span>2026 Truly Free QR</span>
          <div style={{ display: "flex", gap: 20 }}>
            <Link href="/" style={{ color: "#718096", textDecoration: "none" }}>Generador</Link>
            <Link href="/blog" style={{ color: "#718096", textDecoration: "none" }}>Blog</Link>
            <Link href="/about" style={{ color: "#718096", textDecoration: "none" }}>Sobre nosotros</Link>
            <Link href="/privacy-policy" style={{ color: "#718096", textDecoration: "none" }}>Privacidad</Link>
          </div>
        </div>

        <AuthorBox />
      </footer>
    </div>
  )
}
