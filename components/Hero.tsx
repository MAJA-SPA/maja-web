"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

/* Portada: una toma de cine que avanza con el scroll. La cámara sigue la línea de luz desde el
   casco hasta el celular. Son cuadros ya renderizados (public/portada), así corre igual en cualquier equipo. */

const ESTADOS = [
  ["Tu faena", "Pañol, personal y paradas"],
  ["Tu negocio", "Pedidos, stock y caja"],
  ["En tu celular", "Todo junto y al día"],
] as const;

const CUADROS = { d: 177, m: 129 } as const;
/** Cuadros vecinos que se mantienen abiertos; más allá quedan solo los de referencia, para cuidar la memoria. */
const VECINOS = 9, REFERENCIA = 16;
const lim = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
/** Avance del scroll (0 a 1) a posición de la cámara (0 casco, 1 negocio, 2 celular), con pausas en cada parada. */
const aToma = (s: number) => lim((s - 0.04) / 0.38) + lim((s - 0.5) / 0.38);

export default function Hero() {
  const seccion = useRef<HTMLElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const escena = useRef<HTMLDivElement>(null);
  const texto = useRef<HTMLDivElement>(null);
  const [estado, setEstado] = useState(0);

  useEffect(() => {
    const sec = seccion.current, cv = lienzo.current, es = escena.current, tx = texto.current;
    const ctx = cv?.getContext("2d");
    if (!sec || !cv || !es || !tx || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fino = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const chica = matchMedia("(max-width: 960px)");
    const fijas = Array.from(es.querySelectorAll<HTMLElement>("picture"));
    let vivo = true, raf = 0, visible = true, p = -1, act = 0, sucio = true, tanda = 0, actual = 0, pintado = -1;
    let archivos: (Blob | undefined)[] = [];
    let cuadros = new Map<number, ImageBitmap>();
    const abriendo = new Set<number>();
    const mouse = [0, 0], meta = [0, 0];

    const abrir = async (i: number, id: number) => {
      const blob = archivos[i];
      if (!blob || cuadros.has(i) || abriendo.has(i)) return;
      abriendo.add(i);
      const b = await createImageBitmap(blob).catch(() => null);
      if (id !== tanda || !vivo) return b?.close();
      abriendo.delete(i);
      if (b) { cuadros.set(i, b); sucio = true; }
    };
    /** Abre los cuadros cercanos a la posición y cierra los que quedaron lejos. */
    const ventana = (c: number) => {
      for (const [i, b] of cuadros) if (i % REFERENCIA && Math.abs(i - c) > VECINOS + 3) { b.close(); cuadros.delete(i); }
      for (let k = 0; k <= VECINOS; k++) { abrir(c + k, tanda); abrir(c - k, tanda); }
    };

    // Primero unos pocos cuadros repartidos y después el resto: la toma responde desde el comienzo.
    const cargar = async () => {
      const id = ++tanda, set = chica.matches ? "m" : "d", n = CUADROS[set];
      cuadros.forEach((c) => c.close());
      cuadros = new Map();
      abriendo.clear();
      archivos = new Array(n);
      const orden = [...new Set([16, 8, 4, 2, 1].flatMap((paso) => Array.from({ length: Math.ceil(n / paso) }, (_, i) => i * paso)))];
      const uno = async () => {
        for (let i = orden.shift(); i !== undefined; i = orden.shift()) {
          try {
            const r = await fetch(`/portada/${set}/${String(i).padStart(3, "0")}.webp`);
            if (!r.ok) continue;
            const b = await r.blob();
            if (!vivo || id !== tanda) return;
            archivos[i] = b;
            if (i % REFERENCIA === 0 || Math.abs(i - actual) <= VECINOS) abrir(i, id);
          } catch { /* si falta un cuadro se usa el más cercano */ }
        }
      };
      await Promise.all(Array.from({ length: 6 }, uno));
    };

    const medir = () => {
      const dpr = Math.min(devicePixelRatio, 1.5);
      cv.width = Math.round(cv.clientWidth * dpr);
      cv.height = Math.round(cv.clientHeight * dpr);
      sucio = true;
    };
    const pintar = (img: ImageBitmap) => {
      const k = Math.max(cv.width / img.width, cv.height / img.height), w = img.width * k, h = img.height * k;
      ctx.drawImage(img, (cv.width - w) * (chica.matches ? 0.5 : 0.7), (cv.height - h) * 0.6, w, h);
    };
    const cercano = (c: number) => {
      let mejor = -1;
      for (const i of cuadros.keys()) if (mejor < 0 || Math.abs(i - c) < Math.abs(mejor - c)) mejor = i;
      return mejor;
    };

    const cuadro = () => {
      raf = 0;
      const r = sec.getBoundingClientRect();
      const s = lim(-r.top / Math.max(1, r.height - innerHeight));
      const destino = aToma(s);
      const antes = p;
      p = p < 0 ? destino : p + (destino - p) * 0.16;
      if (Math.abs(destino - p) < 0.0005) p = destino;
      if (p !== antes || sucio) {
        const c = Math.round((p / 2) * (CUADROS[chica.matches ? "m" : "d"] - 1));
        if (c !== actual) { actual = c; ventana(c); }
        const i = cercano(c);
        if (i >= 0 && (sucio || i !== pintado)) { pintar(cuadros.get(i)!); pintado = i; }
        sucio = false;
        // En cada parada entra la foto en alta resolución.
        fijas.forEach((el, n) => { el.style.opacity = String(i >= 0 ? lim(1.4 - Math.abs(p - n) / 0.008) : lim(1.5 - Math.abs(p - n) * 2)); });
        // El titular se retira para dejar pasar la toma y vuelve al subir.
        const o = 1 - lim(p / 0.28);
        tx.style.opacity = String(o);
        tx.style.visibility = o ? "visible" : "hidden";
        const e = Math.round(p);
        if (e !== act) { act = e; setEstado(e); }
        sec.style.setProperty("--p", String(p / 2));
      }
      if (fino) {
        mouse[0] += (meta[0] - mouse[0]) * 0.05;
        mouse[1] += (meta[1] - mouse[1]) * 0.05;
        es.style.transform = `translate3d(${mouse[0] * -12}px, ${mouse[1] * -7}px, 0) scale(1.025)`;
      }
      if (visible) raf = requestAnimationFrame(cuadro);
    };
    const mover = (e: PointerEvent) => { meta[0] = (e.clientX / innerWidth) * 2 - 1; meta[1] = (e.clientY / innerHeight) * 2 - 1; };

    medir();
    raf = requestAnimationFrame(cuadro);
    const ahorro = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const espera = ahorro ? 0 : window.setTimeout(cargar, 300);
    const ro = new ResizeObserver(medir);
    ro.observe(cv);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(cuadro); });
    io.observe(sec);
    if (!ahorro) chica.addEventListener("change", cargar);
    if (fino) sec.addEventListener("pointermove", mover, { passive: true });
    return () => {
      vivo = false;
      clearTimeout(espera);
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      chica.removeEventListener("change", cargar);
      sec.removeEventListener("pointermove", mover);
      cuadros.forEach((c) => c.close());
    };
  }, []);

  return (
    <header className="hero" id="inicio" ref={seccion}>
      <div className="hero-fijo">
        <div className="hero-escena" ref={escena} aria-hidden="true">
          <canvas ref={lienzo} />
          {[0, 1, 2].map((i) => (
            <picture key={i}>
              <source media="(max-width: 960px)" srcSet={`/portada/hd/m${i}.webp`} />
              <img src={`/portada/hd/d${i}.webp`} alt="" fetchPriority={i ? "low" : "high"} decoding="async" />
            </picture>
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
          {ESTADOS.map(([t, d], i) => <li key={t} className={i === estado ? "on" : ""}><strong>{t}</strong>{d}</li>)}
        </ol>
        <p className={`hero-nota${estado === 2 ? " on" : ""}`} aria-hidden="true">Pantalla de ejemplo, con datos ficticios</p>
      </div>
    </header>
  );
}
