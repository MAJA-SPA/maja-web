/* eslint-disable @next/next/no-img-element */
import Calculadora from "@/components/Calculadora";
import Cotizador from "@/components/Cotizador";
import { MobileBar, Spotlight, WhatsAppFab } from "@/components/Extras";
import Hero from "@/components/Hero";
import Icon from "@/components/Icon";
import Motion from "@/components/Motion";
import Segmentos from "@/components/Segmentos";
import { SOCIOS, linkWhatsApp } from "@/components/contacto";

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

const PASOS = [
  ["Diagnóstico gratis", "Vemos cómo trabajas y dónde pierdes tiempo."],
  ["Prototipo en 48 h", "Lo tocas en tu celular antes de pagar el desarrollo."],
  ["Precio cerrado", "Alcance, plazo y valor fijo. 50 % al partir."],
  ["Entrega y capacitación", "Cargamos tus datos y enseñamos a tu equipo."],
  ["Soporte mensual", "Respaldos, arreglos y mejoras."],
];

const PRECIOS = [
  { n: "Landing para pyme", p: "$150.000", s: "Soporte desde $15.000/mes", i: ["Diseño a tu marca", "WhatsApp y mapa", "Lista en 1 semana"] },
  { n: "Portal de postulación", p: "$250.000", s: "Soporte desde $30.000/mes", i: ["Datos, tallas, CV y cédula", "Todo llega ordenado a RR.HH.", "Desde el celular"] },
  { n: "Control de pañol", p: "$600.000", s: "Soporte desde $60.000/mes", i: ["Herramientas y EPP", "Perfiles y alertas", "Sin cobro por usuario"], hot: true },
  { n: "OT y plan preventivo", p: "$900.000", s: "Soporte desde $80.000/mes", i: ["Órdenes con fotos y firma", "Mantención agendada", "Historial por equipo"] },
];

const FAQ = [
  ["¿Los precios incluyen IVA?", "No. Son valores netos desde; el precio final queda cerrado después del diagnóstico."],
  ["¿Cuánto se demoran?", "Una landing, una semana. Una app como la de pañol, entre 3 y 6 semanas. Siempre ves un prototipo en 48 horas."],
  ["¿Cobran por usuario?", "No. Pagas el desarrollo y un soporte mensual fijo, tengas 5 o 500 usuarios."],
  ["¿De quién son el código y los datos?", "Tuyos. Dominios y servicios quedan a nombre de tu empresa."],
  ["¿Trabajan fuera de Iquique?", "Sí, en todo Chile: en línea y con visitas a terreno cuando el proyecto lo pide."],
];

export default function Home() {
  return (
    <main>
      <Motion />
      <Spotlight />
      <div className="aurora" aria-hidden="true"><i /><i /><i /></div>

      <nav className="nav">
        <div className="wrap nav-in">
          <a href="#inicio" aria-label="MAJA, inicio"><img src="/maja-logo.svg" alt="MAJA" width={74} height={32} style={{ height: 32, width: "auto" }} /></a>
          <div className="nav-links">
            <a className="nl" href="#servicios">Servicios</a>
            <a className="nl" href="#calculadora">Calculadora</a>
            <a className="nl" href="#casos">Casos</a>
            <a className="nl" href="#precios">Precios</a>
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

      <Segmentos />

      <Calculadora />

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

      <section className="section" id="precios" data-reveal="">
        <div className="wrap">
          <p className="eyebrow">Precios de referencia</p>
          <h2 className="h2">Precio cerrado, sin sorpresas</h2>
          <p className="lead">Valores netos desde. 50 % al aprobar y 50 % contra entrega.</p>
          <div className="prices">
            {PRECIOS.map((x) => (
              <div className={`price${x.hot ? " hot" : ""}`} key={x.n}>
                {x.hot && <span className="pill pill-cyan" style={{ alignSelf: "flex-start" }}>Más pedido</span>}
                <p style={{ color: "var(--muted)" }}>{x.n}</p>
                <p className="amt">{x.p}</p>
                <p className="sub">{x.s}</p>
                <ul>{x.i.map((it) => <li key={it}><Icon name="check" size={16} />{it}</li>)}</ul>
                <a className={`btn ${x.hot ? "btn-primary" : "btn-ghost"} btn-sm`} href={linkWhatsApp(SOCIOS[0].wa, SOCIOS[0].corto, `Me interesa: ${x.n}`)} target="_blank" rel="noopener noreferrer">Cotizar este</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section band" id="equipo" data-reveal="">
        <div className="wrap">
          <p className="eyebrow">Quiénes somos</p>
          <h2 className="h2">Terreno e ingeniería, una misma forma de resolver</h2>
          <div className="team">
            <div className="person">
              <span className="avatar">JA</span>
              <div>
                <span className="role">Socio fundador · Mantenimiento y terreno</span>
                <h4>Jance Aguilera</h4>
                <p>Técnico en Mantención Mecánica (INACAP), estudiante de Ingeniería en Mantenimiento Industrial y cursando IA para empresas en la U. de Chile. Desde 2019 en faenas como Sierra Gorda, Lomas Bayas y QB2.</p>
                <div className="badges"><span className="badge">Mantención de planta</span><span className="badge">Ofertas técnicas</span><span className="badge">Apps para terreno</span></div>
              </div>
            </div>
            <div className="person">
              <span className="avatar">MA</span>
              <div>
                <span className="role">Socio fundador · Procesos y gestión</span>
                <h4>Marcos Andrade</h4>
                <p>Ingeniero Civil Industrial (Universidad Arturo Prat, Iquique). Optimizó procesos, costos y combustible en la Compañía de Servicios Industriales (CSI). Hoy gestiona licitaciones y automatiza procesos.</p>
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
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}><img src="/maja-logo.svg" alt="MAJA" width={46} height={20} style={{ height: 20, width: "auto" }} /> MAJA · Chile</span>
          <span>Fotos: Unsplash</span>
        </div>
      </footer>

      <WhatsAppFab />
      <MobileBar />
    </main>
  );
}
