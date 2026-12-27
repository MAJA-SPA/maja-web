"use client";

import { useEffect, useRef } from "react";
import type { Banda, Pieza } from "./pixeles/fondo";
import type { Objeto } from "./pixeles/objetos";

/* Fondo vivo de toda la página: cada sección tiene los objetos de su tema, a distintas distancias.
   x, y y lado son [computador, celular]. x: fracción del ancho. y: px desde el borde superior de la
   sección (o desde el inferior si es negativo). lado: px.
   pega: elemento fijo al que sigue en computador (y se mide desde su borde inferior). prof: 1 se mueve con la página, menos es más lejos. */
type Par = [number, number];
type Puesto = { en: string; obj: Objeto; x: Par; y: Par; lado: Par; giro: [number, number, number]; prof: number; alfa?: number; vuelta?: number; pega?: string };

const ESCENA: Puesto[] = [
  { en: "#inicio", obj: "perno", x: [0.4, 0.93], y: [66, 34], lado: [100, 60], giro: [0.5, 0.5, 0.6], prof: 1, alfa: 0.8, pega: ".hero-fijo" },
  { en: "#inicio", obj: "engranaje", x: [0.1, -0.02], y: [76, 590], lado: [140, 110], giro: [0.3, 0.6, 0], prof: 1, alfa: 0.7, vuelta: 0.15, pega: ".hero-fijo" },
  { en: "#antes-despues", obj: "lapiz", x: [0.72, 0.8], y: [190, 80], lado: [360, 190], giro: [0.2, 0.5, -0.75], prof: 0.92 },
  { en: "#antes-despues", obj: "telefono", x: [0.9, 1], y: [120, 900], lado: [210, 150], giro: [0.1, -0.5, 0.25], prof: 0.7, alfa: 0.75 },
  { en: "#servicios", obj: "casco", x: [0.77, 0.78], y: [190, 80], lado: [330, 170], giro: [0.3, -0.65, 0.08], prof: 0.92 },
  { en: "#servicios", obj: "llave", x: [0.53, 0.02], y: [130, 700], lado: [210, 160], giro: [0.2, 0.6, 0.7], prof: 0.72, alfa: 0.7 },
  { en: "#servicios", obj: "perno", x: [0.13, 0.95], y: [-150, -40], lado: [170, 90], giro: [0.5, 0.3, -0.5], prof: 0.8, alfa: 0.8 },
  { en: "#casos", obj: "bolsa", x: [0.79, 0.82], y: [130, 80], lado: [280, 150], giro: [0.22, -0.55, 0.1], prof: 0.92 },
  { en: "#casos", obj: "caja", x: [0.16, 0.88], y: [-95, -40], lado: [230, 130], giro: [0.45, 0.6, 0], prof: 0.92 },
  { en: "#calculadora", obj: "reloj", x: [0.435, 0.8], y: [160, 80], lado: [200, 150], giro: [0.1, 0.5, -0.1], prof: 0.94 },
  { en: "#calculadora", obj: "caja", x: [0.9, 0.95], y: [-70, -20], lado: [210, 110], giro: [0.45, -0.6, 0], prof: 0.85 },
  { en: "#demo", obj: "taladro", x: [0.76, 0.76], y: [180, 80], lado: [370, 200], giro: [0.15, -0.45, 0.2], prof: 0.92 },
  { en: "#demo", obj: "codigo", x: [0.95, 0.04], y: [110, 620], lado: [190, 130], giro: [0.2, -0.6, 0.15], prof: 0.72, alfa: 0.7 },
  { en: "#calidad", obj: "notebook", x: [0.78, 0.78], y: [180, 80], lado: [370, 165], giro: [0.32, -0.5, 0], prof: 0.92 },
  { en: "#como", obj: "engranaje", x: [0.79, 0.76], y: [150, 80], lado: [270, 150], giro: [0.2, -0.5, 0], prof: 0.92, vuelta: 0.3 },
  { en: "#como", obj: "engranaje", x: [0.925, 0.96], y: [265, 138], lado: [190, 105], giro: [0.2, -0.5, 0.2], prof: 0.92, vuelta: -0.43 },
  { en: "#tesis", obj: "birrete", pega: "#tesis .dos-fijo", x: [0.24, 0.8], y: [185, 80], lado: [330, 145], giro: [0.42, 0.55, 0], prof: 0.92 },
  { en: "#equipo", obj: "llave", x: [0.8, 0.88], y: [140, 80], lado: [320, 150], giro: [0.15, -0.5, -0.65], prof: 0.92 },
  { en: "#equipo", obj: "casco", x: [0.93, 1.04], y: [210, 640], lado: [190, 130], giro: [0.25, -0.7, 0], prof: 0.75, alfa: 0.85 },
  { en: "#cotizar", obj: "chat", x: [0.74, 0.8], y: [-150, 80], lado: [250, 140], giro: [0.1, -0.5, 0.06], prof: 0.92 },
  { en: "#preguntas", obj: "pregunta", pega: "#preguntas .dos-fijo", x: [0.2, 0.8], y: [190, 80], lado: [280, 135], giro: [0.1, 0.5, -0.06], prof: 0.92 },
  { en: "#preguntas", obj: "telefono", pega: "#preguntas .dos-fijo", x: [0.385, 1], y: [260, -40], lado: [160, 110], giro: [0.1, 0.4, 0.3], prof: 1, alfa: 0.9 },
];

