"use client";

import { useState } from "react";
import Icon from "./Icon";
import { CORREO, SOCIOS, linkWhatsApp } from "./contacto";

// Claves públicas (publishable): están hechas para ir en el navegador. La tabla solo permite insertar.
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://isstwxqlupouginnlgby.supabase.co";
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "sb_publishable_MEZxrTUAgAN8TjzZyk-hwQ_S-Mg4YVE";

const RUBROS = [
  { id: "Mantenimiento o minería", icon: "wrench", sub: "Contratista, faena, planta" },
  { id: "Paradas de planta", icon: "truck", sub: "Mantenciones mayores" },
  { id: "Pyme o comercio", icon: "store", sub: "Comida, ropa, accesorios" },
  { id: "Otro", icon: "spark", sub: "Cuéntanos en el paso 3" },
];
const NECESIDADES = ["Página web", "Catálogo y pedidos", "Control de pañol", "Personal y acreditación", "Órdenes de trabajo", "Informes y tableros", "Fotos y contenido con IA", "No sé, quiero asesoría"];

type Estado = "editando" | "enviando" | "enviado";

export default function Cotizador() {
  const [paso, setPaso] = useState(1);
  const [rubro, setRubro] = useState("");
  const [nec, setNec] = useState<string[]>([]);
  const [nombre, setNombre] = useState("");
  const [contacto, setContacto] = useState("");
  const [detalle, setDetalle] = useState("");
  const [estado, setEstado] = useState<Estado>("editando");
  const [error, setError] = useState("");

  const resumen = `Rubro: ${rubro || "sin indicar"}. Necesito: ${nec.join(", ") || "sin indicar"}.${detalle ? ` Detalle: ${detalle}` : ""}`;
  const toggle = (n: string) => setNec((v) => (v.includes(n) ? v.filter((x) => x !== n) : [...v, n]));

  async function enviar() {
    if (nombre.trim().length < 2 || contacto.trim().length < 5) {
      setError("Escribe tu nombre y un teléfono o correo.");
      return;
    }
    setError("");
    setEstado("enviando");
    try {
      const r = await fetch(`${SUPABASE_URL}/rest/v1/contactos`, {
        method: "POST",
        headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify({ nombre: nombre.trim().slice(0, 120), contacto: contacto.trim().slice(0, 120), mensaje: resumen.slice(0, 2000), origen: "cotizador" }),
      });
      if (!r.ok) throw new Error(String(r.status));
      setEstado("enviado");
    } catch {
      setEstado("editando");
      setError("No pudimos enviarlo. Usa WhatsApp o escribe a " + CORREO);
    }
  }

  return (
    <section className="section" id="cotizar" data-reveal="">
      <div className="wrap">
        <div className="quote">
          <div>
            <p className="eyebrow">Cotiza en 1 minuto</p>
            <h2 className="h2">Cuéntanos qué necesitas</h2>
            <p className="lead">Tres toques y te respondemos dentro de 24 horas hábiles. Diagnóstico gratis, por videollamada o en tu empresa.</p>
            <div className="contact-list">
              {SOCIOS.map((s) => (
                <a key={s.wa} className="wa-card glass" href={linkWhatsApp(s.wa, s.corto)} target="_blank" rel="noopener noreferrer">
                  <span className="avatar" style={{ width: 46, height: 46, fontSize: 18, borderRadius: 14 }}>{s.inicial}</span>
                  <span><strong>{s.nombre}</strong><small>WhatsApp {s.telefono}</small></span>
                  <span style={{ marginLeft: "auto", color: "var(--green)" }}><Icon name="chat" /></span>
                </a>
              ))}
              <a className="wa-card glass" href={`mailto:${CORREO}?subject=${encodeURIComponent("Cotización desde la web de MAJA")}`}>
                <span className="ico"><Icon name="mail" /></span>
                <span><strong>Correo</strong><small>{CORREO}</small></span>
              </a>
            </div>
          </div>

          <div className="panel glass" aria-live="polite">
            {estado === "enviado" ? (
              <div style={{ textAlign: "center", padding: "24px 0" }}>
                <span className="ico" style={{ width: 64, height: 64, margin: "0 auto", borderRadius: 20 }}><Icon name="check" size={30} /></span>
                <h3 style={{ fontSize: 26, marginTop: 18 }}>¡Listo, {nombre.split(" ")[0]}!</h3>
                <p style={{ color: "var(--muted)", marginTop: 8 }}>Te contactamos pronto. Si es urgente, escríbenos ahora:</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", marginTop: 18 }}>
                  {SOCIOS.map((s) => (
                    <a key={s.wa} className="btn btn-ghost" href={linkWhatsApp(s.wa, s.corto, resumen)} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} /> {s.corto}</a>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <div className="progress" aria-label={`Paso ${paso} de 3`}>
                  {[1, 2, 3].map((n) => <i key={n} className={n <= paso ? "on" : ""} />)}
                </div>
                {paso === 1 && (
                  <>
                    <h3 style={{ fontSize: 22, marginBottom: 14 }}>1. ¿A qué se dedica tu empresa?</h3>
                    <div className="opts">
                      {RUBROS.map((r) => (
                        <button key={r.id} type="button" className="opt" aria-pressed={rubro === r.id} onClick={() => { setRubro(r.id); setPaso(2); }}>
                          <span className="ico"><Icon name={r.icon} /></span>
                          <span><strong>{r.id}</strong><small>{r.sub}</small></span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
                {paso === 2 && (
                  <>
                    <h3 style={{ fontSize: 22, marginBottom: 14 }}>2. ¿Qué te gustaría tener? <span className="small">(elige varias)</span></h3>
                    <div className="opts">
                      {NECESIDADES.map((n) => (
                        <button key={n} type="button" className="opt" aria-pressed={nec.includes(n)} onClick={() => toggle(n)} style={{ minHeight: 52 }}>
                          <span style={{ color: nec.includes(n) ? "var(--cyan)" : "var(--faint)" }}><Icon name="check" size={18} /></span>
                          <strong style={{ fontWeight: 500 }}>{n}</strong>
                        </button>
                      ))}
                    </div>
                    <div className="q-actions">
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setPaso(1)}><Icon name="back" size={16} /> Atrás</button>
                      <button type="button" className="btn btn-primary btn-sm" onClick={() => setPaso(3)} disabled={nec.length === 0} style={{ opacity: nec.length ? 1 : 0.5 }}>Siguiente <Icon name="arrow" size={16} /></button>
                    </div>
                  </>
                )}
                {paso === 3 && (
                  <>
                    <h3 style={{ fontSize: 22, marginBottom: 14 }}>3. ¿Cómo te contactamos?</h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                      <label className="field">Nombre y empresa<input value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Juan Pérez, Maestranza Norte" maxLength={120} autoComplete="organization" /></label>
                      <label className="field">WhatsApp o correo<input value={contacto} onChange={(e) => setContacto(e.target.value)} placeholder="+56 9 1234 5678" maxLength={120} autoComplete="tel" /></label>
                      <label className="field">Algo más (opcional)<textarea rows={3} value={detalle} onChange={(e) => setDetalle(e.target.value)} maxLength={1500} placeholder="Ej.: somos 40 trabajadores y perdemos herramientas cada mes" /></label>
                    </div>
                    {error && <p role="alert" style={{ color: "var(--amber)", fontSize: 14, marginTop: 12 }}>{error}</p>}
                    <div className="q-actions">
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setPaso(2)}><Icon name="back" size={16} /> Atrás</button>
                      <button type="button" className="btn btn-primary" onClick={enviar} disabled={estado === "enviando"}>{estado === "enviando" ? "Enviando…" : "Enviar y pedir diagnóstico"}</button>
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
