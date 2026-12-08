"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { SOCIOS, linkWhatsApp } from "./contacto";

/** Botón flotante (computador) con menú para elegir socio. */
export function WhatsAppFab() {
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
        <div id="wa-menu" className="wa-menu">
          <p style={{ margin: "6px 12px 4px", fontSize: 13, color: "var(--muted)" }}>¿Con quién quieres hablar?</p>
          {SOCIOS.map((s) => (
            <a key={s.wa} href={linkWhatsApp(s.wa, s.corto)} target="_blank" rel="noopener noreferrer">WhatsApp de <strong>{s.corto}</strong></a>
          ))}
        </div>
      )}
      <button type="button" className="btn btn-primary glow" aria-expanded={abierto} aria-controls="wa-menu" onClick={() => setAbierto((v) => !v)} style={{ borderRadius: 999, border: 0 }}>
        <Icon name="chat" /> Escríbenos
      </button>
    </div>
  );
}

/** Barra inferior fija en celular, con selector de socio para WhatsApp. */
export function MobileBar() {
  const [abierto, setAbierto] = useState(false);
  return (
    <div className="mobile-bar">
      {abierto && (
        <div className="wa-menu" style={{ left: 14, right: 14, width: "auto", bottom: 70 }}>
          <p style={{ margin: "6px 12px 4px", fontSize: 13, color: "var(--muted)" }}>¿Con quién quieres hablar?</p>
          {SOCIOS.map((s) => (
            <a key={s.wa} href={linkWhatsApp(s.wa, s.corto)} target="_blank" rel="noopener noreferrer" onClick={() => setAbierto(false)}>WhatsApp de <strong>{s.nombre}</strong></a>
          ))}
        </div>
      )}
      <button type="button" className="btn btn-ghost btn-sm" aria-expanded={abierto} onClick={() => setAbierto((v) => !v)}><Icon name="chat" size={18} /> WhatsApp</button>
      <a className="btn btn-primary btn-sm" href="#cotizar" onClick={() => setAbierto(false)}>Cotizar</a>
    </div>
  );
}

/** Brillo que sigue al cursor en tarjetas (solo con mouse). */
export function Spotlight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return;
    const mover = (e: PointerEvent) => {
      const el = (e.target as HTMLElement)?.closest?.<HTMLElement>(".glass, .card, .case, .price, .step, .person");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", mover, { passive: true });
    return () => document.removeEventListener("pointermove", mover);
  }, []);
  return null;
}
