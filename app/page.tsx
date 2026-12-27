import Image from "next/image";
import Calculadora from "@/components/Calculadora";
import Consola from "@/components/Consola";
import Cotizador from "@/components/Cotizador";
import CuadernoApp from "@/components/CuadernoApp";
import Demo from "@/components/Demo";
import { MobileBar, WhatsAppFab } from "@/components/Extras";
import Hero from "@/components/Hero";
import LineaLuz from "@/components/LineaLuz";
import Pieza from "@/components/Pieza";
import Icon from "@/components/Icon";
import Motion from "@/components/Motion";
import { LogoGigante, PixelRail } from "@/components/Pixel";
import Navegacion, { Oferta } from "@/components/Navegacion";
import Segmentos from "@/components/Segmentos";
import Vitrina from "@/components/Vitrina";
import { CORREO, REDES, SOCIOS, linkWhatsApp } from "@/components/contacto";
import { faqJsonLd, jsonLd } from "@/components/seo";

const INDUSTRIA = [
  { t: "App de pañol", d: "Herramientas y EPP con precintos del 001 al 1000 y alertas por correo.", filas: [["Taladro #0311", "Prestado"], ["Arnés #0098", "Disponible"], ["Overol L", "3 un."]] },
  { t: "Gestión de personal", d: "Trabajadores y acreditaciones en un solo lugar, sin planillas sueltas.", filas: [["Altura física", "Vigente"], ["Inducción", "Vence 12/01"], ["Examen ocupacional", "Falta"]] },
  { t: "Portal de postulación", d: "Postulantes suben datos, tallas, CV y cédula desde el celular.", filas: [["Postulaciones hoy", "12"], ["Con CV", "11"], ["Por revisar", "5"]] },
];

const TESIS = [
  ["Metodología y estructura", "Definición del problema, objetivos, marco teórico y diseño metodológico alineados con las exigencias de tu carrera e institución.", "Revisión de avances por capítulo"],
  ["Asesoría en desarrollo de software", "Acompañamiento técnico en el diseño e implementación de la app, plataforma web o base de datos que propone tu proyecto, y en su documentación.", "Arquitectura, pruebas y manual técnico"],
  ["Análisis de datos e indicadores", "Procesamiento de encuestas y mediciones, análisis estadístico e indicadores técnicos como confiabilidad, costos y KPI, con gráficos listos para el informe.", "Excel, Python y dashboards"],
  ["Redacción, formato y defensa", "Revisión de redacción y coherencia, citación en normas APA, formato institucional y preparación de la presentación ante la comisión.", "Simulacro de defensa"],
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
  ["¿Dónde están?", "Somos de Iquique. En Iquique vamos a tu local o empresa y vemos todo en persona. Al resto de Chile lo atendemos en línea o en terreno."],
  ["¿Trabajan fuera de Iquique?", "Sí, en todo Chile: en línea y con visitas a terreno cuando el proyecto lo pide."],
];

const PROMESAS = ["Prototipo en 48 horas", "Sin cobro por usuario", "El código es tuyo", "De Iquique a todo Chile"];

const EQUIPO = [
  {
    nombre: "Jance Aguilera",
    rol: "Mantenimiento industrial y soluciones para terreno",
    bio: "Estudiante de Ingeniería en Mantenimiento Industrial en INACAP, con formación en IA para empresas en la Universidad de Chile. Desde 2019 trabaja en mantención de planta en faenas mineras como Sierra Gorda, Lomas Bayas y QB2. Actualmente se enfoca en preparar ofertas técnicas y desarrollar apps para terreno que ordenan el trabajo de mantenimiento.",
    areas: "Mantención de planta, ofertas técnicas, apps para terreno",
  },
  {
    nombre: "Marcos Andrade",
    rol: "Estrategia operacional y automatización",
    bio: "Ingeniero Civil Industrial de la Universidad Arturo Prat, con experiencia en optimización de operaciones, procesos y costos industriales. Ha impulsado mejoras en eficiencia y consumo de combustible. Actualmente se enfoca en desarrollar licitaciones competitivas, generar ahorros y automatizar procesos para mejorar la productividad empresarial.",
    areas: "Licitaciones, ahorro de costos, automatización",
  },
];

