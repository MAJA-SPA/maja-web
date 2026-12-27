"use client";

import { useEffect, useRef, useState } from "react";
import { BotonConsola } from "./Consola";
import { LogoMaja } from "./Pixel";
import { CUPOS, CUPOS_HASTA, MES_CUPOS } from "./contacto";

const ENLACES = [
  ["#servicios", "Servicios"],
  ["#casos", "Casos"],
  ["#demo", "Demo"],
  ["#calidad", "Calidad"],
  ["#tesis", "Tesis"],
  ["#equipo", "Quiénes somos"],
] as const;

/** Franja del diagnóstico gratis. Los cupos se dejan de mostrar solos cuando termina el mes. */
export function Oferta() {
  const [vigente, setVigente] = useState(true);
  useEffect(() => {
    setVigente(new Date().toLocaleDateString("en-CA", { timeZone: "America/Santiago" }) <= CUPOS_HASTA);
  }, []);
  return (
    <p className="offer">
      <span><strong>Diagnóstico gratis</strong>{vigente ? `: ${CUPOS} cupos en ${MES_CUPOS}` : " para tu empresa"}</span> <a href="#cotizar">Pedir el mío</a>
    </p>
  );
}

export default function Navegacion() {
  const [abierto, setAbierto] = useState(false);
  const boton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAbierto(false);
      boton.current?.focus();
    };
    const ancho = window.matchMedia("(min-width: 1025px)");
    const cerrar = () => setAbierto(false);
    document.documentElement.classList.add("cs-lock");
    addEventListener("keydown", tecla);
    ancho.addEventListener("change", cerrar);
    return () => {
      document.documentElement.classList.remove("cs-lock");
      removeEventListener("keydown", tecla);
      ancho.removeEventListener("change", cerrar);
    };
  }, [abierto]);

  return (
    <nav className="nav" aria-label="Principal">
      <div className="wrap nav-in">
        <a href="#inicio" aria-label="MAJA, inicio"><LogoMaja alto={34} /></a>
        <div className="nav-links">
          {ENLACES.map(([h, t]) => <a className="nl" key={h} href={h}>{t}</a>)}
          <BotonConsola />
          <a className="btn btn-primary btn-sm" href="#cotizar">Cotizar</a>
          <button ref={boton} type="button" className="nav-menu" aria-expanded={abierto} aria-controls="menu" onClick={() => setAbierto((v) => !v)}>{abierto ? "Cerrar" : "Menú"}</button>
        </div>
      </div>
      {abierto && (
        <div className="menu" id="menu" data-lenis-prevent="">
          {[...ENLACES, ["#calculadora", "Calculadora"], ["#cotizar", "Cotizar"]].map(([h, t]) => <a key={h} href={h} onClick={() => setAbierto(false)}>{t}</a>)}
        </div>
      )}
    </nav>
  );
}
