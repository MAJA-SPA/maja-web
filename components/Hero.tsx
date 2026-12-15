"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";
import PlantaViva from "./PlantaViva";
import { FOTOS } from "./contacto";

const PANTALLAS = [
  { id: "panol", label: "Pañol" },
  { id: "personal", label: "Personal" },
  { id: "parada", label: "Parada" },
  { id: "tienda", label: "Pyme" },
] as const;

type Id = (typeof PANTALLAS)[number]["id"];

function Pantalla({ id }: { id: Id }) {
  if (id === "panol")
    return (
      <div className="screen" key={id}>
        <div className="scr-top"><span className="scr-title">Pañol · EPP</span><span className="pill pill-amber">2 críticos</span></div>
        <div className="row"><span>Guantes cabritilla</span><strong style={{ color: "var(--amber)" }}>4 pares</strong></div>
        <div className="row"><span>Lentes claros</span><strong style={{ color: "var(--amber)" }}>6 un.</strong></div>
        <div className="row"><span>Llave torque #0147</span><strong style={{ color: "var(--cyan)" }}>Prestada</strong></div>
        <div className="row"><span>Esmeril #0212</span><strong style={{ color: "var(--green)" }}>Disponible</strong></div>
        <div className="row" style={{ justifyContent: "center", gap: 10, background: "#0c2a30", color: "var(--cyan)", fontWeight: 600 }}><Icon name="qr" size={18} /> Escanear herramienta</div>
        <p className="scr-foot">Aviso enviado a bodega y supervisión</p>
      </div>
    );
  if (id === "personal")
    return (
      <div className="screen" key={id}>
        <div className="scr-top"><span className="scr-title">Listos para subir</span><span className="pill pill-green">18/21</span></div>
        <div className="row"><span>J. Rojas · Mecánico</span><span className="pill pill-green">Listo</span></div>
        <div className="row"><span>P. Muñoz · Soldador</span><span className="pill pill-amber">Curso vence</span></div>
        <div className="row"><span>C. Díaz · Rigger</span><span className="pill pill-red">Falta examen</span></div>
        <div className="row"><span>A. Soto · Eléctrico</span><span className="pill pill-green">Listo</span></div>
        <div style={{ marginTop: 6 }}><div className="bar"><i style={{ width: "86%" }} /></div><p className="small" style={{ marginTop: 6 }}>86 % de la dotación acreditada</p></div>
        <p className="scr-foot">Aviso 30 días antes de cada vencimiento</p>
      </div>
    );
  if (id === "parada")
    return (
      <div className="screen" key={id}>
        <div className="scr-top"><span className="scr-title">Parada · Día 4</span><span className="pill pill-cyan">En vivo</span></div>
        {[["Chancador", 62, 70], ["Molino 2", 81, 75], ["Correas", 54, 60], ["Flotación", 90, 85]].map(([n, r, p]) => (
          <div key={n as string} className="row" style={{ flexDirection: "column", alignItems: "stretch", gap: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}><span>{n}</span><strong style={{ color: (r as number) < (p as number) ? "var(--red)" : "var(--green)" }}>{r} %</strong></div>
            <div className="bar"><i style={{ width: `${r}%`, background: (r as number) < (p as number) ? "var(--red)" : "var(--cyan)" }} /></div>
          </div>
        ))}
        <p className="scr-foot">Informe diario listo a las 20:00</p>
      </div>
    );
  return (
    <div className="screen" key={id}>
      <div className="scr-top"><span className="scr-title">Tienda Luna</span><span className="pill pill-green">Abierto</span></div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {[["Polerón", "$19.990", "#3ee6f5"], ["Gorro", "$8.990", "#a5b4fc"], ["Funda", "$6.990", "#fbbf6a"], ["Cargador", "$12.990", "#4ade80"]].map(([n, p, c]) => (
          <div key={n} style={{ background: "#131c30", borderRadius: 10, padding: 8 }}>
            <div style={{ height: 62, borderRadius: 8, background: `linear-gradient(135deg, ${c}33, ${c}11)`, border: `1px solid ${c}44` }} />
            <p style={{ marginTop: 6, fontSize: 12 }}>{n}</p>
            <strong style={{ fontSize: 13 }}>{p}</strong>
          </div>
        ))}
      </div>
      <div className="row" style={{ justifyContent: "center", gap: 8, background: "#0f2a1b", color: "var(--green)", fontWeight: 600 }}><Icon name="chat" size={16} /> Pedir por WhatsApp · $28.980</div>
      <p className="scr-foot">El pedido llega listo, con tallas y total</p>
    </div>
  );
}

export default function Hero() {
  const [actual, setActual] = useState<Id>("panol");
  const [pausa, setPausa] = useState(false);

  useEffect(() => {
    if (pausa || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      setActual((a) => PANTALLAS[(PANTALLAS.findIndex((p) => p.id === a) + 1) % PANTALLAS.length].id);
    }, 3800);
    return () => clearInterval(t);
  }, [pausa]);

  return (
    <header className="hero" id="inicio">
      <div className="hero-bg" style={{ backgroundImage: `url(${FOTOS.hero})` }} />
      <div className="hero-shade" />
      <PlantaViva />
      <div className="wrap hero-in">
        <div data-hero="">
          <p className="eyebrow">Desde Iquique · Apps y webs para todo Chile</p>
          <h1 style={{ marginTop: 14 }}>Tu operación <em>en el celular</em>, sin papeles ni planillas sueltas</h1>
          <p className="lead">Apps y páginas web a medida para contratistas mineros y pymes, hechas en Iquique por gente que conoce el terreno.</p>
          <div className="hero-ctas">
            <a href="#cotizar" className="btn btn-primary">Cotiza en 1 minuto <Icon name="arrow" size={18} /></a>
            <a href="#calculadora" className="btn btn-ghost">¿Cuánto estás perdiendo?</a>
          </div>
          <div className="chips">
            <span className="chip"><Icon name="clock" size={16} /> Prototipo en 48 h</span>
            <span className="chip"><Icon name="users" size={16} /> Sin cobro por usuario</span>
            <span className="chip"><Icon name="shield" size={16} /> El código es tuyo</span>
          </div>
        </div>
        <div className="phone-zone" onMouseEnter={() => setPausa(true)} onMouseLeave={() => setPausa(false)}>
          <p className="small">Pantallas de ejemplo · nombres, precios y cifras ficticios</p>
          <div className="phone" aria-live="polite">
            <Pantalla id={actual} />
          </div>
          <div className="tabs" role="tablist" aria-label="Ver ejemplos de apps">
            {PANTALLAS.map((p) => (
              <button key={p.id} type="button" role="tab" className="tab" aria-selected={actual === p.id} onClick={() => { setActual(p.id); setPausa(true); }}>
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
