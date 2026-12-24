import AuthorBox from "@/components/blog/AuthorBox";
import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"

const TITLE = "Código QR para el Menú de un Restaurante, Gratis"
const DESCRIPTION = "Cómo crear gratis el código QR del menú de tu restaurante, cuándo basta uno estático, cómo cambiar la carta sin reimprimir y a qué tamaño imprimirlo."
const PAGE_URL = "https://trulyfreeqr.com/blog/codigo-qr-menu-restaurante"

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, type: "article" },
}

const FAQS = [
  { q: "¿Cuánto cuesta el código QR de un menú?", a: "En Truly Free QR no cuesta nada, ni el estático ni el dinámico, y no hace falta cuenta. Solo pagas la impresión." },
  { q: "¿Tengo que cambiar el código si cambian los precios?", a: "No, si editas la misma página o si tu código es dinámico. Solo hay que imprimir otro cuando el código es estático y la dirección del menú cambia." },
  { q: "¿Puedo editar el código desde otro teléfono?", a: "No. Solo se edita desde el navegador y el dispositivo donde lo creaste." },
  { q: "¿El código caduca?", a: "No. El dinámico necesita que nuestro servicio esté en línea; el estático no pasa por nuestro servicio, salvo que abra un PDF que subiste aquí." },
]

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Código QR para el Menú de un Restaurante, Gratis",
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

