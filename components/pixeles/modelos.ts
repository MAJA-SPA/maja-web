/* Modelos hechos de cubos ("píxeles") para la portada: una faena, una tienda y un celular.
   Se generan en el navegador, sin archivos 3D que descargar. La sombra queda calculada por cubo. */

export type RGB = readonly [number, number, number];
export type Cubo = { x: number; y: number; z: number; s: number; c: RGB; luz: number; tipo: number };

const hex = (h: string): RGB => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
export const C = {
  suelo: hex("#1b1f3a"), suelo2: hex("#232849"), duna: hex("#4a3f8f"), duna2: hex("#6a5bc0"),
  acero: hex("#a9b3d1"), aceroO: hex("#4a5580"), claro: hex("#e4e8fb"), blanco: hex("#eef0ff"),
  lav: hex("#b9a7ff"), vio: hex("#7c5cff"), vioO: hex("#4a35b0"), cian: hex("#3ee6f5"), cianO: hex("#1c8fa3"),
  ambar: hex("#fbbf6a"), verde: hex("#4ade80"), negro: hex("#0c0f20"), pantalla: hex("#10162b"), fila: hex("#1e2747"),
  hoja: hex("#2fa38a"), tronco: hex("#8a6f8f"), rosa: hex("#f59bd0"),
};

/** Qué cubos se mueven solos mientras se ve la faena. */
export const TIPO = { fijo: 0, molino: 1, correa: 2, camion: 3 } as const;
/** Eje del molino y recorrido de la correa, compartidos con el shader. */
export const MOLINO = { y: 12, z: 0 } as const;
export const CORREA = { desde: [-31, 9.5, 0], hasta: [-5, 24, 0] } as const;

/** Ruido repetible: el modelo sale igual en cada visita. */
export function azar(semilla: number) {
  let a = semilla;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class Obra {
  mapa = new Map<string, Cubo>();
  sueltos: Cubo[] = [];

  poner(x: number, y: number, z: number, c: RGB, luz = 0, tipo = 0) {
    this.mapa.set(`${x},${y},${z}`, { x, y, z, s: 1, c, luz, tipo });
  }
  caja(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, c: RGB, luz = 0, tipo = 0) {
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) this.poner(x, y, z, c, luz, tipo);
  }
  quitar(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) {
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) this.mapa.delete(`${x},${y},${z}`);
  }
  cilindroY(cx: number, cz: number, r: (y: number) => number, y0: number, y1: number, color: (y: number) => RGB) {
    for (let y = y0; y <= y1; y++) {
      const R = r(y);
      const n = Math.ceil(R);
      for (let x = -n; x <= n; x++) for (let z = -n; z <= n; z++) if (x * x + z * z <= R * R + 0.4) this.poner(cx + x, y, cz + z, color(y));
    }
  }

  /** Quita los cubos tapados y calcula sombra y oclusión de cada uno. Si el objeto gira (fijo = false), solo oclusión. */
  terminar(fijo = true): (Cubo & { sombra: number })[] {
    const hay = (x: number, y: number, z: number) => this.mapa.has(`${x},${y},${z}`);
    const LUZ = [-0.62, 0.86, 0.5];
    const sombra = (x: number, y: number, z: number, propio: number) => {
      if (!fijo) return 1;
      for (let i = 1 + propio; i < 34; i++) if (hay(Math.round(x + LUZ[0] * i), Math.round(y + LUZ[1] * i), Math.round(z + LUZ[2] * i))) return 0.48;
      return 1;
    };
    const oclusion = (x: number, y: number, z: number) => {
      let n = 0;
      for (let dx = -2; dx <= 2; dx += 2) for (let dz = -2; dz <= 2; dz += 2) for (let dy = 1; dy <= 3; dy += 2) if (hay(x + dx, y + dy, z + dz)) n++;
      return 1 - Math.min(0.5, n * 0.05);
    };
    const out: (Cubo & { sombra: number })[] = [];
    for (const q of this.mapa.values()) {
      const { x, y, z } = q;
      if (hay(x + 1, y, z) && hay(x - 1, y, z) && hay(x, y + 1, z) && hay(x, y - 1, z) && hay(x, y, z + 1) && hay(x, y, z - 1)) continue;
      const movil = q.tipo !== TIPO.fijo;
      out.push({ ...q, sombra: movil ? 0.95 : sombra(x, y, z, 1) * oclusion(x, y, z) });
    }
    for (const q of this.sueltos) {
      const x = Math.round(q.x), y = Math.round(q.y + q.s / 2 - 0.5), z = Math.round(q.z);
      out.push({ ...q, sombra: q.tipo ? 1 : sombra(x, y, z, 0) * oclusion(x, y, z) });
    }
    return out;
  }
}

