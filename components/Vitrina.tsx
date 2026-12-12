"use client";

import { useEffect, useRef, useState } from "react";

/* Vitrina de calidad: piezas interactivas con los patrones que usamos en las apps
   (vidrio sobre fondo de luz, KPI con conteo, gráfico que se dibuja, OTP, switch y login con lámpara). */

const TABS = {
  finanzas: {
    label: "Finanzas",
    kpis: [
      { t: "Ingresos del mes", v: 8420000, pre: "$", d: "+12%" },
      { t: "Egresos", v: 3150000, pre: "$", d: "−4%" },
      { t: "Utilidad", v: 5270000, pre: "$", d: "+18%" },
    ],
    ring: { t: "Meta del mes", v: 76 },
    serie: [32, 38, 35, 46, 44, 52, 50, 61, 58, 66, 72, 78],
  },
  ventas: {
    label: "Ventas",
    kpis: [
      { t: "Pedidos", v: 1284, pre: "", d: "+9%" },
      { t: "Ticket promedio", v: 18900, pre: "$", d: "+3%" },
      { t: "Clientes nuevos", v: 214, pre: "", d: "+21%" },
    ],
    ring: { t: "Conversión", v: 64 },
    serie: [20, 28, 26, 34, 40, 37, 45, 52, 49, 58, 63, 70],
  },
  operacion: {
    label: "Operación",
    kpis: [
      { t: "OT cerradas", v: 342, pre: "", d: "+14%" },
      { t: "Equipos operativos", v: 96, pre: "", suf: "%", d: "+2%" },
      { t: "Alertas abiertas", v: 3, pre: "", d: "−5" },
    ],
    ring: { t: "Disponibilidad", v: 96 },
    serie: [70, 74, 72, 78, 80, 77, 84, 86, 85, 90, 92, 96],
  },
} as const;
type Tab = keyof typeof TABS;

const fmt = (n: number) => Math.round(n).toLocaleString("es-CL");

function useVisible<T extends Element>() {
  const ref = useRef<T>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setVis(true), io.disconnect()), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, vis] as const;
}

function CountUp({ to, run, pre = "", suf = "" }: { to: number; run: boolean; pre?: string; suf?: string }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setV(to);
    let raf = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min((t - t0) / 1100, 1);
      setV(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, run]);
  return <>{pre}{fmt(v)}{suf}</>;
}

function Dashboard() {
  const [tab, setTab] = useState<Tab>("finanzas");
  const [ref, vis] = useVisible<HTMLDivElement>();
  const d = TABS[tab];
  const W = 320, H = 120, max = 100;
  const pts = d.serie.map((v, i) => [(i / (d.serie.length - 1)) * W, H - (v / max) * (H - 10) - 4]);
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  const area = `${line} L${W} ${H} L0 ${H} Z`;
  const C = 2 * Math.PI * 34;
  return (
    <div className="vt-card vt-dash" ref={ref}>
      <div className="vt-room" aria-hidden="true"><i /><i /><i /></div>
      <div className="vt-win">
        <aside className="vt-side" aria-hidden="true">
          <span className="vt-logo">M</span>
          {[0, 1, 2, 3].map((i) => <span key={i} className={i === 0 ? "on" : ""} />)}
        </aside>
        <div className="vt-main">
          <div className="vt-top">
            <div><p className="vt-hi">Buenas tardes, equipo</p><p className="vt-sub">Datos de ejemplo · se actualizan en vivo</p></div>
            <div className="vt-tabs" role="tablist">
              {(Object.keys(TABS) as Tab[]).map((k) => (
                <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{TABS[k].label}</button>
              ))}
            </div>
          </div>
          <div className="vt-kpis" key={tab}>
            {d.kpis.map((k, i) => (
              <div className="vt-kpi" key={k.t} style={{ animationDelay: `${i * 80}ms` }}>
                <span>{k.t}</span>
                <strong><CountUp to={k.v} run={vis} pre={k.pre} suf={"suf" in k ? k.suf : ""} /></strong>
                <em className={k.d.startsWith("−") && tab !== "operacion" ? "down" : ""}>{k.d}</em>
              </div>
            ))}
          </div>
          <div className="vt-row" key={tab + "r"}>
            <div className="vt-chart">
              <span className="vt-lbl">Últimos 12 meses</span>
              <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
                <defs><linearGradient id="vtA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3ee6f5" stopOpacity=".35" /><stop offset="1" stopColor="#3ee6f5" stopOpacity="0" /></linearGradient></defs>
                <path d={area} fill="url(#vtA)" className="vt-area" />
                <path d={line} fill="none" stroke="#3ee6f5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className={vis ? "vt-line run" : "vt-line"} />
              </svg>
            </div>
            <div className="vt-ring">
              <svg viewBox="0 0 84 84" aria-hidden="true">
                <circle cx="42" cy="42" r="34" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="8" />
                <circle cx="42" cy="42" r="34" fill="none" stroke="url(#vtR)" strokeWidth="8" strokeLinecap="round" transform="rotate(-90 42 42)"
                  strokeDasharray={C} strokeDashoffset={vis ? C * (1 - d.ring.v / 100) : C} style={{ transition: "stroke-dashoffset 1.1s cubic-bezier(.23,1,.32,1)" }} />
                <defs><linearGradient id="vtR"><stop offset="0" stopColor="#3ee6f5" /><stop offset="1" stopColor="#a78bfa" /></linearGradient></defs>
              </svg>
              <strong><CountUp to={d.ring.v} run={vis} suf="%" /></strong>
              <span>{d.ring.t}</span>
            </div>
          </div>
        </div>
      </div>
      <p className="vt-cap"><b>Dashboard con vidrio</b> · cambia de pestaña: las tarjetas entran en cascada y los números cuentan solos.</p>
    </div>
  );
}

