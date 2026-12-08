"use client";

import { useEffect, useRef, useState } from "react";
import { SOCIOS, linkWhatsApp } from "./contacto";

export default function WhatsAppFab() {
  const [abierto, setAbierto] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const cerrar = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setAbierto(false);
    };
    document.addEventListener("mousedown", cerrar);
    document.addEventListener("keydown", cerrar);
    return () => {
      document.removeEventListener("mousedown", cerrar);
      document.removeEventListener("keydown", cerrar);
    };
  }, [abierto]);

  return (
    <div className="wa-fab" ref={ref}>
      {abierto && (
        <div
          id="wa-menu"
          className="wa-menu"
          style={{ background: "#0E1525", border: "1px solid #26324F", borderRadius: 12, padding: 8, display: "flex", flexDirection: "column", gap: 4, boxShadow: "0 12px 32px rgba(0,0,0,0.45)" }}
        >
          <p style={{ margin: "6px 12px 4px", fontSize: 13, color: "#A9B6CB" }}>¿Con quién quieres hablar?</p>
          {SOCIOS.map((s) => (
            <a
              key={s.wa}
              href={linkWhatsApp(s.wa, s.corto)}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "block", padding: 12, borderRadius: 8, color: "#E6ECF5", textDecoration: "none", fontSize: 15, minHeight: 44 }}
            >
              WhatsApp de <strong>{s.corto}</strong>
            </a>
          ))}
        </div>
      )}
      <button
        type="button"
        aria-expanded={abierto}
        aria-controls="wa-menu"
        onClick={() => setAbierto((v) => !v)}
        className="btn-primary"
        style={{ font: "inherit", cursor: "pointer", border: 0, display: "flex", alignItems: "center", gap: 10, background: "#3EE6F5", color: "#041016", fontWeight: 600, fontSize: 15, padding: "14px 20px", borderRadius: 999, minHeight: 44, boxShadow: "0 8px 24px rgba(0,0,0,0.35)" }}
      >
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#041016" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-5.1A8.5 8.5 0 1 1 21 11.5z" />
        </svg>
        Escríbenos
      </button>
    </div>
  );
}
