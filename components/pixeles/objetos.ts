/* Objetos del fondo: herramientas de faena, cosas de tienda y equipos, hechos con los mismos
   cubos de la portada. Cada uno es una función que dice qué color va en cada punto. */
import { C, Obra, type RGB } from "./modelos";

type Punto = RGB | [RGB, 1] | null;
const luz = (c: RGB): [RGB, 1] => [c, 1];
const h = Math.hypot, abs = Math.abs;
const CARTON: RGB = [214, 160, 104], CARTON2: RGB = [178, 126, 80], AMARILLO: RGB = [251, 191, 60];

function esculpir(rx: number, ry: number, rz: number, f: (x: number, y: number, z: number) => Punto) {
  const o = new Obra();
  for (let x = -rx; x <= rx; x++) for (let y = -ry; y <= ry; y++) for (let z = -rz; z <= rz; z++) {
    const c = f(x, y, z);
    if (!c) continue;
    if (c.length === 2) o.poner(x, y, z, c[0], 1);
    else o.poner(x, y, z, c);
  }
  return o.terminar(false);
}

/** Distancia a una caja con esquinas redondeadas: negativa adentro. */
const caja = (x: number, y: number, z: number, a: number, b: number, c: number, r: number) => {
  const p = abs(x) - a + r, q = abs(y) - b + r, s = abs(z) - c + r;
  return h(Math.max(p, 0), Math.max(q, 0), Math.max(s, 0)) + Math.min(Math.max(p, q, s), 0) - r;
};

const INTERROGACION = ["01110", "10001", "00001", "00110", "00100", "00000", "00100"];

function burbuja(pregunta: boolean) {
  return esculpir(18, 17, 5, (x, y, z) => {
    const cola = y < -8 && y > -17 && x < -4 && x > -12 && x + y * 0.8 < -12 && abs(z) < 3 && x > -14 - (y + 9) * 0.1;
    const d = caja(x, y - 2, z, 17.5, 12, 4.5, 5);
    if (d > 0 && !cola) return null;
    if (z >= 4 && !cola) {
      if (pregunta) {
        const f = 6 - Math.floor((y + 8) / 3), k = Math.floor((x + 7) / 3);
        if (INTERROGACION[f]?.[k] === "1") return luz(C.blanco);
      } else for (const cx of [-9, 0, 9]) if (h(x - cx, y - 2) < 2.9) return luz(C.blanco);
    }
    return pregunta ? (d > -1.4 ? C.lav : C.vio) : d > -1.4 ? C.cian : C.cianO;
  });
}

