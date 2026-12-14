"use client";

import { useState } from "react";
import Icon from "./Icon";
import { FOTOS } from "./contacto";

const SEGMENTOS = {
  mantenimiento: {
    tab: "Mantenimiento y minería",
    foto: FOTOS.mantenimiento,
    titulo: "Control total de tu faena",
    bajada: "Herramientas, personal y mantenciones desde el celular.",
    cards: [
      { icon: "wrench", t: "Pañol e inventario", d: "Quién tiene cada herramienta y qué EPP queda.", ej: "Alerta antes de quedarte sin guantes" },
      { icon: "users", t: "Personal y acreditación", d: "Cursos, exámenes y documentos al día.", ej: "Aviso 30 días antes de vencer" },
      { icon: "clipboard", t: "Órdenes de trabajo", d: "Cada trabajo con fotos y firma, y la mantención preventiva agendada.", ej: "Cero OT en papel" },
      { icon: "camera", t: "Inspecciones y 5S", d: "Checklists en terreno con foto, firma y GPS.", ej: "Adiós a la carpeta de papeles" },
    ],
  },
  paradas: {
    tab: "Paradas de planta",
    foto: FOTOS.paradas,
    titulo: "Cientos de personas, pocos días",
    bajada: "Todo lo que el mandante te pide, sin correr con planillas.",
    cards: [
      { icon: "shield", t: "Semáforo \"listo para subir\"", d: "Exámenes, cursos, EPP y pasajes de cada trabajador.", ej: "Ves en rojo quién no sube, una semana antes" },
      { icon: "chart", t: "Avance en vivo", d: "Cada frente contra el plan, en la TV y en el celular.", ej: "\"Chancador 62 % (plan 70 %)\" en rojo" },
      { icon: "spark", t: "Informe diario con IA", d: "Fotos y notas de voz se vuelven el informe del día.", ej: "Listo a las 20:00 sin que nadie lo escriba" },
      { icon: "qr", t: "Herramientas con QR", d: "Suben y bajan registradas, con cuadratura al cierre.", ej: "Sabes qué falta y quién la tenía" },
    ],
  },
  pymes: {
    tab: "Pymes",
    foto: FOTOS.pymes,
    titulo: "Vende más con lo que ya tienes",
    bajada: "Comida, ropa, accesorios, talleres: tu negocio en línea.",
    cards: [
      { icon: "store", t: "Página web o catálogo", d: "Con WhatsApp, mapa y fotos que venden.", ej: "Lista en una semana" },
      { icon: "chat", t: "Pedidos por WhatsApp", d: "El cliente arma el carrito y te llega el pedido listo.", ej: "Con tallas, dirección y total" },
      { icon: "camera", t: "Fotos y videos con IA", d: "Fotos de estudio y Reels a partir de tus fotos del celular.", ej: "Tu producto como en revista" },
      { icon: "spark", t: "Asistente de ventas 24/7", d: "Responde precios, stock y despacho incluso de noche.", ej: "No pierdes clientes a las 23:00" },
    ],
  },
  gestion: {
    tab: "Gestión del negocio",
    foto: FOTOS.gestion,
    titulo: "Tu negocio ordenado, sin cuaderno",
    bajada: "Peluquerías, talleres, centros de estética y servicios: todo en una app.",
    cards: [
      { icon: "calendar", t: "Agenda de reservas", d: "Tus clientes reservan hora y pueden dejar un abono.", ej: "Menos horas perdidas por inasistencias" },
      { icon: "users", t: "Fichas de clientes", d: "Historial, preferencias y datos de contacto de cada cliente.", ej: "Sabes qué se hizo la última vez" },
      { icon: "chart", t: "Ingresos y egresos", d: "Ventas, gastos y caja del día en un solo lugar.", ej: "Cierre de caja sin calculadora" },
      { icon: "percent", t: "Comisiones del personal", d: "Cada servicio suma a quien lo hizo, según su porcentaje.", ej: "Pago de comisiones sin discusiones" },
    ],
  },
} as const;

type Key = keyof typeof SEGMENTOS;

export default function Segmentos() {
  const [seg, setSeg] = useState<Key>("mantenimiento");
  const s = SEGMENTOS[seg];
  return (
    <section className="section" id="servicios" data-reveal="">
      <div className="wrap">
        <div className="seg-head">
          <div>
            <p className="eyebrow">Servicios</p>
            <h2 className="h2">¿Qué tipo de empresa eres?</h2>
          </div>
          <div className="tabs" role="tablist" aria-label="Tipo de empresa">
            {(Object.keys(SEGMENTOS) as Key[]).map((k) => (
              <button key={k} type="button" role="tab" className="tab" aria-selected={seg === k} onClick={() => setSeg(k)}>
                {SEGMENTOS[k].tab}
              </button>
            ))}
          </div>
        </div>
        <div className="seg-grid" key={seg}>
          <div className="seg-photo" style={{ backgroundImage: `url(${s.foto})` }} role="img" aria-label={s.titulo}>
            <div className="seg-photo-txt">
              <h3>{s.titulo}</h3>
              <p>{s.bajada}</p>
            </div>
          </div>
          <div className="cards">
            {s.cards.map((c, i) => (
              <div className="card" key={c.t} style={{ animationDelay: `${i * 60}ms` }}>
                <span className="ico"><Icon name={c.icon} /></span>
                <h4>{c.t}</h4>
                <p>{c.d}</p>
                <p className="ej">{c.ej}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
