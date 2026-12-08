"use client";

import { useState } from "react";
import { CORREO, SOCIOS, linkWhatsApp } from "./contacto";

// Claves públicas (publishable): están hechas para ir en el navegador. La tabla solo permite insertar.
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://isstwxqlupouginnlgby.supabase.co";
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "sb_publishable_MEZxrTUAgAN8TjzZyk-hwQ_S-Mg4YVE";

type Estado = "listo" | "enviando" | "enviado" | "error";

const campo: React.CSSProperties = { font: "inherit", fontWeight: 400, padding: 12, background: "#070B14", color: "#E6ECF5", border: "1px solid #26324F", borderRadius: 8, width: "100%" };
const etiqueta: React.CSSProperties = { display: "flex", flexDirection: "column", gap: 6, fontSize: 14, fontWeight: 600 };

export default function ContactForm() {
  const [estado, setEstado] = useState<Estado>("listo");
  const [error, setError] = useState("");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const datos = new FormData(e.currentTarget);
    if (datos.get("sitio")) return; // trampa para bots
    const nombre = String(datos.get("nombre") ?? "").trim();
    const contacto = String(datos.get("contacto") ?? "").trim();
    const mensaje = String(datos.get("mensaje") ?? "").trim();
    if (nombre.length < 2 || contacto.length < 5) {
      setError("Escribe tu nombre y un teléfono o correo para contactarte.");
      setEstado("error");
      return;
    }
    setEstado("enviando");
    setError("");
    try {
      if (!SUPABASE_URL || !SUPABASE_KEY) throw new Error("sin configuración");
      const r = await fetch(`${SUPABASE_URL}/rest/v1/contactos`, {
        method: "POST",
        headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify({ nombre, contacto, mensaje: mensaje || null, origen: "web" }),
      });
      if (!r.ok) throw new Error(String(r.status));
      setEstado("enviado");
      e.currentTarget?.reset();
    } catch {
      setError("No pudimos enviar el formulario. Escríbenos directo por WhatsApp o correo.");
      setEstado("error");
    }
  }

  if (estado === "enviado") {
    return (
      <div role="status" style={{ flex: "1 1 380px", minWidth: 0, background: "#0E1525", border: "1px solid #26324F", borderRadius: 16, padding: 28 }}>
        <h3 style={{ margin: "0 0 8px", fontSize: 22, color: "#E6ECF5" }}>¡Recibido!</h3>
        <p style={{ margin: 0, color: "#A9B6CB", lineHeight: 1.55 }}>Te contactamos dentro de 24 horas hábiles para agendar tu diagnóstico. Si es urgente, escríbenos por WhatsApp.</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 18 }}>
          {SOCIOS.map((s) => (
            <a key={s.wa} href={linkWhatsApp(s.wa, s.corto)} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ border: "1px solid #3EE6F5", color: "#3EE6F5", textDecoration: "none", fontWeight: 600, padding: "12px 16px", borderRadius: 8 }}>
              WhatsApp de {s.corto}
            </a>
          ))}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={enviar} noValidate style={{ flex: "1 1 380px", minWidth: 0, background: "#0E1525", color: "#E6ECF5", border: "1px solid #26324F", borderRadius: 16, padding: 28, display: "flex", flexDirection: "column", gap: 16 }}>
      <label style={etiqueta}>
        Nombre y empresa
        <input name="nombre" type="text" autoComplete="organization" placeholder="Juan Pérez, Maestranza Norte" maxLength={120} required style={campo} />
      </label>
      <label style={etiqueta}>
        Teléfono o correo
        <input name="contacto" type="text" autoComplete="tel" placeholder="+56 9 1234 5678" maxLength={120} required style={campo} />
      </label>
      <label style={etiqueta}>
        ¿Qué te gustaría mejorar?
        <textarea name="mensaje" rows={4} maxLength={2000} placeholder="Ej.: controlar el pañol, agendar mantenciones, vender por WhatsApp…" style={{ ...campo, resize: "vertical" }} />
      </label>
      <input name="sitio" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: -9999, width: 1, height: 1, opacity: 0 }} />
      {estado === "error" && (
        <p role="alert" style={{ margin: 0, color: "#FBBF6A", fontSize: 14 }}>
          {error} <a href={`mailto:${CORREO}`} style={{ color: "#FBBF6A" }}>{CORREO}</a>
        </p>
      )}
      <button type="submit" disabled={estado === "enviando"} className="btn-primary" style={{ font: "inherit", fontWeight: 600, background: "#3EE6F5", color: "#041016", border: 0, borderRadius: 8, padding: 16, cursor: "pointer", minHeight: 48, opacity: estado === "enviando" ? 0.7 : 1 }}>
        {estado === "enviando" ? "Enviando…" : "Quiero mi diagnóstico"}
      </button>
    </form>
  );
}
