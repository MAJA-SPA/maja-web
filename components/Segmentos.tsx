"use client";

import { useRef, useState } from "react";
import Pieza from "./Pieza";
import Pantalla, { type IdPantalla } from "./Pantallas";

type Segmento = { tab: string; pantalla: IdPantalla; bajada: string; items: [string, string][] };

const SEGMENTOS: Segmento[] = [
  {
    tab: "Mantenimiento y minería",
    pantalla: "panol",
    bajada: "Herramientas, personal y mantenciones desde el celular.",
    items: [
      ["Pañol e inventario", "Quién tiene cada herramienta y qué EPP queda. Avisa antes de quedarte sin guantes."],
      ["Personal y acreditación", "Cursos, exámenes y documentos al día, con aviso 30 días antes de vencer."],
      ["Órdenes de trabajo", "Cada trabajo con fotos y firma, y la mantención preventiva agendada."],
      ["Inspecciones y 5S", "Checklists en terreno con foto, firma y GPS."],
    ],
  },
  {
    tab: "Paradas de planta",
    pantalla: "parada",
    bajada: "Cientos de personas y pocos días: todo lo que el mandante te pide, sin correr con planillas.",
    items: [
      ["Semáforo “listo para subir”", "Exámenes, cursos, EPP y pasajes. Ves en rojo quién no sube, una semana antes."],
      ["Avance en vivo", "Cada frente contra el plan, en la TV y en el celular."],
      ["Informe diario con IA", "Fotos y notas de voz se vuelven el informe del día, listo a las 20:00."],
      ["Herramientas con QR", "Suben y bajan registradas, con cuadratura al cierre."],
    ],
  },
  {
    tab: "Pymes",
    pantalla: "tienda",
    bajada: "Comida, ropa, accesorios, talleres: tu negocio en línea y vendiendo.",
    items: [
      ["Página web o catálogo", "Con WhatsApp, mapa y fotos que venden. Lista en una semana."],
      ["Pedidos por WhatsApp", "El cliente arma el carrito y te llega el pedido con tallas, dirección y total."],
      ["Fotos y videos con IA", "Fotos de estudio y Reels a partir de las fotos de tu celular."],
      ["Asistente de ventas 24/7", "Responde precios, stock y despacho, incluso a las 23:00."],
    ],
  },
  {
    tab: "Gestión del negocio",
    pantalla: "agenda",
    bajada: "Peluquerías, talleres, centros de estética y servicios: todo en una app, sin cuaderno.",
    items: [
      ["Agenda de reservas", "Tus clientes reservan hora y pueden dejar un abono."],
      ["Fichas de clientes", "Historial y preferencias: sabes qué se hizo la última vez."],
      ["Ingresos y egresos", "Ventas, gastos y cierre de caja sin calculadora."],
      ["Comisiones del personal", "Cada servicio suma a quien lo hizo, según su porcentaje."],
    ],
  },
];

export default function Segmentos() {
  const [n, setN] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = SEGMENTOS[n];

  function teclas(e: React.KeyboardEvent) {
    const paso = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!paso) return;
    e.preventDefault();
    const i = (n + paso + SEGMENTOS.length) % SEGMENTOS.length;
    setN(i);
    tabs.current[i]?.focus();
  }

  return (
    <section className="section" id="servicios">
      <div className="wrap">
        <Pieza n="casco" className="al-titulo" />
        <h2 className="h2">¿Qué tipo de empresa eres?</h2>
        <div className="seg">
          <div className="seg-tabs" role="tablist" aria-label="Tipo de empresa" onKeyDown={teclas}>
            {SEGMENTOS.map((x, i) => (
              <button key={x.tab} ref={(el) => { tabs.current[i] = el; }} id={`seg-t${i}`} type="button" role="tab" aria-selected={i === n} aria-controls="seg-panel" tabIndex={i === n ? 0 : -1} onClick={() => setN(i)}>
                {x.tab}
              </button>
            ))}
          </div>
          <div className="seg-panel" id="seg-panel" role="tabpanel" aria-labelledby={`seg-t${n}`}>
            <div className="seg-escena">
              <div className="phone" aria-hidden="true"><Pantalla id={s.pantalla} key={s.pantalla} /></div>
              <p>Pantalla de ejemplo, con datos ficticios</p>
            </div>
            <div className="seg-lista" key={n}>
              <p className="seg-bajada">{s.bajada}</p>
              <dl>
                {s.items.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
