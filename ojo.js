// Ojo de luz: iris de filamentos, pestañas y mapa de largos en milímetros.
const FIBRAS = 5;
const azar = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const limitar = (v, a, b) => Math.max(a, Math.min(b, v));
const mezcla = (a, b, t) => a + (b - a) * t;
const suave = t => 1 - Math.pow(1 - t, 3);
const punto = (p, t) => { const u = 1 - t; return [0, 1].map(i => u*u*u*p[0][i] + 3*u*u*t*p[1][i] + 3*u*t*t*p[2][i] + t*t*t*p[3][i]); };
const curvaEn = (x, p) => { x.moveTo(...p[0]); x.bezierCurveTo(...p[1], ...p[2], ...p[3]); };
const capa = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };

// Un pelo que se afina hacia la punta y gira a lo largo de su recorrido
function pelo(x, px, py, ang, largo, giro, grosor) {
  const n = 10, izq = [], der = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = ang + giro * Math.pow(t, 1.3), g = grosor * Math.pow(1 - t, .8) / 2;
    izq.push([px - Math.sin(a) * g, py + Math.cos(a) * g]);
    der.push([px + Math.sin(a) * g, py - Math.cos(a) * g]);
    px += Math.cos(a) * largo / n; py += Math.sin(a) * largo / n;
  }
  x.moveTo(...izq[0]);
  izq.forEach(p => x.lineTo(...p));
  der.reverse().forEach(p => x.lineTo(...p));
  return [px, py];
}

// Largo relativo de cada zona según el diseño
function perfil(diseno, t) {
  const extremos = Math.min(1, .5 + t * 4, .72 + (1 - t) * 5);
  const base = diseno === 'muneca' ? .62 + .38 * Math.pow(Math.sin(Math.PI * t), 1.4)
    : diseno === 'gato' ? .5 + .5 * Math.pow(t, 1.15) : .72 + .28 * Math.sin(Math.PI * Math.pow(t, 1.15));
  return base * extremos;
}

function pintarIris(r, d) {
  const lado = r * 2.1 * d, c = capa(lado, lado), x = c.getContext('2d');
  x.setTransform(d, 0, 0, d, lado / 2, lado / 2);
  const fondo = x.createRadialGradient(0, 0, r * .3, 0, 0, r);
  fondo.addColorStop(0, '#6E5238'); fondo.addColorStop(.55, '#3B2B1F'); fondo.addColorStop(1, '#0D0A08');
  x.fillStyle = fondo; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill();
  x.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 620; i++) {
    const a = azar(i) * 6.2832, q0 = .36 + azar(i + 900) * .16, q1 = mezcla(q0 + .12, .97, Math.pow(azar(i + 1800), .7));
    const onda = (azar(i + 2700) - .5) * .11, claro = azar(i + 3600);
    x.strokeStyle = claro > .72 ? `rgba(246,228,200,${.16 + claro * .2})` : `rgba(176,130,86,${.1 + claro * .24})`;
    x.lineWidth = r * (.004 + azar(i + 4500) * .007);
    x.beginPath(); x.moveTo(Math.cos(a) * r * q0, Math.sin(a) * r * q0);
    x.quadraticCurveTo(Math.cos(a + onda) * r * (q0 + q1) / 2, Math.sin(a + onda) * r * (q0 + q1) / 2, Math.cos(a + onda * .4) * r * q1, Math.sin(a + onda * .4) * r * q1);
    x.stroke();
  }
  x.globalCompositeOperation = 'source-over';
  const borde = x.createRadialGradient(0, 0, r * .74, 0, 0, r);
  borde.addColorStop(0, 'rgba(8,6,5,0)'); borde.addColorStop(1, 'rgba(8,6,5,.92)');
  x.fillStyle = borde; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill();
  const pupila = x.createRadialGradient(0, 0, r * .3, 0, 0, r * .43);
  pupila.addColorStop(0, '#050403'); pupila.addColorStop(.75, '#050403'); pupila.addColorStop(1, 'rgba(5,4,3,0)');
  x.fillStyle = pupila; x.beginPath(); x.arc(0, 0, r * .43, 0, 7); x.fill();
  return c;
}

