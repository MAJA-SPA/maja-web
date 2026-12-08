"use client";

import { useState } from "react";
import Icon from "./Icon";

type Herramienta = { id: string; nombre: string; estado: "Disponible" | "Prestada"; quien?: string };
type Epp = { nombre: string; stock: number; minimo: number; unidad: string };

const TRABAJADORES = ["J. Rojas", "P. Muñoz", "C. Díaz", "A. Soto"];
const INICIAL_H: Herramienta[] = [
  { id: "#0147", nombre: "Llave torque 1/2\"", estado: "Prestada", quien: "P. Muñoz" },
  { id: "#0212", nombre: "Esmeril angular", estado: "Disponible" },
  { id: "#0311", nombre: "Taladro percutor", estado: "Disponible" },
  { id: "#0098", nombre: "Arnés de seguridad", estado: "Disponible" },
];
const INICIAL_E: Epp[] = [
  { nombre: "Guantes de cabritilla", stock: 6, minimo: 5, unidad: "pares" },
  { nombre: "Lentes claros", stock: 9, minimo: 5, unidad: "un." },
  { nombre: "Tapones auditivos", stock: 14, minimo: 10, unidad: "un." },
];

const hora = () => new Date().toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit", hour12: false });

export default function Demo() {
  const [herr, setHerr] = useState(INICIAL_H);
  const [epp, setEpp] = useState(INICIAL_E);
  const [quien, setQuien] = useState(TRABAJADORES[0]);
  const [log, setLog] = useState<string[]>(["08:02 · P. Muñoz retiró Llave torque #0147"]);
  const [aviso, setAviso] = useState("");
  const [vista, setVista] = useState<"herr" | "epp">("herr");
  const [escaneado, setEscaneado] = useState("");

  const anotar = (t: string) => setLog((l) => [`${hora()} · ${t}`, ...l].slice(0, 6));

  function moverHerr(id: string) {
    setHerr((hs) =>
      hs.map((h) => {
        if (h.id !== id) return h;
        if (h.estado === "Disponible") {
          anotar(`${quien} retiró ${h.nombre} ${h.id}`);
          return { ...h, estado: "Prestada", quien };
        }
        anotar(`${h.quien} devolvió ${h.nombre} ${h.id}`);
        return { ...h, estado: "Disponible", quien: undefined };
      }),
    );
  }

  function escanear() {
    const h = herr[Math.floor(Math.random() * herr.length)];
    setVista("herr");
    setEscaneado(h.id);
    setTimeout(() => setEscaneado(""), 1600);
    moverHerr(h.id);
  }

  function entregar(nombre: string) {
    setEpp((es) =>
      es.map((e) => {
        if (e.nombre !== nombre || e.stock === 0) return e;
        const stock = e.stock - 1;
        anotar(`Entrega de ${e.nombre} a ${quien}`);
        if (stock <= e.minimo) setAviso(`Aviso enviado a bodega: quedan ${stock} ${e.unidad} de ${e.nombre.toLowerCase()}`);
        return { ...e, stock };
      }),
    );
  }

  function reiniciar() {
    setHerr(INICIAL_H);
    setEpp(INICIAL_E);
    setLog(["08:02 · P. Muñoz retiró Llave torque #0147"]);
    setAviso("");
  }

  const prestadas = herr.filter((h) => h.estado === "Prestada").length;
  const criticos = epp.filter((e) => e.stock <= e.minimo).length;

  return (
    <section className="section band" id="demo" data-reveal="">
      <div className="wrap">
        <p className="eyebrow">Demo · Pruébala tú</p>
        <h2 className="h2">Así funciona una app de pañol</h2>
        <p className="lead">Elige un trabajador, presta herramientas, entrega EPP o escanea un QR. Es una demo: nada se guarda.</p>

        <div className="demo">
          <div className="panel glass demo-app">
            <div className="demo-top">
              <div className="demo-kpis">
                <span className="kpi"><strong>{prestadas}</strong> prestadas</span>
                <span className={`kpi${criticos ? " warn" : ""}`}><strong>{criticos}</strong> EPP críticos</span>
              </div>
              <label className="demo-who">
                Trabajador
                <select value={quien} onChange={(e) => setQuien(e.target.value)}>
                  {TRABAJADORES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
            </div>

            <div className="tabs" role="tablist" style={{ marginTop: 18 }}>
              <button type="button" role="tab" className="tab" aria-selected={vista === "herr"} onClick={() => setVista("herr")}>Herramientas</button>
              <button type="button" role="tab" className="tab" aria-selected={vista === "epp"} onClick={() => setVista("epp")}>EPP</button>
            </div>

            <div className="demo-list">
              {vista === "herr"
                ? herr.map((h) => (
                    <div key={h.id} className={`demo-row${escaneado === h.id ? " flash" : ""}`}>
                      <span className="ico" style={{ width: 38, height: 38 }}><Icon name="wrench" size={18} /></span>
                      <span className="demo-name"><strong>{h.nombre}</strong><small>{h.id}{h.quien ? ` · ${h.quien}` : ""}</small></span>
                      <span className={`pill ${h.estado === "Prestada" ? "pill-cyan" : "pill-green"}`}>{h.estado}</span>
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => moverHerr(h.id)}>{h.estado === "Prestada" ? "Devolver" : "Prestar"}</button>
                    </div>
                  ))
                : epp.map((e) => (
                    <div key={e.nombre} className="demo-row">
                      <span className="ico" style={{ width: 38, height: 38 }}><Icon name="shield" size={18} /></span>
                      <span className="demo-name"><strong>{e.nombre}</strong><small>Mínimo {e.minimo} {e.unidad}</small></span>
                      <span className={`pill ${e.stock <= e.minimo ? "pill-amber" : "pill-green"}`}>{e.stock} {e.unidad}</span>
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => entregar(e.nombre)} disabled={e.stock === 0}>Entregar 1</button>
                    </div>
                  ))}
            </div>

            <div className="demo-actions">
              <button type="button" className="btn btn-primary" onClick={escanear}><Icon name="qr" size={18} /> Escanear QR</button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={reiniciar}>Reiniciar</button>
            </div>
            {aviso && (
              <div className="demo-toast" role="status">
                <Icon name="mail" size={18} /> {aviso}
                <button type="button" aria-label="Cerrar aviso" onClick={() => setAviso("")}>×</button>
              </div>
            )}
          </div>

          <div className="panel glass demo-log">
            <h3 style={{ fontSize: 20 }}>Registro en vivo</h3>
            <p className="small" style={{ marginTop: 4 }}>Lo que vería tu supervisor desde su celular.</p>
            <ol>
              {log.map((l, i) => <li key={l + i}>{l}</li>)}
            </ol>
            <a href="#cotizar" className="btn btn-primary" style={{ marginTop: "auto" }}>Quiero esto en mi empresa <Icon name="arrow" size={18} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