/** Suelo de cubos dobles con el borde irregular. */
function suelo(o: Obra, rx: number, z0: number, z1: number, r: () => number, color: (x: number, z: number) => RGB) {
  for (let x = -rx; x <= rx; x += 2)
    for (let z = z0; z <= z1; z += 2) {
      const borde = Math.min(rx - Math.abs(x), z - z0, z1 - z);
      if (borde < 6 && r() > 0.45 + borde * 0.1) continue;
      o.sueltos.push({ x: x + 0.5, y: -1.5, z: z + 0.5, s: 1.94, c: color(x, z), luz: 0, tipo: 0 });
    }
}

export function faena() {
  const o = new Obra();
  const r = azar(7);
  suelo(o, 52, -18, 26, r, () => (r() > 0.75 ? C.suelo2 : C.suelo));

  // Cerro al fondo, como la duna que cierra Iquique por el este.
  for (let x = -58; x <= 58; x += 2)
    for (let z = -44; z <= -20; z += 2) {
      const k = (z + 44) / 24;
      const h = Math.sin(Math.min(1, Math.max(0, k)) * Math.PI) * (24 + 11 * Math.sin(x * 0.055 + 0.6) + 5 * Math.sin(x * 0.13)) * Math.cos((x / 60) * 1.45);
      const alto = Math.round(h / 2) * 2;
      if (alto < 0 || (alto === 0 && r() > 0.5)) continue;
      const cresta = Math.sin(x * 0.11 + z * 0.2) > 0.2;
      for (let y = alto; y >= Math.max(0, alto - 2); y -= 2) o.sueltos.push({ x: x + 0.5, y: y - 1.5, z: z + 0.5, s: 1.94, c: cresta ? C.duna2 : C.duna, luz: 0, tipo: 0 });
    }

  // Tolva: pirámide invertida abierta, sobre patas.
  for (let y = 12; y <= 23; y++) {
    const a = 3 + Math.floor((y - 12) * 0.62);
    for (let x = -a; x <= a; x++) for (let z = -a; z <= a; z++) {
      if (Math.max(Math.abs(x), Math.abs(z)) !== a) continue;
      o.poner(-38 + x, y, z, y >= 22 ? C.blanco : y % 4 === 0 ? C.aceroO : C.acero);
    }
  }
  for (let x = -6; x <= 6; x++) for (let z = -6; z <= 6; z++) if (r() > 0.15) o.poner(-38 + x, 20 + (r() > 0.6 ? 1 : 0), z, r() > 0.8 ? C.vio : C.vioO);
  // Chancador bajo la tolva.
  o.caja(-42, 5, -4, -33, 11, 4, C.vio);
  o.caja(-42, 8, -5, -33, 8, 5, C.lav);
  for (const [x, z] of [[-43, -5], [-43, 5], [-32, -5], [-32, 5]]) o.caja(x, 0, z, x, 14, z, C.aceroO);
  o.caja(-40, 0, -3, -35, 4, 3, C.aceroO);

  // Correa inclinada con barandas y pilares.
  for (let i = 0; i <= 28; i++) {
    const x = -33 + i;
    const y = Math.round(7 + i * 0.558);
    for (let z = -2; z <= 2; z++) o.poner(x, y, z, Math.abs(z) === 2 ? C.lav : C.aceroO);
    o.poner(x, y - 2, -2, C.aceroO);
    o.poner(x, y - 2, 2, C.aceroO);
    if (i % 3 === 0) { o.poner(x, y - 1, 2, C.acero); o.poner(x, y - 1, -2, C.acero); }
    if (i % 9 === 5) for (let k = 0; k < y - 2; k++) { o.poner(x, k, -2, C.acero); o.poner(x, k, 2, C.acero); }
  }
  for (let i = 0; i < 26; i++) for (let k = 0; k < 3; k++) o.sueltos.push({ x: i / 26, y: r() * 0.8, z: (k - 1) * 1.05, s: 0.75 + r() * 0.5, c: r() > 0.3 ? C.cian : C.lav, luz: r() > 0.45 ? 1 : 0, tipo: TIPO.correa });

  // Molino SAG: cilindro que gira, con corona dentada.
  const R = 9;
  for (let x = -3; x <= 17; x++) {
    const tapa = x === -3 || x === 17;
    const rad = tapa ? R - 2.2 : x === 12 || x === 13 ? R + 1.4 : R;
    const n = Math.ceil(rad);
    for (let y = -n; y <= n; y++) for (let z = -n; z <= n; z++) {
      const d = Math.hypot(y, z);
      if (d > rad + 0.3) continue;
      if (!tapa && d < rad - 1.2) continue;
      const ang = ((Math.atan2(z, y) + Math.PI) / (2 * Math.PI)) * 16;
      const corona = x === 12 || x === 13;
      const c = tapa ? C.aceroO : corona ? (Math.floor(ang * 2) % 2 ? C.cian : C.cianO) : Math.floor(ang) % 2 && x % 5 !== 0 ? C.lav : C.vio;
      o.poner(x, MOLINO.y + y, MOLINO.z + z, c, 0, TIPO.molino);
    }
  }
  o.caja(-6, 10, -2, -4, 14, 2, C.acero);
  o.caja(18, 10, -2, 21, 14, 2, C.acero);
  o.caja(-7, 0, -5, -4, 9, 5, C.aceroO);
  o.caja(18, 0, -5, 21, 9, 5, C.aceroO);
  o.caja(-5, 15, -3, -3, 25, 3, C.acero);
  o.caja(9, 0, 11, 16, 4, 15, C.vio);
  o.caja(10, 5, 12, 15, 5, 14, C.lav);

  // Torre de ciclones y estanque.
  for (const [x, z] of [[27, -8], [27, 4], [41, -8], [41, 4]]) o.caja(x, 0, z, x, 25, z, C.acero);
  for (const y of [13, 25]) for (let x = 27; x <= 41; x++) for (let z = -8; z <= 4; z++) if (y === 25 ? x === 27 || x === 41 || z === -8 || z === 4 : (x + z) % 2 === 0 || z === 4 || x === 27) o.poner(x, y, z, y === 25 ? C.lav : C.aceroO);
  for (const cx of [31, 37]) o.cilindroY(cx, -2, (y) => (y > 24 ? 2.6 : 0.6 + ((y - 14) / 10) * 2), 14, 29, (y) => (y > 27 ? C.cian : y > 24 ? C.claro : C.vio));
  o.cilindroY(45, 13, () => 5.4, 0, 11, (y) => (y === 11 ? C.lav : y % 4 === 3 ? C.aceroO : C.acero));
  o.caja(21, 28, -2, 37, 28, -2, C.lav);
  o.caja(21, 14, -2, 21, 28, -2, C.lav);
  o.caja(34, 1, 13, 40, 2, 13, C.cianO);
  o.caja(30, 0, 11, 34, 4, 15, C.vio);

  // Sala de control con ventanas encendidas.
  o.caja(-26, 0, 12, -13, 8, 19, C.claro);
  o.caja(-27, 9, 11, -12, 9, 20, C.lav);
  for (let x = -25; x <= -14; x++) if ((x + 25) % 4 !== 3) { o.poner(x, 5, 19, C.cian, 1); o.poner(x, 6, 19, C.cian, 1); }
  o.caja(-20, 0, 19, -18, 4, 19, C.vioO);
  o.caja(-15, 10, 13, -15, 17, 13, C.acero);
  o.poner(-15, 18, 13, C.ambar, 1);

  // Camión de extracción que cruza la faena.
  const T = TIPO.camion;
  for (const x of [-46, -37]) for (const z of [21, 26]) for (let a = -2; a <= 1; a++) for (let b = 0; b <= 3; b++) if (!((a === -2 || a === 1) && (b === 0 || b === 3))) o.poner(x + a, b, z, C.negro, 0, T);
  o.caja(-48, 3, 22, -35, 4, 25, C.aceroO, 0, T);
  for (let i = 0; i <= 9; i++) for (let z = 21; z <= 26; z++) { o.poner(-49 + i, 5 + (i < 3 ? 1 : 0), z, C.ambar, 0, T); if (z === 21 || z === 26 || i === 9) for (let y = 6; y <= 8; y++) o.poner(-49 + i, y, z, C.ambar, 0, T); else if (r() > 0.2) o.poner(-49 + i, 7 + (r() > 0.6 ? 1 : 0), z, C.vioO, 0, T); }
  o.caja(-39, 5, 21, -36, 9, 24, C.blanco, 0, T);
  o.caja(-36, 7, 21, -36, 8, 24, C.cian, 1, T);
  o.poner(-35, 4, 21, C.ambar, 1, T);
  o.poner(-35, 4, 26, C.ambar, 1, T);
  return o.terminar();
}