class Ojo {
  // encuadre(w, h) devuelve {ancho, cx, cy}. set: valores ya interpolados del diseño elegido
  constructor(canvas, encuadre, set) {
    Object.assign(this, {canvas, encuadre, set, abre: 1, crece: 1, mapa: 1, mira: [0, 0], fuerza: 0, mano: [0, 0], sucio: true, tiempo: 0});
    this.medir();
  }
  medir() {
    const c = this.canvas, d = this.d = Math.min(devicePixelRatio || 1, 2);
    this.w = c.clientWidth; this.h = c.clientHeight;
    if (!this.w || !this.h) return;
    c.width = Math.round(this.w * d); c.height = Math.round(this.h * d);
    Object.assign(this, this.encuadre(this.w, this.h));
    this.e = this.ancho / 520;
    this.r = this.ancho * .142;
    this.iris = pintarIris(this.r, d);
    this.pelos = capa(c.width, c.height);
    this.brillo = [2, 4, 8, 16, 8, 4].map(n => capa(c.width / n, c.height / n));
    this.sucio = true;
  }
  P(a, b) { return [this.cx + a * this.ancho, this.cy + b * this.ancho]; }
  parpados() {
    const inf = [[-.5, .06], [-.26, .15], [.2, .125], [.5, -.085]], sup = [[-.5, .06], [-.31, -.125], [.13, -.225], [.5, -.085]];
    const p = l => l.map(q => this.P(...q));
    return {inf: p(inf), sup: p(sup.map((q, i) => [mezcla(inf[i][0], q[0], this.abre), mezcla(inf[i][1] + .01, q[1], this.abre)]))};
  }
  raiz(sup, t) {
    const lado = t - .32, a = this.abre;
    const ang = mezcla(Math.PI / 2 - lado * 1.3, -Math.PI / 2 + limitar(lado * 2.15, -.8, 1.3), a) - (a < 1 ? 6.2832 * 0 : 0);
    const giro = mezcla(-limitar(lado * 2.6 + .1, -1, 1) * .6, -limitar(lado * 2.3, -.75, 1) * .6, a) * this.set.curva;
    const corto = .3 + .7 * Math.abs(a * 2 - 1);   // al pestañear apuntan a quien mira
    return {p: punto(sup, t), ang, giro, largo: this.ancho * .0166 * this.set.largo * this.set.perfil[Math.round(t * 60)] * corto};
  }
  pintarPelos(sup) {
    const x = this.pelos.getContext('2d'), s = this.set, n = 62;
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, this.pelos.width, this.pelos.height);
    x.setTransform(this.d, 0, 0, this.d, 0, 0);
    const [gx, gy] = this.P(0, .1), luz = x.createRadialGradient(gx, gy, this.ancho * .2, gx, gy, this.ancho * .62);
    luz.addColorStop(0, '#A98B69'); luz.addColorStop(.4, '#E9D9C1'); luz.addColorStop(1, '#FFFFFF');
    x.fillStyle = luz; x.beginPath();
    for (let i = 0; i < n; i++) {
      const t = .025 + .955 * i / (n - 1), nace = suave(limitar(this.crece * 1.7 - t * .7, 0, 1));
      if (nace <= 0) continue;
      const q = this.raiz(sup, t), r = azar(i) - .5;
      const roce = this.fuerza ? this.fuerza * Math.exp(-(Math.hypot(q.p[0] - this.mano[0], q.p[1] - 40 - this.mano[1]) ** 2) / 15000) : 0;
      for (let k = 0; k < FIBRAS; k++) {
        const f = s.fibra[k];
        if (f < .03) continue;
        const ab = k ? (k % 2 ? 1 : -1) * Math.ceil(k / 2) / 4 : 0;
        pelo(x, ...q.p, q.ang + r * .06 + ab * s.apertura + roce * .5, q.largo * (1 + r * .1) * (1 - Math.abs(ab) * .1) * f * nace, q.giro + roce, s.grosor * this.e * (.4 + .6 * f));
      }
    }
    x.fill();
    // resplandor: la misma capa reducida por pasos, que al ampliarse queda difusa
    let previa = this.pelos;
    for (const b of this.brillo) {
      const y = b.getContext('2d'); y.imageSmoothingQuality = 'high';
      y.clearRect(0, 0, b.width, b.height); y.drawImage(previa, 0, 0, b.width, b.height); previa = b;
    }
    // ceja: hebras muy finas
    const c = [[-.46, -.36], [-.22, -.5], [.2, -.565], [.63, -.35]].map(q => this.P(...q)), alto = this.ancho * .05;
    x.fillStyle = 'rgba(214,194,168,.5)'; x.beginPath();
    for (let i = 0; i < 330; i++) {
      const t = i / 329, nace = suave(limitar(this.crece * 1.7 - t * .7, 0, 1));
      if (nace <= 0) continue;
      const u = Math.min(t, .985), [a, b] = punto(c, u), [a2, b2] = punto(c, u + .012), tang = Math.atan2(b2 - b, a2 - a);
      const ancho = alto * (t < .6 ? .75 + .4 * t : 1 - (t - .6) / .4 * .9), fila = azar(i + 300) - .5, sube = (1 - t) * .95 + .12;
      pelo(x, a, b + fila * ancho, tang - sube * (fila > 0 ? 1 : .3), alto * (1.05 - t * .4) * nace, sube * .55, .95 * this.e);
    }
    x.fill();
  }
  pintar() {
    if (!this.w || !this.h) return;
    const x = this.canvas.getContext('2d'), {ancho, e, r, d} = this, {sup, inf} = this.parpados();
    x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, this.w, this.h);
    if (this.sucio) { this.pintarPelos(sup); this.sucio = false; }

    // halo cálido detrás del ojo
    const [hx, hy] = this.P(.02, -.06), halo = x.createRadialGradient(hx, hy, 0, hx, hy, ancho * .72);
    halo.addColorStop(0, 'rgba(168,130,92,.30)'); halo.addColorStop(.45, 'rgba(110,82,58,.13)'); halo.addColorStop(1, 'rgba(60,44,32,0)');
    x.fillStyle = halo; x.fillRect(0, 0, this.w, this.h);

    // relieve del párpado en curvas de nivel
    x.lineWidth = Math.max(.6, .8 * e);
    for (let k = 1; k <= 6; k++) {
      x.strokeStyle = `rgba(230,214,190,${.3 * Math.pow(1 - k / 7.5, 1.4) * this.crece})`;
      x.beginPath(); curvaEn(x, [this.P(-.5 - k * .006, .045 - k * .018), this.P(-.31, -.14 - k * .03), this.P(.14, -.237 - k * .033), this.P(.51 + k * .012, -.1 - k * .024)]); x.stroke();
      if (k < 5) { x.beginPath(); curvaEn(x, [this.P(-.47 + k * .015, .085 + k * .012), this.P(-.24, .175 + k * .028), this.P(.2, .165 + k * .028), this.P(.5 - k * .012, -.055 + k * .02)]); x.stroke(); }
    }

    // globo ocular e iris, recortados por los párpados
    x.save(); x.beginPath(); curvaEn(x, sup); x.bezierCurveTo(...inf[2], ...inf[1], ...inf[0]); x.closePath(); x.clip();
    const mx = limitar(this.mira[0], -1, 1) * ancho * .045, my = limitar(this.mira[1], -1, 1) * ancho * .018;
    const [ix, iy] = [this.cx + ancho * .012 + mx, this.cy - ancho * .034 + my];
    const globo = x.createRadialGradient(ix, iy, r * .8, ix, iy, ancho * .46);
    globo.addColorStop(0, '#A89782'); globo.addColorStop(.3, '#65574A'); globo.addColorStop(.72, '#211A15'); globo.addColorStop(1, '#0F0B09');
    x.fillStyle = globo; x.fillRect(0, 0, this.w, this.h);
    const lado = this.iris.width / d; x.drawImage(this.iris, ix - lado / 2, iy - lado / 2, lado, lado);
    x.strokeStyle = 'rgba(250,236,214,.55)'; x.lineWidth = .8 * e; x.setLineDash([r * .02, r * .05]);
    x.lineDashOffset = -this.tiempo * r * .05; x.beginPath(); x.arc(ix, iy, r * .66, 0, 6.2832); x.stroke(); x.setLineDash([]);
    x.strokeStyle = 'rgba(250,236,214,.75)'; x.lineWidth = 1 * e; x.beginPath(); x.arc(ix, iy, r * .435, 0, 6.2832); x.stroke();
    // reflejo de la lámpara de arco del salón
    x.lineCap = 'round'; x.strokeStyle = 'rgba(255,252,246,.25)'; x.lineWidth = r * .13; x.beginPath(); x.arc(ix - mx * .4, iy - my, r * .6, 3.75, 5.0); x.stroke();
    x.strokeStyle = 'rgba(255,253,249,.96)'; x.lineWidth = r * .05; x.beginPath(); x.arc(ix - mx * .4, iy - my, r * .6, 3.75, 5.0); x.stroke();
    // sombra que deja el párpado superior
    x.strokeStyle = 'rgba(8,6,5,.055)';
    for (let k = 1; k <= 22; k++) { x.lineWidth = ancho * .0062 * k; x.beginPath(); curvaEn(x, sup); x.stroke(); }
    x.restore();

    // línea de luz de los párpados
    x.lineCap = 'round';
    x.strokeStyle = 'rgba(230,214,190,.5)'; x.lineWidth = 1 * e; x.beginPath(); curvaEn(x, inf); x.stroke();
    x.strokeStyle = 'rgba(236,205,165,.16)'; x.lineWidth = 9 * e; x.beginPath(); curvaEn(x, sup); x.stroke();
    x.strokeStyle = '#F4E6D0'; x.lineWidth = 2.2 * e; x.beginPath(); curvaEn(x, sup); x.stroke();

    x.save(); x.globalCompositeOperation = 'lighter'; x.globalAlpha = .6; x.drawImage(this.brillo[5], 0, 0, this.w, this.h); x.restore();
    x.drawImage(this.pelos, 0, 0, this.w, this.h);
    if (this.mapa * this.abre > .02) this.pintarMapa(x, sup);
  }
  // Mapa de largos: así planifica el set una lashista, zona por zona
  pintarMapa(x, sup) {
    const e = this.e, alfa = this.mapa * Math.pow(this.abre, 6), zonas = 9, puntas = [], fuera = this.ancho * .0166 * this.set.largo + this.ancho * .03;
    const barrido = (this.tiempo * .16) % 1.5 - .25, tam = limitar(11.5 * e, 10, 16);
    x.font = `500 ${tam}px Urbanist, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
    for (let i = 0; i < zonas; i++) {
      const t = .06 + .88 * i / (zonas - 1), q = this.raiz(sup, t), foco = Math.exp(-Math.pow((t - barrido) * 7, 2));
      const a = q.ang + q.giro * .4, en = l => [q.p[0] + Math.cos(a) * l, q.p[1] + Math.sin(a) * l];
      const p = en(fuera), n = en(fuera + tam * 1.25); puntas.push(p);
      x.strokeStyle = `rgba(244,230,208,${(.16 + foco * .6) * alfa})`; x.lineWidth = .8;
      x.beginPath(); x.moveTo(...en(q.largo * .55)); x.lineTo(...p); x.stroke();
      x.fillStyle = `rgba(255,248,236,${(.62 + foco * .38) * alfa})`;
      x.beginPath(); x.arc(...p, 1.4 + foco * 1.6, 0, 7); x.fill();
      x.fillText(Math.max(6, Math.round(this.set.largo * this.set.perfil[Math.round(t * 60)])), ...n);
    }
    x.strokeStyle = `rgba(244,230,208,${.3 * alfa})`; x.lineWidth = .8; x.beginPath(); x.moveTo(...puntas[0]);
    for (let i = 1; i < zonas - 1; i++) x.quadraticCurveTo(...puntas[i], (puntas[i][0] + puntas[i + 1][0]) / 2, (puntas[i][1] + puntas[i + 1][1]) / 2);
    x.lineTo(...puntas[zonas - 1]); x.stroke();
  }
}