export default function Home() {
  return (
    <>
    <LineaLuz />
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqJsonLd(FAQ))} />
      <Motion />
      <Oferta />
      <Navegacion />

      <Hero />

      <ul className="promesas wrap">
        {PROMESAS.map((p) => <li key={p}>{p}</li>)}
      </ul>

      <CuadernoApp />

      <Segmentos />

      <section className="section campo" id="casos">
        <div className="wrap">
          <Pieza n="bolsa" className="al-titulo" />
          <h2 className="h2">Ya funcionando en terreno</h2>
          <div className="caso-krishna">
            <a className="caso-foto" href="https://krishna-closet.vercel.app" target="_blank" rel="noopener noreferrer" aria-label="Abrir el catálogo de Krishna Closet" data-revelar="">
              <Image src="/casos/krishna-web.webp" alt="Catálogo web de Krishna Closet en un computador, con filtros por prenda y botón Mi pedido" width={1112} height={736} sizes="(max-width: 960px) 100vw, 760px" />
              <Image className="caso-cel" src="/casos/krishna-cel.webp" alt="" width={292} height={636} sizes="220px" />
            </a>
            <div>
              <h3>Krishna Closet</h3>
              <p>Catálogo digital para una tienda de ropa de Iquique. La clienta elige sus prendas, arma el pedido y lo cierra por WhatsApp. También hicimos el de una papelería.</p>
              <a className="btn btn-tinta" href="https://krishna-closet.vercel.app" target="_blank" rel="noopener noreferrer">Ver el catálogo <Icon name="arrow" size={18} /></a>
            </div>
          </div>
          <div className="caso-tres">
            {INDUSTRIA.map((c) => (
              <article key={c.t}>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
                <dl>{c.filas.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
              </article>
            ))}
          </div>
          <p className="nota">Los tres son sistemas de mantenimiento industrial. Las cifras de las tablas son de ejemplo.</p>
          <div className="caso-stylos">
            <div>
              <h3>Stylos Semica</h3>
              <p>Prototipo de agenda, abonos y gestión para una peluquería de Iquique. Fotos, nombres y valores son referenciales.</p>
            </div>
            <div className="caso-foto" data-revelar="">
              <Image src="/casos/stylos-web.webp" alt="Prototipo de la web de Stylos Semica, con reserva de hora y servicios" width={1112} height={736} sizes="(max-width: 960px) 100vw, 640px" />
              <Image className="caso-cel" src="/casos/stylos-cel.webp" alt="" width={292} height={636} sizes="200px" />
            </div>
          </div>
        </div>
      </section>

      <Calculadora />

      <Demo />

      <Vitrina />

      <section className="section" id="como">
        <div className="wrap">
          <Pieza n="engranaje" className="al-titulo" />
          <h2 className="h2">De tu problema a tu app en 5 pasos</h2>
          <ol className="pasos">
            {PASOS.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="section" id="tesis">
        <div className="wrap dos">
          <div className="dos-fijo">
            <h2 className="h2">Asesoría de tesis y proyectos de título</h2>
            <p className="lead">Te acompañamos durante todo el desarrollo, con un plan de trabajo a tu medida, para que llegues a la entrega y a la defensa con un trabajo sólido.</p>
            <p className="lead"><strong>Acompañamiento, no reemplazo:</strong> la autoría es tuya. Nuestro rol es guiarte y elevar la calidad técnica de tu trabajo.</p>
            <a className="btn btn-ghost" href={linkWhatsApp(SOCIOS[0].wa, SOCIOS[0].corto, "Quiero asesoría para mi tesis")} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} /> Pedir asesoría por WhatsApp</a>
            <Pieza n="birrete" className="bajo-titulo" />
          </div>
          <dl className="lista-xl">
            {TESIS.map(([t, d, ej]) => <div key={t}><dt>{t}</dt><dd>{d}<small>{ej}</small></dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section" id="equipo">
        <div className="wrap">
          <Pieza n="llave" className="al-titulo" />
          <h2 className="h2">Terreno e ingeniería, una misma forma de resolver</h2>
          <div className="equipo">
            {EQUIPO.map((p) => (
              <article key={p.nombre}>
                <h3>{p.nombre}</h3>
                <p className="rol">Socio fundador. {p.rol}</p>
                <p>{p.bio}</p>
                <p className="areas">{p.areas}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Cotizador />

      <section className="section" id="preguntas">
        <div className="wrap dos">
          <div className="dos-fijo">
            <h2 className="h2">Lo que nos preguntan antes de partir</h2>
            <Pieza n="burbuja" className="bajo-titulo" />
          </div>
          <div>
            {FAQ.map(([q, a]) => <details className="faq" key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap">
          <div className="footer-in">
            <p>Apps y páginas web a medida.<br />Iquique, Chile.</p>
            <ul>
              {SOCIOS.map((s) => <li key={s.wa}><a href={linkWhatsApp(s.wa, s.corto)} target="_blank" rel="noopener noreferrer">{s.corto}, {s.telefono}</a></li>)}
              <li><a href={`mailto:${CORREO}`}>{CORREO}</a></li>
            </ul>
            <ul>
              {REDES.map((r) => <li key={r.nombre}><a href={r.url} target="_blank" rel="noopener noreferrer" aria-label={`${r.nombre} de MAJA (${r.usuario})`}><Icon name={r.icon} size={18} /> {r.usuario}</a></li>)}
            </ul>
          </div>
          <LogoGigante />
        </div>
      </footer>

      <PixelRail />
      <Consola />
      <WhatsAppFab />
      <MobileBar />
    </main>
    </>
  );
}
