"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import Pantalla from "./Pantallas";
import PlantaViva from "./PlantaViva";
import type { Encuadre } from "./pixeles/motor";

/* Portada: una faena hecha de píxeles se convierte en tienda y termina dentro de un celular
   a medida que bajas. Con el mouse alumbras la planta y lees sus sensores (lecturas de ejemplo). */

const SENSORES = [
  { id: "CH-01", nombre: "Chancador", lectura: "Vibración 4,2 mm/s", alerta: false, en: [-38, 25, 0] },
  { id: "ML-02", nombre: "Molino", lectura: "Descanso a 71 °C", alerta: true, en: [7, 23, 2] },
  { id: "BC-04", nombre: "Bomba", lectura: "Presión 3,8 bar", alerta: false, en: [32, 6, 13] },
] as const;

const ESTADOS = [
  ["Tu faena", "Pañol, personal y paradas"],
  ["Tu negocio", "Pedidos, stock y caja"],
  ["En tu celular", "Todo junto y al día"],
] as const;

const lim = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
/** Avance del scroll (0 a 1) a estado del modelo (0 faena, 1 tienda, 2 celular), con pausas en cada uno. */
const aEstado = (s: number) => lim((s - 0.05) / 0.34) + lim((s - 0.5) / 0.34);

export default function Hero() {
  const seccion = useRef<HTMLElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const texto = useRef<HTMLDivElement>(null);
  const app = useRef<HTMLDivElement>(null);
  const puntos = useRef<(HTMLDivElement | null)[]>([]);
  const [modo, setModo] = useState<"cargando" | "3d" | "quieto" | "plano">("cargando");
  const [estado, setEstado] = useState(0);

  useEffect(() => {
    const sec = seccion.current, cv = lienzo.current, tx = texto.current, ap = app.current;
    if (!sec || !cv || !tx || !ap) return;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fino = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let vivo = true, raf = 0, limpiar = () => {};

    (async () => {
      let motor;
      try {
        const { crearMotor } = await import("./pixeles/motor");
        if (!vivo) return;
        motor = crearMotor(cv);
      } catch { /* sin WebGL2: queda el plano técnico */ }
      if (!vivo) return;
      if (!motor) return setModo("plano");
      const m = motor;
      setModo(quieto ? "quieto" : "3d");

      let dpr = Math.min(devicePixelRatio, fino ? 1.75 : 1.5);
      let ancho = 0, alto = 0, visible = true, p = 0, act = 0, inicio = 0;
      const mouse: [number, number] = [0, 0], meta: [number, number] = [0, 0];
      let foco = 0, metaFoco = 0;
      const medir = () => {
        ancho = cv.clientWidth;
        alto = cv.clientHeight;
        cv.width = Math.round(ancho * dpr);
        cv.height = Math.round(alto * dpr);
      };
      const encuadre = (): Encuadre => {
        if (ancho > 960) return { dx: ancho > 1700 ? 0.5 : 0.45, dy: -0.04, fx: ancho > 1700 ? 0.54 : 0.6, fy: 0.84 };
        // En celular la escena parte abajo y se queda con toda la pantalla cuando el texto se va.
        const k = lim((p - 0.15) / 0.5);
        return { dx: 0, dy: -0.4 + 0.4 * k, fx: 0.95, fy: 0.5 + 0.24 * k };
      };

      const cuadro = (ms: number) => {
        inicio ||= ms;
        const t = (ms - inicio) / 1000;
        const r = sec.getBoundingClientRect();
        const s = quieto ? 0 : lim(-r.top / Math.max(1, r.height - alto));
        p = aEstado(s);
        mouse[0] += (meta[0] - mouse[0]) * 0.1;
        mouse[1] += (meta[1] - mouse[1]) * 0.1;
        foco += (metaFoco - foco) * 0.08;
        m.dibujar({ p, entrada: quieto ? 1 : lim(t / 2.4), t: quieto ? 4 : t, mouse, foco }, encuadre());

        if (ancho <= 960) {
          const o = 1 - lim(p / 0.35);
          tx.style.opacity = String(o);
          tx.style.visibility = o ? "visible" : "hidden";
        } else tx.style.opacity = tx.style.visibility = "";

        // La app de verdad aparece justo encima de la pantalla hecha de cubos.
        const ver = lim((p - 1.86) / 0.12);
        ap.style.opacity = String(ver);
        if (ver) {
          const [a, b] = m.pantalla();
          ap.style.transform = `translate(${a[0] * ancho}px, ${a[1] * alto}px) scale(${((b[0] - a[0]) * ancho) / 280})`;
        }

        const etiquetas = (t > 2 || quieto) && p < 0.04;
        let cerca = -1, mejor = 0.2;
        const pos = SENSORES.map(({ en }) => m.proyectar(en[0], en[1], en[2]));
        if (foco > 0.4) pos.forEach(([x, y], i) => {
          const d = Math.hypot((x * 2 - 1 - mouse[0]) * (ancho / alto), 1 - y * 2 - mouse[1]);
          if (d < mejor) { mejor = d; cerca = i; }
        });
        puntos.current.forEach((el, i) => {
          if (!el) return;
          el.style.transform = `translate(${pos[i][0] * ancho}px, ${pos[i][1] * alto}px)`;
          el.classList.toggle("ver", etiquetas);
          el.classList.toggle("abierto", cerca === i || (cerca < 0 && SENSORES[i].alerta));
        });

        const e = Math.round(p);
        if (e !== act) { act = e; setEstado(e); }
      };

      // Si el equipo no da abasto, baja la resolución antes que la fluidez.
      let previo = 0, lentos = 0;
      const bucle = (ms: number) => {
        raf = 0;
        if (previo && ms - previo < 200) lentos = lim(lentos + (ms - previo > 26 ? 1 : -1), 0, 40);
        if (lentos === 40 && dpr > 0.8) { dpr = Math.max(0.8, dpr * 0.75); lentos = 0; medir(); }
        previo = ms;
        cuadro(ms);
        if (visible && !quieto) raf = requestAnimationFrame(bucle);
      };
      const seguir = () => { if (!raf) raf = requestAnimationFrame(bucle); };
      const mover = (e: PointerEvent) => {
        const r = cv.getBoundingClientRect();
        meta[0] = ((e.clientX - r.left) / r.width) * 2 - 1;
        meta[1] = 1 - ((e.clientY - r.top) / r.height) * 2;
        metaFoco = 1;
      };
      const salir = () => { metaFoco = 0; };

      medir();
      seguir();
      const ro = new ResizeObserver(() => { medir(); seguir(); });
      ro.observe(cv);
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; previo = 0; if (visible) seguir(); });
      io.observe(sec);
      if (fino && !quieto) {
        sec.addEventListener("pointermove", mover, { passive: true });
        sec.addEventListener("pointerleave", salir);
      }
      limpiar = () => {
        ro.disconnect();
        io.disconnect();
        sec.removeEventListener("pointermove", mover);
        sec.removeEventListener("pointerleave", salir);
      };
    })();

    return () => { vivo = false; cancelAnimationFrame(raf); limpiar(); };
  }, []);

  return (
    <header className={`hero ${modo}`} id="inicio" ref={seccion}>
      <div className="hero-fijo">
        {modo === "plano" && <PlantaViva />}
        <canvas ref={lienzo} className="hero-lienzo" aria-hidden="true" />
        <div className="hero-capa" aria-hidden="true">
          <div className="hero-app" ref={app}><Pantalla id="hoy" /></div>
          {SENSORES.map((s, i) => (
            <div key={s.id} className={`sensor${s.alerta ? " alerta" : ""}`} ref={(el) => { puntos.current[i] = el; }}>
              <i />
              <p><b>{s.nombre} {s.id}</b>{s.lectura}<small>Lectura de ejemplo</small></p>
            </div>
          ))}
        </div>
        <div className="wrap hero-in">
          <div className="hero-txt" ref={texto}>
            <h1>Tu operación en el celular, sin papeles ni planillas sueltas</h1>
            <p className="lead">Apps y páginas web a medida para contratistas mineros y pymes, hechas en Iquique por gente que conoce el terreno.</p>
            <div className="hero-ctas">
              <a href="#cotizar" className="btn btn-primary">Cotiza en 1 minuto <Icon name="arrow" size={18} /></a>
              <a href="#calculadora" className="btn btn-ghost">¿Cuánto estás perdiendo?</a>
            </div>
          </div>
        </div>
        <ol className="hero-estados" aria-hidden="true">
          {ESTADOS.map(([t, d], i) => <li key={t} className={i === estado ? "on" : ""}><i /><span><strong>{t}</strong>{d}</span></li>)}
        </ol>
      </div>
    </header>
  );
}
