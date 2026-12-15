/* eslint-disable @next/next/no-img-element */
import Calculadora from "@/components/Calculadora";
import Consola, { BotonConsola } from "@/components/Consola";
import Cotizador from "@/components/Cotizador";
import CuadernoApp from "@/components/CuadernoApp";
import Demo from "@/components/Demo";
import { MobileBar, Spotlight, WhatsAppFab } from "@/components/Extras";
import Hero from "@/components/Hero";
import Icon from "@/components/Icon";
import Motion from "@/components/Motion";
import { LogoMaja, PixelRail } from "@/components/Pixel";
import Segmentos from "@/components/Segmentos";
import Vitrina from "@/components/Vitrina";
import { CUPOS, MES_CUPOS, REDES, SOCIOS, linkWhatsApp } from "@/components/contacto";
import { faqJsonLd, jsonLd } from "@/components/seo";

const CASOS = [
  {
    tag: "Mantenimiento industrial",
    t: "App de pañol",
    d: "Herramientas y EPP con precintos del 001 al 1000 y alertas por correo.",
    filas: [["Taladro #0311", "Prestado", "var(--cyan)"], ["Arnés #0098", "Disponible", "var(--green)"], ["Overol L", "3 un.", "var(--amber)"]],
  },
  {
    tag: "Mantenimiento industrial",
    t: "Gestión de personal",
    d: "Trabajadores y acreditaciones en un solo lugar, sin planillas sueltas.",
    filas: [["Altura física", "Vigente", "var(--green)"], ["Inducción", "Vence 12/01", "var(--amber)"], ["Examen ocupacional", "Falta", "var(--red)"]],
  },
  {
    tag: "Mantenimiento industrial",
    t: "Portal de postulación",
    d: "Postulantes suben datos, tallas, CV y cédula desde el celular.",
    filas: [["Postulaciones hoy", "12", "var(--cyan)"], ["Con CV", "11", "var(--green)"], ["Por revisar", "5", "var(--amber)"]],
  },
  {
    tag: "Pymes",
    t: "Catálogos digitales",
    d: "Para una papelería y una tienda de ropa que venden por WhatsApp.",
    filas: [["Productos", "148", "var(--cyan)"], ["Pedidos semana", "37", "var(--green)"], ["Más vendido", "Polerón", "var(--lav)"]],
  },
];

const TESIS = [
  { icon: "clipboard", t: "Metodología y estructura", d: "Definición del problema, objetivos, marco teórico y diseño metodológico alineados con las exigencias de tu carrera e institución.", ej: "Revisión de avances por capítulo" },
  { icon: "phone", t: "Asesoría en desarrollo de software", d: "Acompañamiento técnico en el diseño e implementación de la app, plataforma web o base de datos que propone tu proyecto, y en su documentación.", ej: "Arquitectura, pruebas y manual técnico" },
  { icon: "chart", t: "Análisis de datos e indicadores", d: "Procesamiento de encuestas y mediciones, análisis estadístico e indicadores técnicos como confiabilidad, costos y KPI, con gráficos listos para el informe.", ej: "Excel, Python y dashboards" },
  { icon: "check", t: "Redacción, formato y defensa", d: "Revisión de redacción y coherencia, citación en normas APA, formato institucional y preparación de la presentación ante la comisión.", ej: "Simulacro de defensa" },
];

const PASOS = [
  ["Diagnóstico gratis", "Vemos cómo trabajas y dónde pierdes tiempo."],
  ["Prototipo en 48 h", "Lo tocas en tu celular antes de pagar el desarrollo."],
  ["Precio cerrado", "Alcance, plazo y valor fijo, sin sorpresas."],
  ["Entrega y capacitación", "Cargamos tus datos y enseñamos a tu equipo."],
  ["Soporte mensual", "Respaldos, arreglos y mejoras."],
];

