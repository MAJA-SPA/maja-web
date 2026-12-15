import type { Metadata } from "next";
import Icon from "@/components/Icon";
import { LogoMaja } from "@/components/Pixel";
import { CORREO, CUPOS, MES_CUPOS, REDES, SOCIOS, linkWhatsApp } from "@/components/contacto";
import { SITE_URL, jsonLd } from "@/components/seo";

const titulo = "Desarrollo web y apps en Iquique";
const descripcion =
  "Páginas web, catálogos digitales, apps y sistemas de gestión a medida para pymes de Iquique y Alto Hospicio, y apps para mantenimiento y faenas mineras de Tarapacá. Diagnóstico gratis.";

export const metadata: Metadata = {
  title: "Páginas web y apps en Iquique para pymes y minería",
  description: descripcion,
  alternates: { canonical: "/desarrollo-web-iquique" },
  openGraph: { url: "/desarrollo-web-iquique", title: `${titulo} · MAJA`, description: descripcion },
};

const SERVICIOS = [
  {
    icon: "phone",
    t: "Páginas web para pymes de Iquique",
    d: "Tu negocio en Google y en el celular de tus clientes: página web o catálogo digital con tus productos, horarios y botón directo a WhatsApp. Pensado para tiendas, restoranes, salones y servicios de Iquique y Alto Hospicio.",
  },
  {
    icon: "clipboard",
    t: "Apps y sistemas de gestión",
    d: "Deja el cuaderno y las planillas sueltas: agenda de reservas, inventario, ingresos y egresos, fichas de clientes y comisiones del personal en una sola app.",
  },
  {
    icon: "wrench",
    t: "Apps para mantenimiento y minería",
    d: "Apps para contratistas y empresas de mantenimiento de Tarapacá: pañol de herramientas y EPP, acreditaciones del personal y control de paradas de planta.",
  },
  {
    icon: "chart",
    t: "Contenido con IA para tu negocio",
    d: "Piezas para redes sociales hechas con inteligencia artificial, para que tu pyme se vea profesional sin pagar una agencia.",
  },
];

const RAZONES = [
  ["Somos de Iquique", "Nos juntamos contigo en persona, conocemos el comercio local y la realidad de las faenas del norte."],
  ["Diagnóstico gratis", `Vemos cómo trabajas hoy y qué te conviene. Este mes de ${MES_CUPOS} quedan ${CUPOS} cupos.`],
  ["Prototipo en 48 horas", "Lo pruebas en tu celular antes de pagar el desarrollo."],
  ["Precio cerrado y sin cobro por usuario", "Sabes desde el inicio cuánto pagas. El código y los datos son tuyos."],
];

const servicioJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: titulo,
  serviceType: "Desarrollo web y de aplicaciones",
  url: `${SITE_URL}/desarrollo-web-iquique`,
  description: descripcion,
  provider: { "@id": `${SITE_URL}/#maja` },
  areaServed: [
    { "@type": "City", name: "Iquique" },
    { "@type": "City", name: "Alto Hospicio" },
    { "@type": "AdministrativeArea", name: "Región de Tarapacá" },
  ],
};

const migas = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "MAJA", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: titulo, item: `${SITE_URL}/desarrollo-web-iquique` },
  ],
};

export default function DesarrolloWebIquique() {
  const [jance, marcos] = SOCIOS;
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(servicioJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(migas)} />
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>

      <nav className="nav">
        <div className="wrap nav-in">
          <a href="/" aria-label="MAJA, inicio"><LogoMaja alto={32} /></a>
          <div className="nav-links">
            <a className="nl" href="/#servicios">Servicios</a>
            <a className="nl" href="/#casos">Casos</a>
            <a className="btn btn-primary btn-sm" href="/#cotizar">Cotizar</a>
          </div>
        </div>
      </nav>

      <header className="section" style={{ paddingTop: 140 }}>
        <div className="wrap">
          <p className="eyebrow">Iquique · Alto Hospicio · Tarapacá</p>
          <h1 style={{ marginTop: 14, fontSize: "clamp(2.2rem, 5vw, 3.6rem)", lineHeight: 1.08 }}>{titulo}</h1>
          <p className="lead" style={{ maxWidth: 720 }}>
            En MAJA hacemos páginas web, catálogos digitales, apps y sistemas de gestión a medida. Somos un equipo de Iquique que
            trabaja con pymes de la ciudad y con empresas de mantenimiento y contratistas mineros del norte y de todo Chile.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href={linkWhatsApp(jance.wa, jance.corto, "Quiero una página web")} target="_blank" rel="noopener noreferrer">
              Escribir a {jance.corto} por WhatsApp <Icon name="arrow" size={18} />
            </a>
            <a className="btn btn-ghost" href="/#cotizar">Cotizar en 1 minuto</a>
          </div>
        </div>
      </header>

      <section className="section band">
        <div className="wrap">
          <p className="eyebrow">Qué hacemos</p>
          <h2 className="h2">Páginas web y apps a medida, hechas en Iquique</h2>
          <div className="cards" style={{ marginTop: 32 }}>
            {SERVICIOS.map((c) => (
              <div className="card" key={c.t}>
                <span className="ico"><Icon name={c.icon} /></span>
                <h3 style={{ fontSize: "1.1rem" }}>{c.t}</h3>
                <p>{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="eyebrow">Por qué MAJA</p>
          <h2 className="h2">Un equipo local, con precio claro</h2>
          <div className="steps">
            {RAZONES.map(([t, d], i) => (
              <div className="step" key={t}><span className="n">{i + 1}</span><h3 style={{ fontSize: "1.05rem" }}>{t}</h3><p>{d}</p></div>
            ))}
          </div>
          <p className="lead" style={{ marginTop: 28 }}>
            ¿Quieres ver trabajos reales? Revisa los <a href="/#casos" style={{ color: "var(--cyan)" }}>casos que ya funcionan en terreno</a> y las{" "}
            <a href="/#calidad" style={{ color: "var(--cyan)" }}>apps que construimos</a>.
          </p>
        </div>
      </section>

      <section className="section band">
        <div className="wrap">
          <p className="eyebrow">Contacto</p>
          <h2 className="h2">Conversemos sobre tu página web o tu app</h2>
          <ul className="contact-list" style={{ listStyle: "none", padding: 0, lineHeight: 2 }}>
            {[jance, marcos].map((s) => (
              <li key={s.wa}>
                <a href={linkWhatsApp(s.wa, s.corto)} target="_blank" rel="noopener noreferrer">{s.nombre}: {s.telefono} (WhatsApp)</a>
              </li>
            ))}
            <li><a href={`mailto:${CORREO}`}>{CORREO}</a></li>
            {REDES.map((r) => (
              <li key={r.nombre}><a href={r.url} target="_blank" rel="noopener noreferrer">{r.nombre}: {r.usuario}</a></li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap footer-in">
          <span>MAJA · Iquique, Chile</span>
          <a href="/" style={{ color: "inherit" }}>Volver al inicio</a>
        </div>
      </footer>
    </main>
  );
}
