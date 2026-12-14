"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { SOCIOS, linkWhatsApp } from "./contacto";

/* Consola de diagnóstico: escribes tu problema con tus palabras y te dice qué solución
   de MAJA calza y a dónde ir. Funciona en el navegador con reglas simples (sin IA ni servidor). */

type Sol = { claves: string[]; t: string; d: string; plazo: string; ir: string; irTxt: string };

const SOLUCIONES: Sol[] = [
  { claves: ["herramient", "pañol", "panol", "epp", "prest", "bodega", "precinto", "taladro", "devuel", "pierd", "perd"], t: "App de pañol", d: "Préstamos de herramientas y EPP con código, stock al día y aviso cuando algo no vuelve.", plazo: "Entre 3 y 6 semanas, con prototipo en 48 h", ir: "#demo", irTxt: "Probar la demo de pañol" },
  { claves: ["acredit", "curso", "examen", "venc", "dotaci", "trabajador", "personal", "inducci", "contrat"], t: "Gestión de personal", d: "Trabajadores y acreditaciones en un solo lugar, con aviso antes de cada vencimiento.", plazo: "Prototipo en 48 h y precio cerrado tras el diagnóstico", ir: "#servicios", irTxt: "Ver servicios de mantenimiento" },
  { claves: ["parada", "avance", "informe", "faena", "mantenci", "orden de trabajo", " ot", "planta", "turno"], t: "App para paradas y mantenimiento", d: "Avance por área en vivo e informe diario listo, sin armar planillas a mano.", plazo: "Prototipo en 48 h y precio cerrado tras el diagnóstico", ir: "#servicios", irTxt: "Ver servicios de mantenimiento" },
  { claves: ["reserva", "agenda", "cita", "hora", "abono", "peluquer", "salón", "salon", "clienta", "ficha"], t: "Agenda con reservas y fichas", d: "Tus clientes reservan solos, quedan los abonos registrados y cada ficha guarda su historial.", plazo: "Prototipo en 48 h y precio cerrado tras el diagnóstico", ir: "#servicios", irTxt: "Ver gestión del negocio" },
  { claves: ["ingreso", "egreso", "caja", "plata", "gasto", "comisi", "sueldo", "cuenta", "boleta"], t: "Ingresos, egresos y comisiones", d: "La caja del día, los gastos y las comisiones del personal calculadas solas.", plazo: "Prototipo en 48 h y precio cerrado tras el diagnóstico", ir: "#servicios", irTxt: "Ver gestión del negocio" },
  { claves: ["inventario", "stock", "producto", "bodega", "insumo", "repon"], t: "Inventario", d: "Stock al día desde el celular, con aviso cuando algo se está acabando.", plazo: "Prototipo en 48 h y precio cerrado tras el diagnóstico", ir: "#servicios", irTxt: "Ver servicios" },
  { claves: ["vend", "venta", "catálogo", "catalogo", "whatsapp", "wsp", "pedido", "tienda", "ropa"], t: "Catálogo digital", d: "Tu catálogo en la web y el pedido te llega por WhatsApp listo, con tallas y total.", plazo: "Una landing o catálogo, alrededor de una semana", ir: "#servicios", irTxt: "Ver servicios para pymes" },
  { claves: ["web", "página", "pagina", "instagram", "google", "clientes nuevos", "aparecer", "marca"], t: "Página web", d: "Una web rápida y propia para que te encuentren y te escriban.", plazo: "Alrededor de una semana", ir: "#cotizar", irTxt: "Ir a cotizar" },
  { claves: ["tesis", "título", "titulo", "memoria", "defensa", "universidad", "inacap"], t: "Asesoría de tesis", d: "Acompañamiento en metodología, software, datos y defensa. La autoría es tuya.", plazo: "Plan a la medida de tu proyecto", ir: "#tesis", irTxt: "Ver asesoría de tesis" },
];

const EJEMPLOS = ["pierdo herramientas en bodega", "las acreditaciones se me vencen", "anoto las reservas en un cuaderno", "no sé cuánto gané este mes", "vendo por WhatsApp y me enredo"];