const FAQ: [string, string][] = [
  ["¿Cuánto cuesta?", "Depende de lo que necesites. Después del diagnóstico gratis te damos un precio cerrado, sin cobro por usuario y sin sorpresas."],
  ["¿Cuánto se demoran?", "Una landing, una semana. Una app como la de pañol, entre 3 y 6 semanas. Siempre ves un prototipo en 48 horas."],
  ["¿Cobran por usuario?", "No. Pagas el desarrollo y un soporte mensual fijo, tengas 5 o 500 usuarios."],
  ["¿De quién son el código y los datos?", "Tuyos. Dominios y servicios quedan a nombre de tu empresa."],
  ["¿Hacen asesoría de tesis?", "Sí. Asesoramos tesis y proyectos de título en metodología, desarrollo de software, análisis de datos, formato y preparación de la defensa. Armamos un plan a la medida de cada estudiante; la autoría siempre es del estudiante."],
  ["¿Dónde están?", "Somos de Iquique. Atendemos en Iquique y Alto Hospicio en persona, y al resto de Chile en línea o en terreno."],
  ["¿Trabajan fuera de Iquique?", "Sí, en todo Chile: en línea y con visitas a terreno cuando el proyecto lo pide."],
];

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqJsonLd(FAQ))} />
      <Motion />
      <Spotlight />
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>

      <div className="offer"><span className="cupos"><i /> {CUPOS} cupos</span> <span><strong>Diagnóstico gratis</strong><span className="o-long"> para empresas que nos escriban</span> en {MES_CUPOS}.</span> <a href="#cotizar">Pedir el mío</a></div>

      <nav className="nav">
        <div className="wrap nav-in">
          <a href="#inicio" aria-label="MAJA, inicio"><LogoMaja alto={32} /></a>
          <div className="nav-links">
            <a className="nl" href="#servicios">Servicios</a>
            <a className="nl" href="#calculadora">Calculadora</a>
            <a className="nl" href="#casos">Casos</a>
            <a className="nl" href="#calidad">Calidad</a>
            <a className="nl" href="#demo">Demo</a>
            <a className="nl" href="#tesis">Tesis</a>
            <BotonConsola />
            <a className="btn btn-primary btn-sm" href="#cotizar">Cotizar</a>
          </div>
        </div>
      </nav>

      <Hero />

      <section className="trust" data-reveal="">
        <div className="wrap trust-in">
          {[["wrench", "Terreno minero", "e ingeniería industrial"], ["users", "Sin cobro", "por usuario"], ["shield", "Soporte", "mensual y mejoras"], ["pin", "Todo Chile", "en línea y en terreno"]].map(([i, a, b]) => (
            <div className="trust-item" key={a}><span className="ico"><Icon name={i} /></span><span><strong>{a}</strong>{b}</span></div>
          ))}
        </div>
      </section>

      <CuadernoApp />

      <Segmentos />

      <Calculadora />

      <Vitrina />

      <section className="section" id="casos" data-reveal="">
        <div className="wrap">
          <p className="eyebrow">Casos reales</p>
          <h2 className="h2">Ya funcionando en terreno</h2>
          <div className="cases">
            {CASOS.map((c) => (
              <article className="case" key={c.t}>
                <div className="case-shot">
                  {c.filas.map(([a, b, col]) => (
                    <div className="row" key={a}><span>{a}</span><strong style={{ color: col }}>{b}</strong></div>
                  ))}
                </div>
                <div className="case-body">
                  <span className="tag">{c.tag}</span>
                  <h4>{c.t}</h4>
                  <p>{c.d}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section band" id="tesis" data-reveal="">
        <div className="wrap">
          <p className="eyebrow">Asesoría académica</p>
          <h2 className="h2">Asesoría de tesis y proyectos de título</h2>
          <p className="lead">Acompañamos a estudiantes universitarios y técnicos durante todo el desarrollo de su tesis, con un plan de trabajo a la medida de cada proyecto, para que llegues a la entrega y a la defensa con un trabajo sólido.</p>
          <div className="cards" style={{ marginTop: 32 }}>
            {TESIS.map((c, i) => (
              <div className="card" key={c.t} style={{ animationDelay: `${i * 60}ms` }}>
                <span className="ico"><Icon name={c.icon} /></span>
                <h4>{c.t}</h4>
                <p>{c.d}</p>
                <p className="ej">{c.ej}</p>
              </div>
            ))}
          </div>
          <p className="lead" style={{ maxWidth: 760 }}>Acompañamiento, no reemplazo: la autoría es tuya. Nuestro rol es guiarte y elevar la calidad técnica de tu trabajo.</p>
          <div style={{ marginTop: 22 }}>
            <a className="btn btn-primary" href={linkWhatsApp(SOCIOS[0].wa, SOCIOS[0].corto, "Quiero asesoría para mi tesis")} target="_blank" rel="noopener noreferrer">Pedir asesoría por WhatsApp</a>
          </div>
        </div>
      </section>

      <section className="section band" id="como" data-reveal="">
        <div className="wrap">
          <p className="eyebrow">Cómo trabajamos</p>
          <h2 className="h2">De tu problema a tu app en 5 pasos</h2>
          <div className="steps">
            {PASOS.map(([t, d], i) => (
              <div className="step" key={t}><span className="n">{i + 1}</span><h4>{t}</h4><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <Demo />

      <section className="section band" id="equipo" data-reveal="">
        <div className="wrap">
          <p className="eyebrow">Quiénes somos</p>
          <h2 className="h2">Terreno e ingeniería, una misma forma de resolver</h2>
          <div className="team">
            <div className="person">
              <span className="avatar">JA</span>
              <div>
                <span className="role">Socio fundador · Mantenimiento industrial y soluciones para terreno</span>
                <h4>Jance Aguilera</h4>
                <p>Estudiante de Ingeniería en Mantenimiento Industrial en INACAP, con formación en IA para empresas en la Universidad de Chile. Desde 2019 trabaja en mantención de planta en faenas mineras como Sierra Gorda, Lomas Bayas y QB2. Actualmente se enfoca en preparar ofertas técnicas y desarrollar apps para terreno que ordenan el trabajo de mantenimiento.</p>
                <div className="badges"><span className="badge">Mantención de planta</span><span className="badge">Ofertas técnicas</span><span className="badge">Apps para terreno</span></div>
              </div>
            </div>
            <div className="person">
              <span className="avatar">MA</span>
              <div>
                <span className="role">Socio fundador · Estrategia operacional y automatización</span>
                <h4>Marcos Andrade</h4>
                <p>Ingeniero Civil Industrial de la Universidad Arturo Prat, con experiencia en optimización de operaciones, procesos y costos industriales. Ha impulsado mejoras en eficiencia y consumo de combustible. Actualmente se enfoca en desarrollar licitaciones competitivas, generar ahorros y automatizar procesos para mejorar la productividad empresarial.</p>
                <div className="badges"><span className="badge">Licitaciones</span><span className="badge">Ahorro de costos</span><span className="badge">Automatización</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Cotizador />

      <section className="section" id="preguntas" data-reveal="" style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: 900 }}>
          <p className="eyebrow">Preguntas frecuentes</p>
          <h2 className="h2" style={{ marginBottom: 20 }}>Lo que nos preguntan antes de partir</h2>
          {FAQ.map(([q, a]) => (
            <details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </section>

      <footer className="footer">
        <div className="wrap footer-in">
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}><img src="/maja-logo.svg" alt="MAJA" width={46} height={20} style={{ height: 20, width: "auto" }} /> MAJA · Iquique, Chile · <a href="/desarrollo-web-iquique" style={{ color: "inherit" }}>Desarrollo web en Iquique</a></span>
          <span style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
            {REDES.map((r) => (
              <a key={r.nombre} href={r.url} target="_blank" rel="noopener noreferrer" aria-label={`${r.nombre} de MAJA (${r.usuario})`} style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "inherit" }}>
                <Icon name={r.icon} size={18} /> {r.usuario}
              </a>
            ))}
            <span>Fotos: Unsplash</span>
          </span>
        </div>
      </footer>

      <PixelRail />
      <Consola />
      <WhatsAppFab />
      <MobileBar />
    </main>
  );
}
