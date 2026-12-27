"use client";

import { useState } from "react";
import Icon from "./Icon";
import Pieza from "./Pieza";

const clp = (n: number) => "$" + Math.round(n).toLocaleString("es-CL");

type SliderProps = { label: string; value: number; min: number; max: number; step: number; set: (n: number) => void; fmt?: (n: number) => string };

function Slider({ label, value, min, max, step, set, fmt = String }: SliderProps) {
  return (
    <label className="slider">
      <span className="slider-top">{label}<output>{fmt(value)}</output></span>
      <input type="range" min={min} max={max} step={step} value={value} aria-valuetext={fmt(value)} style={{ "--v": `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties} onChange={(e) => set(Number(e.target.value))} />
    </label>
  );
}

export default function Calculadora() {
  const [perdidas, setPerdidas] = useState(2);
  const [valor, setValor] = useState(40000);
  const [horas, setHoras] = useState(6);
  const [costoHora, setCostoHora] = useState(8000);

  const mensual = perdidas * valor + horas * 4.3 * costoHora;

  return (
    <section className="section" id="calculadora">
      <div className="wrap calc">
        <div>
          <h2 className="h2">¿Cuánto te cuesta el desorden?</h2>
          <p className="lead">Mueve las barras con los números de tu empresa.</p>
          <div className="calc-barras">
            <Slider label="Herramientas o EPP que se pierden al mes" value={perdidas} min={0} max={30} step={1} set={setPerdidas} />
            <Slider label="Valor promedio de cada una" value={valor} min={5000} max={300000} step={5000} set={setValor} fmt={clp} />
            <Slider label="Horas a la semana en planillas y papeles" value={horas} min={0} max={60} step={1} set={setHoras} fmt={(n) => `${n} h`} />
            <Slider label="Costo de una hora de trabajo" value={costoHora} min={4000} max={30000} step={500} set={setCostoHora} fmt={clp} />
          </div>
        </div>
        <div className="calc-res">
          <Pieza n="cronometro" />
          <p>Pierdes cerca de</p>
          <p className="big" aria-live="polite">{clp(mensual)}</p>
          <p>al mes, <strong>{clp(mensual * 12)}</strong> al año.</p>
          <div className="calc-barra" aria-hidden="true"><i /></div>
          <p className="leyenda"><i /> Lo que recuperas si una app te ayuda con solo la mitad: <strong>{clp(mensual / 2)} al mes</strong></p>
          <a href="#cotizar" className="btn btn-primary">Quiero dejar de perder <Icon name="arrow" size={18} /></a>
          <p className="small">Estimación simple con tus números; no incluye multas, atrasos ni horas extra.</p>
        </div>
      </div>
    </section>
  );
}
