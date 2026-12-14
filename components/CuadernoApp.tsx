"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BotonConsola } from "./Consola";
import Icon from "./Icon";

gsap.registerPlugin(ScrollTrigger);

/* "Del cuaderno a la app": al bajar, cada anotación del cuaderno y cada celda de la
   planilla vuela a su fila ordenada dentro del celular. Todo es de ejemplo. */

const ITEMS = [
  { id: "a", nota: "Taladro → ¿Pedro? no lo devolvió", fila: ["Taladro #0311", "Prestado · P. Rojas"], col: "var(--cyan)" },
  { id: "b", nota: "Overoles L quedan 3 (¿o 2?)", fila: ["Overol talla L", "3 un. · Reponer"], col: "var(--amber)" },
  { id: "c", nota: "Curso altura Díaz vence… ver", fila: ["C. Díaz · Altura física", "Vence 12/01"], col: "var(--amber)" },
  { id: "d", nota: "Abono Sra. Carla 10 lucas", fila: ["Abono · Carla M.", "$10.000"], col: "var(--green)" },
] as const;

const CELDAS = [
  { id: "e", txt: "#¡REF!", fila: ["Pedidos del día", "12"], col: "var(--cyan)" },
  { id: "f", txt: "=SUMA(??)", fila: ["Caja de hoy", "$184.500"], col: "var(--green)" },
] as const;

export default function CuadernoApp() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mm = gsap.matchMedia();

    mm.add(
      { grande: "(min-width: 960px) and (prefers-reduced-motion: no-preference)", chico: "(max-width: 959px) and (prefers-reduced-motion: no-preference)" },
      (ctx) => {
        const grande = ctx.conditions?.grande;
        const pares = [...ITEMS, ...CELDAS].map(({ id }) => ({
          src: root.querySelector<HTMLElement>(`[data-src="${id}"]`)!,
          dst: root.querySelector<HTMLElement>(`[data-dst="${id}"]`)!,
        }));
        // Distancia desde la anotación hasta su fila en la app (se recalcula al cambiar el tamaño).
        const dx = (p: (typeof pares)[number]) => () => {
          const a = p.src.getBoundingClientRect();
          const b = p.dst.getBoundingClientRect();
          return b.left + b.width / 2 - (a.left + a.width / 2) + (Number(gsap.getProperty(p.src, "x")) || 0);
        };
        const dy = (p: (typeof pares)[number]) => () => {
          const a = p.src.getBoundingClientRect();
          const b = p.dst.getBoundingClientRect();
          return b.top + b.height / 2 - (a.top + a.height / 2) + (Number(gsap.getProperty(p.src, "y")) || 0);
        };

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: root.querySelector(".ca-stage"),
            start: grande ? "center center" : "top 55%",
            end: grande ? "+=1100" : "bottom 85%",
            scrub: 0.6,
            pin: grande ? root.querySelector(".ca-stage") : false,
            invalidateOnRefresh: true,
          },
        });

        tl.to(root.querySelector(".ca-papel"), { rotate: -1, duration: 0.4 }, 0);
        pares.forEach((p, i) => {
          const t = 0.2 + i * 0.32;
          tl.to(p.src, { x: dx(p), y: dy(p), scale: 0.9, duration: 0.7 }, t)
            .to(p.src, { opacity: 0, duration: 0.18 }, t + 0.58)
            .fromTo(p.dst, { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.22, ease: "power3.out" }, t + 0.6);
        });
        tl.to(root.querySelectorAll(".ca-papel, .ca-hoja"), { opacity: 0.25, filter: "grayscale(1)", duration: 0.5 }, ">-0.2")
          .fromTo(root.querySelector(".ca-ok"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3 }, "<");
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section className="section ca" id="antes-despues" ref={ref}>
      <div className="wrap">
        <p className="eyebrow">Antes y después</p>
        <h2 className="h2">Del cuaderno a tu app</h2>
        <p className="lead">Lo que hoy anotas en un cuaderno, en una planilla o en el WhatsApp, ordenado en un solo lugar y en tu celular. Baja y míralo.</p>

        <div className="ca-stage">
          <div className="ca-antes">
            <div className="ca-papel">
              <span className="ca-fecha">Lunes · bodega</span>
              {ITEMS.map((it, i) => (
                <p key={it.id} className="ca-nota" data-src={it.id} style={{ rotate: `${[-1.5, 1, -0.5, 1.8][i]}deg` }}>{it.nota}</p>
              ))}
              <span className="ca-mancha" />
            </div>
            <div className="ca-hoja" role="presentation">
              <div className="ca-cols"><span>A</span><span>B</span><span>C</span></div>
              <div className="ca-row"><span>pedido</span><span>???</span><span data-src="e" className="ca-err">#¡REF!</span></div>
              <div className="ca-row"><span>caja</span><span>184500?</span><span data-src="f" className="ca-err">=SUMA(??)</span></div>
              <div className="ca-row"><span /><span /><span /></div>
            </div>
          </div>

          <div className="ca-flecha" aria-hidden="true"><Icon name="arrow" size={22} /></div>

          <div className="ca-despues">
            <div className="phone ca-phone">
              <div className="screen" style={{ animation: "none" }}>
                <div className="scr-top"><span className="scr-title">Hoy</span><span className="pill pill-cyan">Al día</span></div>
                {[...ITEMS, ...CELDAS].map((it) => (
                  <div key={it.id} className="row ca-dst" data-dst={it.id}>
                    <span>{it.fila[0]}</span>
                    <strong style={{ color: it.col }}>{it.fila[1]}</strong>
                  </div>
                ))}
                <p className="scr-foot ca-ok"><Icon name="check" size={14} /> Todo respaldado y con aviso automático</p>
              </div>
            </div>
            <p className="small">Ejemplo · nombres y cifras ficticios</p>
          </div>
        </div>
        <div className="ca-cta">
          <p>¿Tu caso es otro? Escríbelo con tus palabras y te decimos qué solución calza.</p>
          <BotonConsola texto="Abrir la consola de diagnóstico" />
        </div>
      </div>
    </section>
  );
}
