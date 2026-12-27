import Icon from "./Icon";

/** Pantallas de ejemplo que se muestran dentro de los celulares de la web. Nombres y cifras ficticios. */
export type IdPantalla = "panol" | "parada" | "tienda" | "agenda" | "hoy";

/** Productos de la tienda dibujados en píxeles de 9 × 9. */
const DIBUJOS: Record<string, string[]> = {
  Polerón: ["..#...#..", ".##.#.##.", "#########", "#########", "##.###.##", "##.###.##", "...###...", "..#####..", "..#####.."],
  Gorro: ["....#....", "...###...", "..#####..", ".#######.", ".#######.", ".#######.", ".........", "#########", "#########"],
  Funda: ["..#####..", ".##...##.", ".#.##..#.", ".#.##..#.", ".#.....#.", ".#######.", ".#######.", ".#######.", "..#####.."],
  Cargador: ["...#.#...", "...#.#...", "..#####..", "..#####..", "..#####..", "...###...", "....#....", "....#..#.", "....####."],
};

function Dibujo({ de }: { de: string }) {
  const d = DIBUJOS[de].map((f, y) => [...f].map((c, x) => (c === "#" ? `M${x} ${y}h1v1h-1z` : "")).join("")).join("");
  return <svg viewBox="0 0 9 9" width={48} height={48} shapeRendering="crispEdges" aria-hidden="true"><path d={d} fill="#05070f" /></svg>;
}

export default function Pantalla({ id }: { id: IdPantalla }) {
  if (id === "panol")
    return (
      <div className="screen" key={id}>
        <div className="scr-top"><span className="scr-title">Pañol · EPP</span><span className="pill pill-amber">2 críticos</span></div>
        <div className="row"><span>Guantes cabritilla</span><strong style={{ color: "var(--amber)" }}>4 pares</strong></div>
        <div className="row"><span>Lentes claros</span><strong style={{ color: "var(--amber)" }}>6 un.</strong></div>
        <div className="row"><span>Llave torque #0147</span><strong style={{ color: "var(--cyan)" }}>Prestada</strong></div>
        <div className="row"><span>Esmeril #0212</span><strong style={{ color: "var(--green)" }}>Disponible</strong></div>
        <div className="row"><span>Arnés #0098</span><strong style={{ color: "var(--green)" }}>Disponible</strong></div>
        <div className="row"><span>Overol talla L</span><strong>3 un.</strong></div>
        <div className="row" style={{ justifyContent: "center", gap: 10, background: "#3ee6f5", color: "#05070f", fontWeight: 600 }}><Icon name="qr" size={18} /> Escanear herramienta</div>
        <p className="scr-foot">Aviso enviado a bodega y supervisión</p>
      </div>
    );
  if (id === "parada")
    return (
      <div className="screen" key={id}>
        <div className="scr-top"><span className="scr-title">Parada · Día 4</span><span className="pill pill-cyan">En vivo</span></div>
        {[["Chancador", 62, 70], ["Molino 2", 81, 75], ["Correas", 54, 60], ["Flotación", 90, 85]].map(([n, r, p]) => (
          <div key={n as string} className="row" style={{ flexDirection: "column", alignItems: "stretch", gap: 8 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}><span>{n}</span><strong style={{ color: (r as number) < (p as number) ? "var(--red)" : "var(--green)" }}>{r} %</strong></div>
            <div className="bar"><i style={{ width: `${r}%`, background: (r as number) < (p as number) ? "var(--red)" : "var(--cyan)" }} /></div>
          </div>
        ))}
        <div className="row"><span>Personas en faena</span><strong>214 de 220</strong></div>
        <div className="row"><span>Observaciones abiertas</span><strong style={{ color: "var(--amber)" }}>3</strong></div>
        <p className="scr-foot">Informe diario listo a las 20:00</p>
      </div>
    );
  if (id === "agenda")
    return (
      <div className="screen" key={id}>
        <div className="scr-top"><span className="scr-title">Agenda · Martes</span><span className="pill pill-cyan">3 reservas</span></div>
        {[["10:00", "Valentina R.", "Abonado", "green"], ["11:30", "Camila S.", "Abonado", "green"], ["13:00", "Hora libre", "Ofrecer", "cyan"], ["15:00", "Javiera M.", "Sin abono", "amber"]].map(([h, n, e, c]) => (
          <div className="row" key={h}><span><b className="hora">{h}</b> {n}</span><span className={`pill pill-${c}`}>{e}</span></div>
        ))}
        <div className="scr-caja"><span>Caja de hoy</span><strong>$184.500</strong></div>
        <div className="row"><span>Comisión Antonia</span><strong style={{ color: "var(--lav)" }}>$36.900</strong></div>
        <p className="scr-foot">Recordatorio enviado a cada clienta</p>
      </div>
    );
  if (id === "hoy")
    return (
      <div className="screen" key={id}>
        <div className="scr-top"><span className="scr-title">Hoy</span><span className="pill pill-cyan">Al día</span></div>
        <div className="scr-caja"><span>Ventas del día</span><strong>$184.500</strong></div>
        <div className="row"><span>Molino 2 · Parada</span><strong style={{ color: "var(--green)" }}>81 %</strong></div>
        <div className="row"><span>Taladro #0311</span><strong style={{ color: "var(--cyan)" }}>Prestado</strong></div>
        <div className="row"><span>Guantes cabritilla</span><strong style={{ color: "var(--amber)" }}>4 pares</strong></div>
        <div className="row"><span>Pedidos por WhatsApp</span><strong style={{ color: "var(--cyan)" }}>12</strong></div>
        <div className="row"><span>Hora 15:00 · Javiera</span><strong style={{ color: "var(--green)" }}>Abonado</strong></div>
        <div className="scr-semana">
          <span>Ventas de la semana</span>
          <div>{[46, 62, 40, 74, 88, 100, 30].map((v, i) => <i key={i} className={i === 5 ? "on" : ""} style={{ height: `${v}%` }} />)}</div>
        </div>
        <p className="scr-foot">Ejemplo · nombres y cifras ficticios</p>
      </div>
    );
  return (
    <div className="screen" key={id}>
      <div className="scr-top"><span className="scr-title">Tienda Luna</span><span className="pill pill-green">Abierto</span></div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {[["Polerón", "$19.990", "#3ee6f5"], ["Gorro", "$8.990", "#b9a7ff"], ["Funda", "$6.990", "#fbbf6a"], ["Cargador", "$12.990", "#4ade80"]].map(([n, p, c]) => (
          <div key={n} style={{ background: "#1b2340", borderRadius: 6, padding: 8 }}>
            <div style={{ height: 78, borderRadius: 4, background: c, display: "grid", placeItems: "center" }}><Dibujo de={n} /></div>
            <p style={{ marginTop: 6, fontSize: 12 }}>{n}</p>
            <strong style={{ fontSize: 13 }}>{p}</strong>
          </div>
        ))}
      </div>
      <div className="row"><span>Polerón, talla L</span><strong>$19.990</strong></div>
      <div className="row"><span>Gorro</span><strong>$8.990</strong></div>
      <div className="row" style={{ justifyContent: "center", gap: 8, background: "#0f2a1b", color: "var(--green)", fontWeight: 600 }}><Icon name="chat" size={16} /> Pedir por WhatsApp · $28.980</div>
      <p className="scr-foot">El pedido llega listo, con tallas y total</p>
    </div>
  );
}