export const OBJETOS = {
  casco: () => esculpir(17, 14, 21, (x, y, z) => {
    const ala = y >= -7 && y <= -6 && h(x / 15.5, (z - 1.5) / (z > 0 ? 19 : 16)) <= 1;
    const d = h(x / 13.2, (y + 7) / 17, z / 15.2);
    if (z >= 13 && z <= 18 && h(x, y - 1) < 4.4) return z >= 17 && h(x, y - 1) < 3.2 ? luz(C.cian) : C.negro;
    if (y >= -5 && y <= -4 && d <= 1.03 && d > 0.8) return C.vioO;
    const cresta = abs(x) <= 2 && d <= 1.1 && y > -2;
    if (y < -7 || (d > 1 && !cresta)) return ala ? AMARILLO : null;
    if (d < 0.86) return ala && d > 0.8 ? AMARILLO : null;
    if (cresta) return C.blanco;
    return abs(abs(x) - 7) < 0.6 && y > 0 && d < 1 ? C.ambar : AMARILLO;
  }),
  llave: () => esculpir(9, 27, 2, (x, y, z) => {
    const cabeza = h(x, y - 18) <= 8.6 && !(y > 17 && abs(x - (y - 18) * 0.12) < 3.7);
    const anillo = h(x, y + 19) <= 7.2 && h(x, y + 19) > 3.6;
    const mango = abs(x) <= 3 && y > -14 && y < 12;
    if (!cabeza && !anillo && !(mango && abs(z) < 2)) return null;
    if (mango && !cabeza && !anillo && abs(x) <= 1 && abs(y) < 9 && z === 1) return luz(C.cian);
    return cabeza || anillo ? C.claro : C.acero;
  }),
  engranaje: () => esculpir(18, 18, 4, (x, y, z) => {
    const r = h(x, y), a = ((Math.atan2(y, x) / (2 * Math.PI)) * 10 + 10) % 1;
    if (r > (a > 0.24 && a < 0.76 ? 17.6 : 13.6) || r < 3.8 || abs(z) > (r < 7 ? 4 : 3)) return null;
    if (r < 6.6) return C.cian;
    if (r > 8 && r < 11.6 && abs(z) >= 2) return abs(z) === 2 ? C.vioO : null;
    return r > 13.6 ? C.lav : C.vio;
  }),
  perno: () => esculpir(9, 17, 9, (x, y, z) => {
    const hex = Math.max(abs(z), abs(x) * 0.866 + abs(z) * 0.5);
    if (y > 8) return hex <= 8.4 ? (y > 14 && hex > 7 ? null : C.lav) : null;
    if (y > 6) return h(x, z) <= 8.6 ? C.claro : null;
    return h(x, z) <= (y % 3 === 0 ? 3.6 : 4.8) - (y < -14 ? 1 : 0) ? C.acero : null;
  }),
  telefono: () => esculpir(11, 21, 2, (x, y, z) => {
    const d = caja(x, y, 0, 11, 21, 9, 4);
    if (d > 0) return null;
    if (z < 2) return d > -1 ? C.lav : C.vio;
    if (d > -1.4) return null;
    if (y > 14 && y < 17) return x < 0 && x > -9 ? C.blanco : x > 4 && x < 9 ? luz(C.cian) : C.pantalla;
    const fila = Math.floor((13 - y) / 6), en = (13 - y) % 6;
    if (abs(x) <= 8 && fila >= 0 && fila < 4 && en >= 1 && en <= 4) {
      if (en === 2 || en === 3) { if (x > 3 && x < 7) return luz([C.cian, C.ambar, C.verde, C.cian][fila]); if (x < 0 - (fila % 2) * 2 && x > -7) return C.claro; }
      return C.fila;
    }
    return y >= -18 && y <= -14 && abs(x) <= 8 ? luz(C.cian) : C.pantalla;
  }),
  taladro: () => esculpir(22, 18, 5, (x, y, z) => {
    const r = h(y - 9, z);
    if (x > 13) return r <= (x % 3 ? 1.5 : 0.9) ? C.claro : null;
    if (x > 6) return r <= 4.4 - (x - 6) * 0.32 ? (x < 9 ? C.negro : C.acero) : null;
    if (x > -17 && r <= (x < -14 ? 4.4 : 5.3)) return x > 3 || x === -9 ? C.claro : x < -9 && x % 2 ? C.aceroO : C.cian;
    const eje = -8 - (4 - y) * 0.16;
    if (y <= 5 && y > -10 && abs(x - eje) <= 3.6 && abs(z) <= 3) return abs(x - eje) > 2.5 && x > eje ? C.negro : y > 0 ? C.cian : C.vioO;
    if (y < 3 && y > -2 && x > eje && x < eje + 6 && abs(z) <= 1) return C.ambar;
    if (y <= -10 && y >= -16 && caja(x + 8, y + 13, z, 9, 3.6, 5, 1.5) <= 0) return y > -12 ? C.negro : z === 5 && x > -13 && x < -5 && y === -14 ? luz(C.verde) : C.vio;
    return null;
  }),
  caja: () => esculpir(15, 12, 13, (x, y, z) => {
    if (abs(x) > 14 || abs(z) > 12 || abs(y) > 11) return null;
    if (abs(x) <= 2 && (y === 11 || (abs(z) === 12 && y > 3))) return C.cian;
    if (z === 12 && x > 4 && x < 12 && y < -2 && y > -9) return y % 2 ? C.negro : C.blanco;
    if (abs(x) === 14 && abs(z) < 4 && y > 2 && y < 6) return C.negro;
    return y === 11 || (abs(x) === 14 && abs(z) === 12) ? CARTON2 : CARTON;
  }),
  bolsa: () => esculpir(14, 21, 8, (x, y, z) => {
    if (y > 9) return abs(abs(z) - 5) < 0.6 && abs(h(x, (y - 9) * 0.75) - 6.6) < 0.9 ? C.blanco : null;
    if (y < -20 || abs(x) > 13 || abs(z) > 7) return null;
    if (y > -18 && abs(x) < 12 && abs(z) < 6) return null;
    if (z === 7 && caja(x, y + 6, 0, 5, 5, 5, 0) <= 0) return luz(C.cian);
    return y > 6 ? C.blanco : abs(x) === 13 && abs(z) < 2 ? C.vio : C.lav;
  }),
  notebook: () => esculpir(21, 15, 13, (x, y, z) => {
    if (y <= -12 && y >= -14 && caja(x, 0, z, 21, 5, 13, 2) <= 0) {
      if (y < -12) return C.acero;
      return abs(x) < 18 && z > -9 && z < 3 ? ((x + 40) % 3 && (z + 40) % 3 ? C.negro : C.aceroO) : abs(x) < 6 && z > 5 && z < 12 ? C.aceroO : C.claro;
    }
    const fz = -11 - Math.round((y + 12) * 0.08);
    if (y < -11 || y > 15 || z < fz - 1 || z > fz) return null;
    const d = caja(x, y - 2, 0, 20, 13, 9, 2);
    if (d > 0) return null;
    if (z < fz) return C.vio;
    if (d > -1.2) return C.lav;
    if (x < -12) return y > 9 ? luz(C.cian) : (y + 40) % 4 === 0 ? C.claro : C.fila;
    if (y > 6 && y < 12) return Math.floor((x + 11) / 10) * 10 - 11 + 8 > x && x > -11 ? (y > 8 && y < 11 && (x + 11) % 10 < 5 ? luz([C.cian, C.verde, C.ambar][Math.floor((x + 11) / 10)] ?? C.cian) : C.fila) : C.pantalla;
    const barra = Math.floor((x + 10) / 4), alto = [4, 7, 5, 9, 8, 12, 14][barra] ?? 0;
    return x > -11 && (x + 10) % 4 < 3 && y > -9 && y < -9 + alto ? luz(barra === 6 ? C.cian : C.lav) : C.pantalla;
  }),
  reloj: () => esculpir(18, 21, 4, (x, y, z) => {
    if (y > 16 && abs(z) < 3) { if (abs(x) <= 2 && y < 20) return C.acero; if (abs(x) <= 4 && y >= 19) return C.ambar; }
    const r = h(x, y);
    if (r > 17.4 || (z > 3 && r < 14.6)) return null;
    if (r >= 14.6) return r > 16.4 ? C.vio : C.lav;
    if (z < 3) return C.vioO;
    if (r < 1.8) return luz(C.cian);
    if (abs(x) <= 0.5 && y > 0 && y < 11) return C.negro;
    if (y < 1 && x > 0 && abs(y + x * 0.55) < 1 && r < 9) return luz(C.vio);
    if (r > 11.5 && (abs(x) < 1.2 || abs(y) < 1.2)) return C.vio;
    return C.blanco;
  }),
  birrete: () => esculpir(21, 19, 21, (x, y, z) => {
    if (y === 9 || y === 10) return abs(x) + abs(z) <= 20.5 ? (h(x, z) < 1.8 ? luz(C.cian) : abs(x) + abs(z) > 18.5 ? C.vioO : C.vio) : null;
    if (y < 9 && y > 2) return h(x, z) <= 9.4 ? C.vioO : null;
    if (x === 17 && abs(z - 2) < 2 && y < 9 && y > -4) return y < 2 || z === 2 ? C.ambar : null;
    // Dos libros bajo el birrete.
    if (y <= 2 && y >= -4) return caja(x + 1, y + 1, z, 13, 9, 10, 1) > 0 ? null : (y === 2 || y === -4 || x < -12) ? C.cianO : (x < 10 && abs(z) < 9) || abs(z) === 9 ? C.blanco : null;
    if (y < -4 && y >= -12) return caja(x - 1, y + 8, z, 16, 9, 12, 1) > 0 ? null : (y === -5 || y === -12 || x < -13) ? C.lav : (x < 14 && abs(z) < 11) || abs(z) === 11 ? C.claro : null;
    return null;
  }),
  lapiz: () => esculpir(4, 26, 4, (x, y, z) => {
    const r = Math.max(abs(z), abs(x) * 0.866 + abs(z) * 0.5);
    if (y > 22) return r <= 3.4 ? C.rosa : null;
    if (y > 18) return r <= 3.8 ? (y % 2 ? C.acero : C.claro) : null;
    if (y > -15) return r <= 3.6 ? (abs(x) <= 1 ? AMARILLO : C.ambar) : null;
    const punta = 3.6 * ((y + 26) / 11) + 0.4;
    return h(x, z) <= punta ? (y < -22 ? C.negro : CARTON) : null;
  }),
  codigo: () => esculpir(16, 16, 2, (x, y, z) => {
    if (caja(x, y, 0, 16, 16, 9, 3) > 0) return null;
    if (z < 1) return C.lav;
    // Dibujo decorativo con forma de QR: no lleva a ninguna parte.
    const i = Math.floor((x + 14) / 2), j = Math.floor((14 - y) / 2);
    if (i < 0 || j < 0 || i > 13 || j > 13) return z === 1 ? C.blanco : null;
    const ojo = (a: number, b: number) => { const m = Math.max(abs(i - a), abs(j - b)); return m > 2 ? null : m !== 1; };
    const on = ojo(2, 2) ?? ojo(11, 2) ?? ojo(2, 11) ?? ((i * 7 + j * 5 + i * j) % 3 === 0 && !(i < 6 && j < 6) );
    return on ? (z === 2 ? C.vioO : C.negro) : z === 1 ? C.blanco : null;
  }),
  chat: () => burbuja(false),
  pregunta: () => burbuja(true),
};

export type Objeto = keyof typeof OBJETOS;