/** El fondo cambia de tono según la sección. */
const TONOS: Record<string, string> = { "antes-despues": "#0d0a24", servicios: "#05070f", calculadora: "#130b2b", demo: "#061522", calidad: "#0d0a24", como: "#05070f", tesis: "#130b2b", equipo: "#061522", preguntas: "#0d0a24" };

/** Alto del menú: el lienzo parte justo debajo, así no se dibuja lo que queda tapado. */
const BARRA = 64;

const lim = (n: number) => Math.min(1, Math.max(0, n));

export default function Fondo() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fino = matchMedia("(hover: hover) and (pointer: fine)").matches;
    let vivo = true, raf = 0, limpiar = () => {};

    const partir = async () => {
      let motor;
      try {
        const { crearFondo } = await import("./pixeles/fondo");
        if (!vivo) return;
        motor = crearFondo(cv);
      } catch { /* sin WebGL2 queda el fondo de color */ }
      if (!motor || !vivo) return;
      const m = motor;

      let dpr = Math.min(devicePixelRatio, 1.5), ancho = 0, alto = 0, movil = false;
      let cajas = new Map<string, [number, number]>();
      const mouse: [number, number] = [-999, -999];
      let foco = 0, metaFoco = 0;
      const medir = () => {
        ancho = cv.clientWidth; alto = cv.clientHeight; movil = ancho <= 1024;
        const w = Math.round(ancho * dpr), h = Math.round(alto * dpr);
        if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
        cajas = new Map([...new Set([...ESCENA.map((e) => e.en), ".campo.lavanda", ".campo.cian"])].flatMap((s) => {
          const r = document.querySelector(s)?.getBoundingClientRect();
          return r ? [[s, [r.top + scrollY, r.height]] as [string, [number, number]]] : [];
        }));
      };

      const cuadro = (ms: number) => {
        const t = quieto ? 0 : ms / 1000;
        const y = scrollY + BARRA, i = movil ? 1 : 0;
        foco += (metaFoco - foco) * 0.08;
        // Entre computador grande y mediano los objetos crecen o se achican con la pantalla.
        const esc = movil ? Math.min(1.5, Math.max(0.9, ancho / 390)) : Math.min(1.2, Math.max(0.72, ancho / 1440));
        const piezas: Pieza[] = [];
        ESCENA.forEach((e, n) => {
          const c = cajas.get(e.en);
          if (!c) return;
          const fijo = !movil && e.pega ? document.querySelector(e.pega)?.getBoundingClientRect() : undefined;
          const doc = c[0] + (e.y[i] < 0 ? c[1] : 0) + e.y[i] * (movil ? 1 : Math.min(1, esc));
          const prof = quieto ? 1 : e.prof, medio = alto * 0.42;
          const py = (fijo ? (e.en === "#inicio" ? fijo.top : fijo.bottom) - BARRA + e.y[0] * esc : (doc - y - medio) * prof + medio) + (quieto ? 0 : Math.sin(t * 0.7 + n * 1.7) * 9);
          const lado = e.lado[i] * esc;
          if (py < -lado || py > alto + lado) return;
          // Se arma al subir por la pantalla y se suelta al irse por arriba.
          const entra = quieto || e.en === "#inicio" ? 0 : fijo ? lim((c[0] - y - alto * 0.4) / (alto * 0.45)) : lim((py - alto * 0.82) / (alto * 0.3));
          const sale = quieto ? 0 : Math.max(lim((alto * 0.1 - py) / (alto * 0.26)), fijo ? lim((py + lado * 0.4 - (c[0] + c[1] - y)) / (alto * 0.14)) : 0);
          if (Math.max(entra, sale) >= 1) return;
          const mx = foco * (mouse[0] / ancho - 0.5), my = foco * (mouse[1] / alto - 0.5);
          const avance = quieto ? 0 : (py / alto - 0.42) * 0.7;
          piezas.push({
            obj: e.obj, x: e.x[i] * ancho, y: py, lado, suelto: Math.max(entra, sale), alto: sale > entra ? -1 : 1, alfa: (e.alfa ?? 1) * (movil && e.prof < 0.9 ? 0.45 : 1),
            giro: [e.giro[0] + my * 0.35 + avance * 0.4, e.giro[1] + mx * 0.5 + avance + Math.sin(t * 0.4 + n) * 0.12, e.giro[2] + (e.vuelta ? t * e.vuelta + y * 0.0016 * Math.sign(e.vuelta) : Math.sin(t * 0.5 + n * 2) * 0.05)],
          });
        });
        const bandas = [[".campo.lavanda", 1], [".campo.cian", 2]].flatMap(([s, tono]) => {
          const c = cajas.get(s as string);
          return c && c[0] - y < alto && c[0] + c[1] > y ? [[c[0] - y, c[0] + c[1] - y, tono] as Banda] : [];
        });
        m.dibujar(piezas, { ancho, alto, t, sube: quieto ? 0 : y, mouse, foco, bandas });
      };

      let previo = 0, lentos = 0;
      const bucle = (ms: number) => {
        raf = 0;
        // Si el equipo no da abasto, baja la resolución antes que la fluidez.
        if (previo && ms - previo < 200) lentos = Math.max(0, lentos + (ms - previo > 26 ? 1 : -1));
        if (lentos > 40 && dpr > 0.75) { dpr = Math.max(0.75, dpr * 0.75); lentos = 0; medir(); }
        previo = ms;
        cuadro(ms);
        if (!quieto) raf = requestAnimationFrame(bucle);
      };
      const pedir = () => { if (!raf) raf = requestAnimationFrame(bucle); };
      const mover = (e: PointerEvent) => { mouse[0] = e.clientX; mouse[1] = e.clientY - BARRA; metaFoco = 1; };
      const salir = () => { metaFoco = 0; };

      medir();
      pedir();
      const ro = new ResizeObserver(() => { medir(); pedir(); });
      ro.observe(cv);
      ro.observe(document.body);
      if (quieto) addEventListener("scroll", pedir, { passive: true });
      if (fino && !quieto) {
        addEventListener("pointermove", mover, { passive: true });
        document.documentElement.addEventListener("pointerleave", salir);
      }
      limpiar = () => {
        ro.disconnect();
        removeEventListener("scroll", pedir);
        removeEventListener("pointermove", mover);
        document.documentElement.removeEventListener("pointerleave", salir);
      };
    };

    // Parte cuando la portada ya cargó, para no competir con ella.
    const espera = setTimeout(partir, 900);

    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) document.documentElement.style.backgroundColor = TONOS[e.target.id] ?? "";
    }, { rootMargin: "-50% 0px -50% 0px" });
    document.querySelectorAll("main > section[id], #inicio").forEach((s) => io.observe(s));

    return () => { vivo = false; clearTimeout(espera); cancelAnimationFrame(raf); io.disconnect(); limpiar(); document.documentElement.style.backgroundColor = ""; };
  }, []);

  return <canvas ref={ref} className="fondo" aria-hidden="true" />;
}