const LETRAS: Record<string, string[]> = {
  A: ["010", "101", "111", "101", "101"], B: ["110", "101", "110", "101", "110"], E: ["111", "100", "110", "100", "111"],
  I: ["111", "010", "010", "010", "111"], O: ["111", "101", "101", "101", "111"], R: ["110", "101", "110", "101", "101"], T: ["111", "010", "010", "010", "010"],
};

function palmera(o: Obra, cx: number, cz: number, alto: number) {
  for (let y = 0; y <= alto; y++) { const d = Math.round(Math.sin((y / alto) * 1.4) * 2); o.poner(cx + d, y, cz, C.tronco); if (y < 4) o.poner(cx + d + 1, y, cz, C.tronco); }
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    for (let i = 0; i <= 8; i++) o.poner(Math.round(cx + 2 + Math.cos(a) * i), Math.round(alto + 1 + Math.sin((i / 8) * 2.6) * 2.4 - i * 0.35), Math.round(cz + Math.sin(a) * i), i > 5 ? C.cianO : C.hoja);
  }
}

export function tienda() {
  const o = new Obra();
  const r = azar(21);
  suelo(o, 44, -18, 28, r, (_x, z) => (z > 12 && z < 16 ? C.lav : z >= 16 ? C.suelo : C.suelo2));
  for (let x = -40; x <= 40; x += 10) for (let i = 0; i < 5; i++) o.sueltos.push({ x: x + i, y: -0.4, z: 22, s: 0.9, c: C.claro, luz: 0, tipo: 0 });

  // Local con vitrina.
  o.caja(-22, 0, -14, 22, 25, 8, C.lav);
  o.quitar(-20, 1, -12, 20, 23, 7);
  o.caja(-23, 26, -15, 23, 27, 9, C.vio);
  o.quitar(-18, 3, 8, 5, 14, 8);
  o.quitar(9, 0, 8, 17, 14, 8);
  o.caja(-22, 0, 8, 6, 1, 9, C.vioO);
  for (let x = -20; x <= 20; x++) for (let y = 2; y <= 16; y++) o.poner(x, y, -10, C.vioO);
  o.caja(-20, 1, -12, 20, 1, 7, C.claro);
  // Repisas con productos iluminados.
  const colores = [C.cian, C.ambar, C.rosa, C.blanco, C.verde, C.lav];
  for (const y of [3, 8]) {
    o.caja(-18, y, 1, 5, y, 5, C.blanco);
    for (let i = 0; i < 5; i++) { const c = colores[(i + (y === 8 ? 3 : 0)) % 6]; o.caja(-17 + i * 5, y + 1, 2, -15 + i * 5, y + 2 + (i % 2) + (y === 3 ? 1 : 0), 4, c, i % 2); }
  }
  // Puerta entreabierta.
  o.caja(9, 0, 8, 9, 14, 8, C.vio); o.caja(17, 0, 8, 17, 14, 8, C.vio); o.caja(10, 14, 8, 16, 14, 8, C.vio);
  o.caja(10, 1, 0, 16, 11, 0, C.cian, 1);
  // Toldo a rayas.
  for (let x = -22; x <= 22; x++) for (let i = 0; i <= 6; i++) o.poner(x, 18 - Math.floor(i * 0.6), 9 + i, Math.floor((x + 22) / 3) % 2 ? C.blanco : C.cian);
  for (let x = -22; x <= 22; x++) if (Math.floor((x + 22) / 3) % 2 === 0) o.poner(x, 13, 15, C.cian); else o.poner(x, 14, 15, C.blanco);
  // Letrero.
  o.caja(-16, 19, 9, 16, 25, 9, C.negro);
  [..."ABIERTO"].forEach((l, k) => LETRAS[l].forEach((f, fy) => [...f].forEach((b, fx) => b === "1" && o.poner(-14 + k * 4 + fx + (k > 6 ? 0 : 0), 24 - fy, 10, C.cian, 1))));
  // Palmeras, cajas de despacho y basurero.
  palmera(o, -31, 10, 27);
  palmera(o, 30, 6, 22);
  o.caja(25, 0, 12, 30, 4, 16, C.tronco); o.caja(27, 0, 12, 27, 5, 16, C.ambar); o.caja(26, 5, 13, 29, 7, 15, C.tronco);
  o.caja(-29, 0, 16, -24, 1, 18, C.vioO); o.caja(-29, 2, 17, -24, 2, 17, C.lav);
  return o.terminar();
}