function diagnosticar(txt: string) {
  const t = ` ${txt.toLowerCase()}`;
  return SOLUCIONES.map((s) => ({ s, n: s.claves.filter((c) => t.includes(c)).length }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n)
    .slice(0, 2)
    .map((x) => x.s);
}

export function abrirConsola() {
  window.dispatchEvent(new Event("maja:consola"));
}

export function BotonConsola({ className = "", texto = "Diagnóstico" }: { className?: string; texto?: string }) {
  return (
    <button type="button" className={`cs-btn ${className}`} onClick={abrirConsola} aria-haspopup="dialog">
      <span className="cs-px" aria-hidden="true" /> {texto} <kbd>Ctrl K</kbd>
    </button>
  );
}

export default function Consola() {
  const [abierta, setAbierta] = useState(false);
  const [txt, setTxt] = useState("");
  const [res, setRes] = useState<{ q: string; sols: Sol[] } | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const previo = useRef<HTMLElement | null>(null);

  const abrir = useCallback(() => {
    previo.current = document.activeElement as HTMLElement;
    setAbierta(true);
  }, []);
  const cerrar = useCallback(() => {
    setAbierta(false);
    previo.current?.focus?.();
  }, []);

  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        abrir();
      }
    };
    window.addEventListener("keydown", tecla);
    window.addEventListener("maja:consola", abrir);
    return () => {
      window.removeEventListener("keydown", tecla);
      window.removeEventListener("maja:consola", abrir);
    };
  }, [abrir]);

  useEffect(() => {
    if (!abierta) return;
    input.current?.focus();
    document.documentElement.classList.add("cs-lock");
    return () => document.documentElement.classList.remove("cs-lock");
  }, [abierta]);

  function enviar(q: string) {
    const limpio = q.trim();
    if (!limpio) return;
    setRes({ q: limpio, sols: diagnosticar(limpio) });
    setTxt("");
  }

  if (!abierta) return null;

  const socio = SOCIOS[0];
  const wa = res ? linkWhatsApp(socio.wa, socio.corto, `Mi problema: ${res.q}${res.sols[0] ? `. Me interesa: ${res.sols[0].t}` : ""}`) : "";

  return (
    <div className="cs-fondo" onMouseDown={(e) => e.target === e.currentTarget && cerrar()} data-lenis-prevent="">
      <div className="cs" role="dialog" aria-modal="true" aria-labelledby="cs-titulo" onKeyDown={(e) => e.key === "Escape" && cerrar()}>
        <div className="cs-top">
          <span className="cs-dots" aria-hidden="true"><i /><i /><i /></span>
          <span id="cs-titulo">Consola de diagnóstico MAJA</span>
          <button type="button" className="cs-x" onClick={cerrar} aria-label="Cerrar consola">Esc</button>
        </div>

        <div className="cs-body" aria-live="polite">
          {!res && (
            <>
              <p className="cs-line cs-dim">Cuéntanos qué te complica, con tus palabras. Te decimos qué solución calza.</p>
              <div className="cs-ejemplos">
                {EJEMPLOS.map((e) => (
                  <button key={e} type="button" onClick={() => enviar(e)}>{e}</button>
                ))}
              </div>
            </>
          )}
          {res && (
            <div className="cs-res" key={res.q}>
              <p className="cs-line"><span className="cs-p">›</span> {res.q}</p>
              <p className="cs-line cs-dim cs-type">analizando tu caso…</p>
              {res.sols.length > 0 ? (
                res.sols.map((s, i) => (
                  <div className="cs-sol" key={s.t} style={{ animationDelay: `${450 + i * 160}ms` }}>
                    <p className="cs-ok"><Icon name="check" size={16} /> {i === 0 ? "Te sirve" : "También"}: <strong>{s.t}</strong></p>
                    <p>{s.d}</p>
                    <p className="cs-dim">Plazo: {s.plazo}</p>
                    <a href={s.ir} onClick={cerrar}>{s.irTxt} <Icon name="arrow" size={14} /></a>
                  </div>
                ))
              ) : (
                <div className="cs-sol" style={{ animationDelay: "450ms" }}>
                  <p className="cs-ok"><Icon name="spark" size={16} /> Esto lo vemos mejor conversando.</p>
                  <p>En el diagnóstico gratis revisamos cómo trabajas hoy y te proponemos una solución con precio cerrado.</p>
                </div>
              )}
              <div className="cs-acciones" style={{ animationDelay: "700ms" }}>
                <a className="btn btn-primary btn-sm" href={wa} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={16} /> Enviar mi caso a {socio.corto}</a>
                <a className="btn btn-ghost btn-sm" href="#cotizar" onClick={cerrar}>Cotizar en la web</a>
              </div>
            </div>
          )}
        </div>

        <form className="cs-in" onSubmit={(e) => { e.preventDefault(); enviar(txt); }}>
          <span className="cs-p" aria-hidden="true">maja ›</span>
          <input ref={input} value={txt} onChange={(e) => setTxt(e.target.value)} placeholder={res ? "Prueba con otro problema" : "Ej: pierdo herramientas en bodega"} aria-label="Describe tu problema" maxLength={160} enterKeyHint="send" />
          <button type="submit" className="cs-go" aria-label="Diagnosticar"><Icon name="arrow" size={18} /></button>
        </form>
      </div>
    </div>
  );
}