export default function ArticleCodigoQrMenuRestaurante() {
  return (
    <div lang="es" style={{ fontFamily: "Inter, system-ui, sans-serif", background: "#f7fafc", minHeight: "100vh", color: "#181c1e" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }} />

      <div style={{ background: "linear-gradient(160deg,#08122a 0%,#0c1e45 55%,#08122a 100%)", color: "#fff", padding: "56px 20px 44px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div style={{ display: "inline-flex", background: "rgba(22,163,74,0.15)", border: "1px solid rgba(22,163,74,0.3)", borderRadius: 2, padding: "4px 12px", fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#4ade80", marginBottom: 20 }}>GUÍA PARA RESTAURANTES</div>
          <h1 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.12, margin: "0 0 18px" }}>Código QR para el Menú de un Restaurante, Gratis</h1>
          <p className="aeo-capsule" style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", lineHeight: 1.65, margin: "0 0 24px" }}>Para crear gratis el código QR de tu menú, publica la carta en una página web o en PDF, pega el enlace en el <Link href="/" style={{ color: "#93c5fd", fontWeight: 600 }}>generador</Link> y descarga la imagen. No necesitas cuenta. Si la dirección del menú puede cambiar, conviértelo en dinámico antes de descargarlo: así cambias el destino sin reimprimir, siempre desde el mismo navegador donde lo creaste.</p>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Actualizado el 24 de diciembre de 2026 · George Smith</div>
        </div>
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "48px 20px 64px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32, paddingBottom: 24, borderBottom: "1px solid rgba(74,85,104,0.1)" }}>
          <Image src="/george-smith.png" alt="George Smith" width={36} height={36} style={{ borderRadius: "50%", objectFit: "cover" }} />
          <div><span style={{ fontSize: 14, fontWeight: 600, color: "#181c1e" }}>George Smith</span><span style={{ fontSize: 13, color: "#718096" }}> — Founder, Klickify Agency</span></div>
        </div>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>¿Estático o dinámico?</h2>
          <p style={pStyle}>Lo que importa es si cambia la <strong>dirección</strong> del menú, no si cambian los platos.</p>
          <div style={{ overflowX: "auto", background: "#fff", borderRadius: 8, border: "1px solid rgba(74,85,104,0.09)", marginBottom: 16 }}>
            <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 320 }}>
              <thead>
                <tr>
                  <th scope="col" style={thStyle}>Tu caso</th>
                  <th scope="col" style={thStyle}>Qué código usar</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Tu menú está en una página de tu web que siempre tiene la misma dirección</th>
                  <td style={tdStyle}>Estático. Editas la página y el código sigue igual</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Subes un PDF nuevo cada vez y el enlace cambia</th>
                  <td style={tdStyle}>Dinámico. Cambias el destino y no reimprimes</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>Quieres saber cuántas veces se escanea</th>
                  <td style={tdStyle}>Dinámico. Un código estático no se puede contar</td>
                </tr>
                <tr>
                  <th scope="row" style={{ ...tdStyle, textAlign: "left", fontWeight: 700, color: "#181c1e" }}>No quieres depender de ningún servicio externo</th>
                  <td style={tdStyle}>Estático, hacia una página de tu propia web</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={pStyle}>Un código dinámico pasa por nuestro servicio, así que necesita que esté en línea. No caduca. Uno estático no depende de nosotros (salvo que abra un PDF subido aquí), pero no se puede modificar después de imprimir.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Cómo crearlo, paso a paso</h2>
          <ol style={{ ...listStyle, listStyleType: "decimal" }}>
            <li style={{ marginBottom: 8 }}><strong>Publica la carta.</strong> Sirve una página web o un PDF. También puedes subir el PDF (hasta 20 MB) en la pestaña PDF del generador. Ábrela en un teléfono y comprueba que se lee sin ampliar.</li>
            <li style={{ marginBottom: 8 }}><strong>Pega el enlace</strong> en la pestaña URL. Si subiste el PDF, sigue en la pestaña PDF. La vista previa aparece sola.</li>
            <li style={{ marginBottom: 8 }}><strong>Elige el diseño.</strong> Hay seis colores de código, seis fondos, marcos (uno dice «Scan Me», en inglés), formas y la opción de añadir tu logo. Usa un código oscuro sobre fondo claro.</li>
            <li style={{ marginBottom: 8 }}><strong>Pulsa «Make Dynamic (Free)»</strong> si quieres poder cambiar el enlace más adelante.</li>
            <li style={{ marginBottom: 8 }}><strong>Descarga después de ese paso,</strong> no antes. El SVG es la mejor opción para imprimir; el PNG mide 1100 × 1100 píxeles.</li>
            <li style={{ marginBottom: 8 }}><strong>Pruébalo impreso,</strong> en la mesa y con la luz real del local, con dos o tres teléfonos.</li>
          </ol>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Cómo cambiar la carta sin reimprimir</h2>
          <p style={pStyle}>Abre <Link href="/dashboard" style={aStyle}>My QR Codes</Link> en el mismo navegador y dispositivo, pulsa «Edit», pega el enlace nuevo y guarda. El siguiente escaneo ya abre la carta nueva. Si tu carta es un PDF, súbelo primero en la pestaña PDF del generador y copia la dirección que aparece en el campo del enlace.</p>
          <p style={pStyle}>No hay cuentas ni contraseñas: la clave para editar está guardada en ese navegador. Si borras sus datos o cambias de dispositivo, ya no podrás editar el código, aunque seguirá abriendo el último destino. Usa un equipo del restaurante, no el teléfono de un empleado.</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>Tamaño y colocación</h2>
          <p style={pStyle}>Divide la distancia de escaneo entre 10. En una mesa, a unos 30 cm, el código debe medir unos 3 cm de ancho. En un cartel que se lee a 2 metros, unos 20 cm. De cerca, nunca menos de 2 cm.</p>
          <p style={pStyle}>Evita los plastificados muy brillantes, que reflejan la luz, y revisa las mesas de vez en cuando por si alguien ha pegado otro código encima. Escribe debajo qué abre, por ejemplo «Ver la carta».</p>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={h2Style}>¿Quieren los clientes un menú en QR?</h2>
          <p style={pStyle}>Muchos lo aceptan, pero no todos. En una encuesta de la <a href="https://go.restaurant.org/rs/078-ZLA-461/images/NatRestAssoc_TechLandscapeReport_2024.pdf" target="_blank" rel="noopener noreferrer" style={aStyle}>National Restaurant Association</a> de Estados Unidos, de 2024, el 59% de los clientes de restaurantes con servicio de mesa dijo que consultaría la carta en su teléfono con un código QR. Entre los millennials fue el 78%; entre los baby boomers, el 30%.</p>
          <p style={pStyle}>La pregunta era si lo usarían, no si lo prefieren a la carta impresa. Por eso conviene tener algunas cartas en papel para quien las pida.</p>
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
          <h2 style={{ fontSize: "clamp(18px,3vw,26px)", fontWeight: 800, letterSpacing: "-0.02em", margin: "0 0 10px" }}>Crea el código de tu menú</h2>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", margin: "0 0 24px" }}>Gratis y sin cuenta.</p>
          <Link href="/" style={{ display: "inline-block", padding: "13px 32px", background: "linear-gradient(135deg,#0058c3,#0070f3)", color: "#fff", borderRadius: 4, fontSize: 14, fontWeight: 700, textDecoration: "none" }}>Crear el código QR</Link>
        </div>

        <div style={{ borderTop: "1px solid rgba(74,85,104,0.09)", paddingTop: 32 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#718096", marginBottom: 16 }}>ARTÍCULOS RELACIONADOS</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Link href="/blog/generador-codigos-qr-gratis" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>Generador de códigos QR gratis: comparativa y pasos</Link>
            <Link href="/blog/qr-code-restaurant-menu-free" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>QR Codes for Restaurant Menus (en inglés)</Link>
            <Link href="/blog/qr-code-size-guide-minimum-size-for-print-fabric-and-outdoor" style={{ textDecoration: "none", fontSize: 14, fontWeight: 600, color: "#0058c3" }}>QR Code Size Guide (en inglés)</Link>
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
