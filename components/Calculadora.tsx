"use client";

import { useState } from "react";
import Icon from "./Icon";

const clp = (n: number) => "$" + Math.round(n).toLocaleString("es-CL");

type SliderProps = { label: string; value: number; min: number; max: number; step: number; set: (n: number) => void; fmt?: (n: number) => string };

function Slider({ label, value, min, max, step, set, fmt = String }: SliderProps) {
  return (
    <label className="slider">
      <span className="slider-top">{label}<output>{fmt(value)}</output></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} />
    </label>
  );
}

export default function Calculadora() {
  const [perdidas, setPerdidas] = useState(2);
  const [valor, setValor] = useState(40000);
  const [horas, setHoras] = useState(6);
  const [costoHora, setCostoHora] = useState(8000);

  const mensual = perdidas * valor + horas * 4.3 * costoHora;
  const anual = mensual * 12;
  const inversion = 600000;
  const meses = mensual > 0 ? Math.max(1, Math.ceil(inversion / mensual)) : null;

  return (
    <section className="section" id="calculadora" data-reveal="">
      <div className="wrap">
        <p className="eyebrow">Calculadora</p>
        <h2 className="h2">¿Cuánto te cuesta el desorden?</h2>
        <p className="lead">Mueve las barras con los números de tu empresa.</p>
        <div className="calc">
          <div className="panel glass">
            <Slider label="Herramientas o EPP que se pierden al mes" value={perdidas} min={0} max={30} step={1} set={setPerdidas} />
            <Slider label="Valor promedio de cada una" value={valor} min={5000} max={300000} step={5000} set={setValor} fmt={clp} />
            <Slider label="Horas a la semana en planillas y papeles" value={horas} min={0} max={60} step={1} set={setHoras} fmt={(n) => `${n} h`} />
            <Slider label="Costo de una hora de trabajo" value={costoHora} min={4000} max={30000} step={500} set={setCostoHora} fmt={clp} />
          </div>
          <div className="panel glass result">
            <p className="small">Pierdes aproximadamente</p>
            <p className="big grad-text" aria-live="polite">{clp(mensual)}<span style={{ fontSize: 18, color: "var(--muted)", WebkitTextFillColor: "var(--muted)" }}> /mes</span></p>
            <p style={{ color: "var(--muted)" }}>Son <strong style={{ color: "var(--text)" }}>{clp(anual)}</strong> al año.</p>
            {meses && (
              <p style={{ marginTop: 14, display: "flex", gap: 10, alignItems: "flex-start" }}>
                <span className="ico" style={{ width: 36, height: 36 }}><Icon name="chart" size={18} /></span>
                <span>Una app de control de pañol (desde {clp(inversion)}) se pagaría en <strong style={{ color: "var(--cyan)" }}>{meses} {meses === 1 ? "mes" : "meses"}</strong>.</span>
              </p>
            )}
            <a href="#cotizar" className="btn btn-primary" style={{ marginTop: 18 }}>Quiero dejar de perder <Icon name="arrow" size={18} /></a>
            <p className="small" style={{ marginTop: 10 }}>Estimación simple con tus números; no incluye multas, atrasos ni horas extra.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
