"use client";

import { useEffect, useRef, useState } from "react";

/* Plano técnico de una planta que se dibuja solo detrás del título.
   En computador, el mouse es una linterna de inspección: ilumina el plano y muestra
   la lectura del sensor más cercano. Lecturas de ejemplo, no son datos reales. */

const SENSORES = [
  { id: "CH-01", x: 250, y: 360, nombre: "Chancador", lectura: "Vibración 4,2 mm/s", estado: "ok" },
  { id: "CV-03", x: 520, y: 300, nombre: "Correa", lectura: "Velocidad 2,1 m/s", estado: "ok" },
  { id: "ML-02", x: 830, y: 395, nombre: "Molino", lectura: "Temp. descanso 71 °C", estado: "alerta" },
  { id: "BC-04", x: 1040, y: 470, nombre: "Bomba", lectura: "Presión 3,8 bar", estado: "ok" },
] as const;

function Plano() {
  return (
    <>
      {/* Suelo y cotas */}
      <path pathLength={1} className="pv-l" d="M40 560 H1160" />
      <path pathLength={1} className="pv-l pv-d" d="M140 600 H360 M140 592 V608 M360 592 V608 M640 600 H1000 M640 592 V608 M1000 592 V608" />
      {/* Tolva y chancador */}
      <path pathLength={1} className="pv-l" d="M160 240 H340 L300 320 H200 Z M200 320 V420 H300 V320 M215 420 V560 M285 420 V560" />
      <path pathLength={1} className="pv-l pv-d" d="M200 360 L300 400 M300 360 L200 400" />
      {/* Correa transportadora inclinada */}
      <path pathLength={1} className="pv-l" d="M300 420 L700 250 M310 440 L710 270" />
      <g className="pv-l">
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const x = 340 + i * 66;
          const y = 425 - i * 28;
          return <circle pathLength={1} key={i} cx={x} cy={y + 8} r="7" />;
        })}
      </g>
      <path pathLength={1} className="pv-l" d="M420 380 V560 M560 320 V560 M690 270 V560" />
      {/* Molino */}
      <circle pathLength={1} className="pv-l" cx="830" cy="380" r="95" />
      <circle pathLength={1} className="pv-l pv-d" cx="830" cy="380" r="70" />
      <circle pathLength={1} className="pv-l" cx="830" cy="380" r="14" />
      <path pathLength={1} className="pv-l pv-d" d="M830 285 V475 M735 380 H925" />
      <path pathLength={1} className="pv-l" d="M770 470 L750 560 M890 470 L910 560 M700 270 Q760 270 770 310" />
      {/* Ciclón y bomba */}
      <path pathLength={1} className="pv-l" d="M1000 180 H1080 V230 L1052 330 H1028 L1000 230 Z M1040 330 V420" />
      <circle pathLength={1} className="pv-l" cx="1040" cy="470" r="34" />
      <path pathLength={1} className="pv-l" d="M925 400 H980 Q1000 400 1006 440 M1074 470 H1140 V180 H1080" />
      <path pathLength={1} className="pv-l" d="M1010 504 L1000 560 M1070 504 L1080 560" />
      {/* Etiquetas técnicas */}
      <g className="pv-t">
        <text x="160" y="228">CH-01 · CHANCADOR</text>
        <text x="470" y="245">CV-03 · CORREA</text>
        <text x="760" y="268">ML-02 · MOLINO SAG</text>
        <text x="990" y="168">HC-05 · CICLÓN</text>
        <text x="150" y="590">12,4 m</text>
        <text x="650" y="590">18,0 m</text>
      </g>
    </>
  );
}

export default function PlantaViva() {
  const ref = useRef<HTMLDivElement>(null);
  const [cerca, setCerca] = useState<string | null>(null);
  const [mov, setMov] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMov(!reduce);
    const el = ref.current;
    const hero = el?.closest<HTMLElement>(".hero");
    if (!el || !hero || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let raf = 0;
    let ultimo: string | null = null;
    const mover = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        el.style.setProperty("--lx", `${x}px`);
        el.style.setProperty("--ly", `${y}px`);
        el.classList.add("on");
        // El SVG usa preserveAspectRatio "xMidYMid slice": se pasa el mouse a coordenadas del plano.
        const s = Math.max(r.width / 1200, r.height / 700);
        const px = (x - (r.width - 1200 * s) / 2) / s;
        const py = (y - (r.height - 700 * s) / 2) / s;
        let id: string | null = null;
        let mejor = 110;
        for (const sn of SENSORES) {
          const d = Math.hypot(sn.x - px, sn.y - py);
          if (d < mejor) { mejor = d; id = sn.id; }
        }
        if (id !== ultimo) { ultimo = id; setCerca(id); }
      });
    };
    const salir = () => { el.classList.remove("on"); ultimo = null; setCerca(null); };
    hero.addEventListener("pointermove", mover, { passive: true });
    hero.addEventListener("pointerleave", salir);
    return () => {
      cancelAnimationFrame(raf);
      hero.removeEventListener("pointermove", mover);
      hero.removeEventListener("pointerleave", salir);
    };
  }, []);

  return (
    <div className="pv" ref={ref} aria-hidden="true">
      {/* Capa iluminada: solo se ve dentro de la linterna */}
      <svg className="pv-luz" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
        <Plano />
      </svg>
      <svg className="pv-base" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="pvGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0 H0 V40" fill="none" stroke="rgba(185,167,255,.07)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="1200" height="700" fill="url(#pvGrid)" />
        <Plano />
        {mov && (
          <g className="pv-mat">
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} width="10" height="6" rx="1.5" x="-5" y="-11">
                <animateMotion dur="5s" begin={`${i * 1.25}s`} repeatCount="indefinite" path="M310 420 L700 254" rotate="auto" />
              </rect>
            ))}
          </g>
        )}
      </svg>
      <svg className="pv-top" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
        {SENSORES.map((s) => (
          <g key={s.id} className={`pv-s ${s.estado}${cerca === s.id ? " act" : ""}`} transform={`translate(${s.x} ${s.y})`}>
            <circle className="pv-ring" r="14" />
            <rect x="-4" y="-4" width="8" height="8" />
          </g>
        ))}
        {SENSORES.map((s) => (
          <g key={`t${s.id}`} className={`pv-tip ${s.estado}${cerca === s.id ? " show" : ""}`} transform={`translate(${s.x > 900 ? s.x - 236 : s.x + 22} ${s.y - 74})`}>
            <rect width="214" height="64" rx="10" />
            <text x="14" y="21" className="a">{s.id} · {s.nombre.toUpperCase()}</text>
            <text x="14" y="41" className="b">{s.lectura}</text>
            <text x="14" y="56" className="c">Lectura de ejemplo</text>
          </g>
        ))}
      </svg>
    </div>
  );
}