function Otp() {
  const [vals, setVals] = useState(["", "", "", ""]);
  const [ok, setOk] = useState(false);
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const [ref, vis] = useVisible<HTMLDivElement>();
  const played = useRef(false);
  const play = () => {
    setOk(false);
    setVals(["", "", "", ""]);
    "2648".split("").forEach((c, i) => setTimeout(() => setVals((v) => { const n = [...v]; n[i] = c; return n; }), 350 + i * 320));
    setTimeout(() => setOk(true), 350 + 4 * 320 + 200);
  };
  useEffect(() => { if (vis && !played.current) { played.current = true; play(); } }, [vis]);
  const set = (i: number, c: string) => {
    const d = c.replace(/\D/g, "").slice(-1);
    const n = [...vals]; n[i] = d; setVals(n); setOk(false);
    if (d && i < 3) refs.current[i + 1]?.focus();
    if (n.every(Boolean)) setTimeout(() => setOk(true), 250);
  };
  return (
    <div className="vt-card vt-otp" ref={ref}>
      <div className="vt-room warm" aria-hidden="true"><i /><i /><i /></div>
      <div className={`vt-glass ${ok ? "ok" : ""}`}>
        <span className="vt-mail" aria-hidden="true">✉</span>
        <p className="vt-otp-t">Revisa tu correo</p>
        <p className="vt-otp-s">Ingresa el código de 4 dígitos</p>
        <div className="vt-codes">
          {vals.map((v, i) => (
            <input key={i} ref={(el) => { refs.current[i] = el; }} inputMode="numeric" maxLength={1} aria-label={`Dígito ${i + 1}`} value={v}
              onChange={(e) => set(i, e.target.value)} onKeyDown={(e) => e.key === "Backspace" && !v && i > 0 && refs.current[i - 1]?.focus()} className={v ? "fill" : ""} />
          ))}
        </div>
        <div className="vt-check" aria-live="polite">{ok ? "✓ Verificado" : ""}</div>
        <button className="vt-mini" onClick={play}>Ver de nuevo</button>
      </div>
      <p className="vt-cap"><b>Verificación OTP</b> · escribe cualquier código.</p>
    </div>
  );
}

function Switch() {
  const [on, setOn] = useState(true);
  return (
    <div className={`vt-card vt-sw ${on ? "on" : ""}`}>
      <div className="vt-sw-stage">
        <button role="switch" aria-checked={on} aria-label="Alertas de mantención" className="vt-switch" onClick={() => setOn(!on)}>
          <span className="vt-knob"><i /></span>
        </button>
        <p>{on ? "Alertas de mantención activadas" : "Alertas en pausa"}</p>
      </div>
      <p className="vt-cap"><b>Switch con luz</b> · tócalo.</p>
    </div>
  );
}

function Lampara() {
  const [luz, setLuz] = useState(false);
  const [msg, setMsg] = useState("");
  return (
    <div className={`vt-card vt-lamp ${luz ? "lit" : ""}`}>
      <div className="vt-lamp-in">
        <button className="vt-lampbtn" onClick={() => setLuz(!luz)} aria-pressed={luz} aria-label={luz ? "Apagar la lámpara" : "Encender la lámpara"}>
          <svg viewBox="0 0 160 220" aria-hidden="true">
            <path className="vt-cone" d="M58 78 L-40 220 L200 220 L102 78 Z" />
            <path d="M42 70 Q80 18 118 70 Z" fill="#2a3346" stroke="#55627d" strokeWidth="2" />
            <ellipse cx="80" cy="72" rx="38" ry="7" fill="#1a2132" />
            <circle className="vt-bulb" cx="80" cy="76" r="9" />
            <rect x="77" y="80" width="6" height="110" rx="3" fill="#3a4560" />
            <ellipse cx="80" cy="196" rx="34" ry="9" fill="#2a3346" />
            <line x1="104" y1="74" x2="104" y2="118" stroke="#7f8da6" strokeWidth="1.5" />
            <circle cx="104" cy="122" r="4" fill="#a9b6cb" />
          </svg>
          <span>{luz ? "Toca para apagar" : "Toca la lámpara"}</span>
        </button>
        <form className="vt-form" onSubmit={(e) => { e.preventDefault(); setMsg("Demo: no se envía nada 🙂"); }}>
          <p className="vt-otp-t">Bienvenido</p>
          <p className="vt-otp-s">Ingresa a tu panel</p>
          <input placeholder="Correo" type="email" disabled={!luz} aria-label="Correo" />
          <input placeholder="Contraseña" type="password" disabled={!luz} aria-label="Contraseña" />
          <button className="vt-enter" disabled={!luz}>Entrar →</button>
          <p className="vt-otp-s" aria-live="polite">{msg || (luz ? "" : "Enciende la luz para entrar")}</p>
        </form>
      </div>
      <p className="vt-cap"><b>Login con lámpara</b> · un detalle que hace que tu marca se recuerde.</p>
    </div>
  );
}

export default function Vitrina() {
  return (
    <section className="section" id="calidad" data-reveal="">
      <div className="wrap">
        <p className="eyebrow">Calidad MAJA</p>
        <h2 className="h2">Así se ven las apps que construimos</h2>
        <p className="lead">Interfaces con vidrio, animaciones y datos en vivo, hechas a la medida. Todo lo de abajo funciona: tócalo y pruébalo.</p>
        <div className="vt-grid">
          <Dashboard />
          <Otp />
          <Lampara />
          <Switch />
        </div>
      </div>
    </section>
  );
}
