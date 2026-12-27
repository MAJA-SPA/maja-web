"use client";

import { useEffect, useRef } from "react";

/* La línea de luz de la portada sigue por toda la página: baja por el margen, cruza de lado a lado
   entre una sección y otra y llega hasta el nombre MAJA. Nunca pasa por encima de un párrafo. */

const BARRA = 64;

export default function LineaLuz() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current, ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, ancho = 0, alto = 0, avance = 0;
    let pts: [number, number][] = [];
    let claras: [number, number][] = [];

    const medir = () => {
      ancho = cv.clientWidth;
      alto = cv.clientHeight;
      const dpr = Math.min(devicePixelRatio, 2);
      cv.width = Math.round(ancho * dpr);
      cv.height = Math.round(alto * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const doc = (e: Element) => { const r = e.getBoundingClientRect(); return [r.top + scrollY, r.bottom + scrollY] as [number, number]; };
      const secciones = [...document.querySelectorAll("main > section[id]")].map(doc);
      claras = [...document.querySelectorAll(".campo")].map(doc);
      const logo = document.querySelector(".logo-xl");
      if (!secciones.length || !logo) return;
      const izq = ancho > 1100 ? ancho * 0.026 : 7, der = ancho - izq, cruce = ancho > 1100 ? 150 : 74;
      // Puntos con tangente vertical; entre dos lados distintos la curva es una S suave.
      const nudos: [number, number][] = [[ancho * 0.7, secciones[0][0] - 130]];
      secciones.forEach(([arriba], i) => {
        const x = i % 2 ? izq : der, previo = i % 2 ? der : izq;
        if (i) nudos.push([previo, arriba - cruce * 0.75]);
        nudos.push([x, arriba + cruce * (i ? 0.75 : 1)]);
      });
      const fin = doc(logo);
      // Al final entra al nombre MAJA por el espacio libre que queda sobre él.
      nudos.push([secciones.length % 2 ? der : izq, fin[0] - 58], [ancho / 2, fin[0] - 10]);
      pts = [nudos[0]];
      for (let i = 1; i < nudos.length; i++) {
        const [x0, y0] = nudos[i - 1], [x1, y1] = nudos[i];
        const n = x0 === x1 ? 1 : 36;
        for (let k = 1; k <= n; k++) {
          const t = k / n, u = 1 - t, m = (y0 + y1) / 2;
          pts.push([u * u * u * x0 + 3 * u * u * t * x0 + 3 * u * t * t * x1 + t * t * t * x1, u * u * u * y0 + 3 * u * u * t * m + 3 * u * t * t * m + t * t * t * y1]);
        }
      }
    };

    const trazar = (tope: number, y: number) => {
      ctx.beginPath();
      let punta: [number, number] | null = null;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        let b = pts[i];
        if (a[1] >= tope) break;
        if (b[1] > tope) { const k = (tope - a[1]) / (b[1] - a[1]); b = [a[0] + (b[0] - a[0]) * k, tope]; }
        punta = b;
        if (b[1] < y - 60 || a[1] > y + alto + 60) continue;
        ctx.moveTo(a[0], a[1] - y);
        ctx.lineTo(b[0], b[1] - y);
      }
      return punta;
    };

    const dibujar = () => {
      raf = 0;
      const y = scrollY + BARRA, meta = quieto ? 1e9 : scrollY + innerHeight * (scrollY + innerHeight > document.documentElement.scrollHeight - 80 ? 1 : 0.72);
      avance = quieto ? meta : avance + (meta - avance) * 0.12;
      if (!quieto && Math.abs(meta - avance) < 0.4) avance = meta;
      ctx.clearRect(0, 0, ancho, alto);
      ctx.lineCap = "round";
      const punta = trazar(avance, y);
      const capas: [number, string][] = [[14, "rgba(62,214,236,0.05)"], [6, "rgba(62,214,236,0.13)"], [1.6, "#a9f1fa"]];
      for (const [w, c] of capas) { ctx.lineWidth = w; ctx.strokeStyle = c; ctx.stroke(); }
      if (punta && !quieto && punta[1] < pts[pts.length - 1][1]) {
        const g = ctx.createRadialGradient(punta[0], punta[1] - y, 0, punta[0], punta[1] - y, 34);
        g.addColorStop(0, "rgba(190,247,255,0.9)"); g.addColorStop(0.12, "rgba(90,224,244,0.5)"); g.addColorStop(1, "rgba(62,214,236,0)");
        ctx.fillStyle = g;
        ctx.fillRect(punta[0] - 34, punta[1] - y - 34, 68, 68);
      }
      // Sobre las secciones claras la luz pasa a tinta.
      for (const [a, b] of claras) {
        if (b < y || a > y + alto) continue;
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, a - y, ancho, b - a);
        ctx.clip();
        ctx.clearRect(0, a - y, ancho, b - a);
        trazar(avance, y);
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = "#0b8799";
        ctx.stroke();
        ctx.restore();
      }
      if (avance !== meta) pedir();
    };
    const pedir = () => { if (!raf) raf = requestAnimationFrame(dibujar); };

    medir();
    avance = scrollY;
    pedir();
    const ro = new ResizeObserver(() => { medir(); pedir(); });
    ro.observe(document.body);
    ro.observe(cv);
    addEventListener("scroll", pedir, { passive: true });
    return () => { ro.disconnect(); removeEventListener("scroll", pedir); cancelAnimationFrame(raf); };
  }, []);

  return <canvas ref={ref} className="linea-luz" aria-hidden="true" />;
}
