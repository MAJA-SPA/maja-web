"use client";

import { useEffect, useRef, useState } from "react";

/* El píxel cian del logo como firma de la web: arma el logo al cargar
   y recorre un riel marcando en qué sección vas. */

const LETRAS =
  "M426 68H398V150H426ZM56 188V122L99 165V107.49L64 68H28V188ZM178 68H142L107 107.49V165L150 122V188H178ZM250 125.6V68H242L194 188H224ZM258 68V125.6L284 188H314L266 68ZM500 125.6V68H492L444 188H474ZM508 68V125.6L534 188H564L516 68ZM362 160V128H334V188H426V160Z";

export function LogoMaja({ alto = 32 }: { alto?: number }) {
  return (
    <svg className="logo-px" viewBox="0 0 592 256" height={alto} width={(alto * 592) / 256} role="img" aria-label="MAJA">
      <path fill="#fff" fillRule="evenodd" d={LETRAS} />
      <rect className="lp lp1" x="246" y="154" width="16" height="16" fill="#3EE6F5" />
      <rect className="lp lp2" x="496" y="154" width="16" height="16" fill="#3EE6F5" />
    </svg>
  );
}

/** El logo a todo el ancho, para el cierre de la página. */
export function LogoGigante() {
  return (
    <svg className="logo-xl" viewBox="28 68 536 120" aria-hidden="true">
      <path fillRule="evenodd" d={LETRAS} />
      <rect x="246" y="154" width="16" height="16" fill="#3EE6F5" />
      <rect x="496" y="154" width="16" height="16" fill="#3EE6F5" />
    </svg>
  );
}

const SECCIONES = [
  ["inicio", "Inicio"],
  ["antes-despues", "Antes y después"],
  ["servicios", "Servicios"],
  ["casos", "Casos"],
  ["calculadora", "Calculadora"],
  ["demo", "Demo"],
  ["calidad", "Calidad"],
  ["como", "Cómo trabajamos"],
  ["tesis", "Tesis"],
  ["equipo", "Quiénes somos"],
  ["cotizar", "Cotizar"],
  ["preguntas", "Preguntas"],
] as const;

export function PixelRail() {
  const px = useRef<HTMLSpanElement>(null);
  const riel = useRef<HTMLElement>(null);
  const [activa, setActiva] = useState("inicio");
  const [marcas, setMarcas] = useState<number[]>([]);

  useEffect(() => {
    let raf = 0;
    let tops: number[] = [];
    const medir = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      tops = SECCIONES.map(([id]) => document.getElementById(id)?.getBoundingClientRect().top ?? 0).map((t) => t + scrollY);
      setMarcas(tops.map((t) => Math.min(1, Math.max(0, (t - 80) / max))));
    };
    const pintar = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, scrollY / max) : 0;
      riel.current?.style.setProperty("--p", String(p));
      let act: string = SECCIONES[0][0];
      tops.forEach((t, i) => { if (scrollY + innerHeight * 0.35 >= t) act = SECCIONES[i][0]; });
      setActiva((a) => (a === act ? a : act));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(pintar); };
    medir();
    pintar();
    const ro = new ResizeObserver(() => { medir(); pintar(); });
    ro.observe(document.body);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <nav className="rail" ref={riel} aria-label="Secciones de la página">
      <span className="rail-line" aria-hidden="true"><i /></span>
      {SECCIONES.map(([id, nombre], i) => (
        <a key={id} href={`#${id}`} className={`rail-m${activa === id ? " on" : ""}`} style={{ top: `${(marcas[i] ?? i / (SECCIONES.length - 1)) * 100}%` }} aria-current={activa === id ? "true" : undefined}>
          <span>{nombre}</span>
        </a>
      ))}
      <span className="rail-px" ref={px} aria-hidden="true" />
    </nav>
  );
}