/** Pantalla del celular en coordenadas del modelo; la app en HTML se monta justo encima. */
export const PANTALLA = { x0: -15.5, x1: 15.5, y0: 2.5, y1: 65.5, z: 1.5 } as const;

export function celular() {
  const o = new Obra();
  const W = 17, H = 68;
  for (let x = -W; x <= W; x++) for (let y = 0; y <= H; y++) {
    const ex = Math.max(0, Math.abs(x) - (W - 5)), ey = Math.max(0, Math.max(5 - y, y - (H - 5)));
    if (Math.hypot(ex, ey) > 5.4) continue;
    const borde = Math.abs(x) >= W - 1 || y <= 2 || y >= H - 2 || Math.hypot(ex, ey) > 4.2;
    for (let z = -2; z <= 1; z++) {
      if (borde) o.poner(x, y, z, z === 1 ? C.lav : C.vio);
      else if (z === 1) o.poner(x, y, z, C.pantalla);
    }
  }
  const p = (x0: number, y0: number, x1: number, y1: number, c: RGB, luz = 0) => o.caja(x0, y0, 1, x1, y1, 1, c, luz);
  p(-13, 57, 0, 59, C.blanco); p(7, 57, 13, 59, C.cian, 1);
  for (let i = 0; i < 5; i++) { p(-13, 48 - i * 8, 13, 53 - i * 8, C.fila); p(-11, 50 - i * 8, -2 + (i % 3), 51 - i * 8, C.claro); p(5, 50 - i * 8, 11, 51 - i * 8, [C.cian, C.ambar, C.verde, C.cian, C.verde][i], 1); }
  p(-13, 6, 13, 11, C.cian, 1);
  return o.terminar();
}
