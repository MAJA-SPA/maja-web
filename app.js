// ===== Datos por reemplazar con los reales de Fabiana =====
const WHATSAPP = '56956097092';      // tomado de su catálogo, por confirmar
const DIRECCION_MAPS = 'Iquique, Chile';
const PESTANAS = [
  {foto:'clasica', nombre:'Técnica clásica', valor:28000, retoque:20000},
  {foto:'rimel', nombre:'Efecto rímel', valor:33000, retoque:23000},
  {foto:'hawaiano', nombre:'Volumen hawaiano 3D', valor:35000, retoque:25000},
  {foto:'egipcio', nombre:'Volumen egipcio 4D', valor:37000, retoque:27000},
  {foto:'indiano', nombre:'Volumen indiano 5D', valor:37000, retoque:27000},
  {foto:'kimk', nombre:'Kim K', valor:38000, retoque:30000},
  {foto:'russian', nombre:'Russian tech', valor:40000, retoque:30000},
  {foto:'foxy', nombre:'Foxy eyes', valor:40000, retoque:30000},
  {foto:'spire', nombre:'Spire lashes', valor:40000, retoque:30000},
];
// Técnicas que se pueden probar en el dibujo (fibras = pelos por abanico)
const EFECTOS = [
  {id:'clasica', nombre:'Clásica', fibras:1}, {id:'hawaiano', nombre:'Hawaiano 3D', fibras:3},
  {id:'egipcio', nombre:'Egipcio 4D', fibras:4}, {id:'indiano', nombre:'Indiano 5D', fibras:5},
];
const pesos = n => '$' + n.toLocaleString('es-CL');
const precio = id => PESTANAS.find(p => p.foto === id);
const DISENOS = {natural:'Natural', muneca:'Muñeca', gato:'Cat eye'};
const CURVAS = {C:.95, CC:1.25, D:1.6};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const enlaceWa = t => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`;

$$('[data-wa]').forEach(a => { a.href = enlaceWa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });
$('#maps').href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(DIRECCION_MAPS)}`;

// ===== Dibujo de pestañas =====
const NEGRO = '#15110E', FIBRAS = 5;
const azar = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const limitar = (v, a, b) => Math.max(a, Math.min(b, v));
const suave = t => 1 - Math.pow(1 - t, 3);

function lienzo(c) {
  const w = c.clientWidth, h = c.clientHeight, d = Math.min(devicePixelRatio || 1, 2);
  if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); }
  const x = c.getContext('2d');
  x.setTransform(d, 0, 0, d, 0, 0);
  x.clearRect(0, 0, w, h);
  return {x, w, h};
}
const punto = (p, t) => { const u = 1 - t; return [0, 1].map(i => u*u*u*p[0][i] + 3*u*u*t*p[1][i] + 3*u*t*t*p[2][i] + t*t*t*p[3][i]); };

// Un pelo que se afina hacia la punta y gira a lo largo de su recorrido
function pelo(x, px, py, ang, largo, giro, grosor) {
  const n = 9, izq = [], der = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = ang + giro * Math.pow(t, 1.25), g = grosor * Math.pow(1 - t, .75) / 2;
    izq.push([px - Math.sin(a) * g, py + Math.cos(a) * g]);
    der.push([px + Math.sin(a) * g, py - Math.cos(a) * g]);
    px += Math.cos(a) * largo / n; py += Math.sin(a) * largo / n;
  }
  x.moveTo(...izq[0]);
  izq.forEach(p => x.lineTo(...p));
  der.reverse().forEach(p => x.lineTo(...p));
}

// Cuántas fibras lleva cada abanico según la técnica
const fibra = (efecto, k) => k < EFECTOS.find(e => e.id === efecto).fibras ? 1 : 0;
const GROSOR = {clasica: 1.25, hawaiano: .9, egipcio: .8, indiano: .72};
const APERTURA = {clasica: 0, hawaiano: .4, egipcio: .36, indiano: .34};
function perfil(diseno, t) {
  const extremos = Math.min(1, .45 + t * 5, .55 + (1 - t) * 7);
  const base = diseno === 'muneca' ? .62 + .42 * Math.pow(Math.sin(Math.PI * t), 1.5)
    : diseno === 'gato' ? .46 + .62 * Math.pow(t, 1.3) : .68 + .27 * Math.sin(Math.PI * Math.pow(t, 1.2));
  return base * extremos;
}

function pestanas(x, o) {
  x.fillStyle = NEGRO; x.beginPath();
  for (let i = 0; i < o.n; i++) {
    const t = .02 + .96 * i / (o.n - 1), [px, py] = punto(o.linea, t);
    const nace = suave(limitar(o.crece * 1.6 - t * .6, 0, 1));
    if (nace <= 0) continue;
    const lado = t - .3, r = azar(i) - .5;
    const largo = o.largo * o.perfil(t) * (1 + r * .12) * nace;
    const peina = o.peina ? o.peina(px, py) : 0;
    // cerrado: caen y levantan la punta. abierto: salen hacia afuera y suben
    const ang = (o.cerrado ? Math.PI/2 - lado * 1.25 : -Math.PI/2 + limitar(lado * 2.1, -.9, 1.25)) + r * .08 + peina * .5;
    const giro = (o.cerrado ? -limitar(lado * 2.6 + .1, -1, 1) * .62 : -limitar(lado * 2.4, -.8, 1) * .62) * o.curva + peina;
    for (let k = 0; k < FIBRAS; k++) {
      const f = o.fibra(i, k);
      if (f < .03) continue;
      const abre = k === 0 ? 0 : (k % 2 ? 1 : -1) * Math.ceil(k / 2) / 4;
      pelo(x, px, py, ang + abre * o.apertura, largo * (1 - Math.abs(abre) * .1) * f, giro, o.grosor * o.escala * (.4 + .6 * f));
    }
  }
  x.fill();
}

function trazo(x, p, grosor, color) {
  x.strokeStyle = color; x.lineWidth = grosor; x.lineCap = 'round';
  x.beginPath(); x.moveTo(...p[0]); x.bezierCurveTo(...p[1], ...p[2], ...p[3]); x.stroke();
}

function ceja(x, p, alto, escala, crece = 1) {
  x.fillStyle = 'rgba(33,24,18,.86)'; x.beginPath();
  const n = 430;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), nace = suave(limitar(crece * 1.7 - t * .7, 0, 1));
    if (nace <= 0) continue;
    const [a, b] = punto(p, t), [c, d] = punto(p, Math.min(1, t + .01));
    const tang = t > .985 ? -0 + Math.atan2(p[3][1]-p[2][1], p[3][0]-p[2][0]) : Math.atan2(d - b, c - a);
    const ancho = alto * (t < .6 ? .8 + .2 * t / .6 : 1 - (t - .6) / .4 * .88) * (t < .05 ? .7 + t * 6 : 1);
    const r = azar(i + 300), fila = r - .5;
    const sube = (1 - t) * 1.05 + .16;
    pelo(x, a, b + fila * ancho, tang - sube * (fila > 0 ? 1 : .35) , alto * (.95 - t * .35) * nace, sube * .5, 1.15 * escala);
  }
  x.fill();
}

// Ojo cerrado: portada y miniaturas
function ojoCerrado(c, o) {
  const {x, w, h} = lienzo(c);
  if (!w || !h) return;
  const ancho = Math.min(w * o.ancho, h * o.razon), cx = w * o.cx, cy = h * o.cy, e = ancho / 420;
  const P = (a, b) => [cx + a * ancho, cy + b * ancho];
  const linea = [P(-.5, -.03), P(-.26, .13), P(.18, .15), P(.5, -.06)];
  // volumen del párpado
  const luz = x.createRadialGradient(cx, cy - ancho * .04, ancho * .04, cx, cy - ancho * .04, ancho * .5);
  luz.addColorStop(0, 'rgba(255,250,242,.55)'); luz.addColorStop(1, 'rgba(255,250,242,0)');
  x.fillStyle = luz; x.fillRect(0, 0, w, h);
  trazo(x, [P(-.47, -.12), P(-.24, -.2), P(.2, -.2), P(.47, -.13)], 1.4 * e, 'rgba(90,66,46,.42)');
  if (o.ceja) ceja(x, [P(-.52, -.4), P(-.24, -.53), P(.2, -.58), P(.6, -.33)], ancho * .062, e, o.crece);
  trazo(x, linea, (3.4) * e, NEGRO);
  pestanas(x, {linea, cerrado: true, n: 58, largo: ancho * .215, perfil: t => perfil(o.diseno || 'gato', t), curva: 1.15,
    fibra: (i, k) => fibra(o.efecto, k), apertura: APERTURA[o.efecto], grosor: GROSOR[o.efecto] * 1.5, escala: e, crece: o.crece, peina: o.peina});
}

// Ojo abierto: armador
function ojoAbierto(c, s) {
  const {x, w, h} = lienzo(c);
  if (!w || !h) return;
  const ancho = Math.min(w * .66, h * .92), cx = w * .48, cy = h * .56, e = ancho / 420;
  const P = (a, b) => [cx + a * ancho, cy + b * ancho];
  const sup = [P(-.5, .07), P(-.3, -.23), P(.2, -.27), P(.5, -.03)];
  const inf = [P(.5, -.03), P(.28, .17), P(-.2, .2), P(-.5, .07)];
  const forma = () => { x.beginPath(); x.moveTo(...sup[0]); x.bezierCurveTo(...sup[1], ...sup[2], ...sup[3]); x.bezierCurveTo(...inf[1], ...inf[2], ...inf[3]); x.closePath(); };
  x.save(); forma(); x.fillStyle = '#FBF8F3'; x.fill(); x.clip();
  const [ix, iy] = P(.02, -.045), r = ancho * .152;
  const iris = x.createRadialGradient(ix, iy + r * .3, r * .2, ix, iy, r);
  iris.addColorStop(0, '#8A6A4C'); iris.addColorStop(.75, '#54402F'); iris.addColorStop(1, '#1E1612');
  x.fillStyle = iris; x.beginPath(); x.arc(ix, iy, r, 0, 7); x.fill();
  x.strokeStyle = 'rgba(230,200,165,.2)'; x.lineWidth = .8 * e; x.beginPath();
  for (let i = 0; i < 60; i++) { const a = i / 60 * 6.283, q = .5 + azar(i) * .12; x.moveTo(ix + Math.cos(a) * r * q, iy + Math.sin(a) * r * q); x.lineTo(ix + Math.cos(a) * r * .9, iy + Math.sin(a) * r * .9); }
  x.stroke();
  x.fillStyle = '#0D0A08'; x.beginPath(); x.arc(ix, iy, r * .42, 0, 7); x.fill();
  x.fillStyle = 'rgba(255,255,255,.92)'; x.beginPath(); x.arc(ix - r * .34, iy - r * .3, r * .13, 0, 7); x.fill();
  const sombra = x.createLinearGradient(0, cy - ancho * .2, 0, cy - ancho * .02);
  sombra.addColorStop(0, 'rgba(40,26,16,.5)'); sombra.addColorStop(1, 'rgba(40,26,16,0)');
  x.fillStyle = sombra; x.fillRect(0, 0, w, h);
  x.restore();
  trazo(x, inf, 1.3 * e, 'rgba(70,50,36,.6)');
  trazo(x, [P(-.47, -.05), P(-.28, -.3), P(.22, -.35), P(.52, -.12)], 1.4 * e, 'rgba(90,66,46,.5)');
  ceja(x, [P(-.55, -.4), P(-.26, -.56), P(.2, -.6), P(.62, -.36)], ancho * .062, e);
  trazo(x, sup, 3.6 * e, NEGRO);
  pestanas(x, {linea: sup, n: 54, largo: ancho * .0168 * s.largo, perfil: t => s.perfil[Math.round(t * 60)], curva: s.curva,
    fibra: (i, k) => s.fibra[i * FIBRAS + k], apertura: s.apertura, grosor: s.grosor * 1.45, escala: e, crece: s.crece});
  // pestañas inferiores naturales
  x.fillStyle = 'rgba(21,17,14,.6)'; x.beginPath();
  for (let i = 0; i < 26; i++) { const t = .06 + i / 25 * .72, [a, b] = punto(inf, t); pelo(x, a, b, Math.PI/2 + (t - .62) * 1.5, ancho * .035 * (.8 + azar(i) * .4), (t - .62) * -.8, .9 * e); }
  x.fill();
}

// ===== Portada: crecen al entrar y se peinan con el cursor =====
const portada = $('#ojo-portada'), mano = {x: 0, y: 0, v: 0, fuerza: 0};
let crece = quieto ? 1 : 0, cuadro = 0, inicio = 0;
function pintarPortada() {
  const chico = innerWidth <= 900;
  ojoCerrado(portada, {efecto: 'indiano', ceja: true, ancho: chico ? .76 : .78, razon: chico ? 1.1 : .92, cx: chico ? .48 : .5, cy: chico ? .68 : .6, crece,
    peina: Math.abs(mano.fuerza) < .004 ? null : (a, b) => { const d = Math.hypot(a - mano.x, b + 40 - mano.y); return -mano.fuerza * Math.exp(-d * d / 16000); }});
}
function animar(t) {
  cuadro = 0; inicio ||= t;
  crece = quieto ? 1 : Math.min(1, (t - inicio) / 1700);
  mano.v *= .86; mano.fuerza += (mano.v - mano.fuerza) * .16;
  pintarPortada();
  if (crece < 1 || Math.abs(mano.fuerza) > .004 || Math.abs(mano.v) > .004) pedir();
}
function pedir() { cuadro ||= requestAnimationFrame(animar); }
if (!quieto) portada.parentElement.addEventListener('pointermove', e => {
  const r = portada.getBoundingClientRect();
  mano.x = e.clientX - r.left; mano.y = e.clientY - r.top;
  mano.v = limitar(mano.v + e.movementX * .02, -.8, .8); pedir();
});

// ===== Catálogo =====
$('#fotos').innerHTML = PESTANAS.map(p => `<li><a target="_blank" rel="noopener" href="${enlaceWa(`Hola Fabiana, me interesa ${p.nombre} (${pesos(p.valor)}). ¿Qué horas tienes disponibles?`)}">
  <span class="foto"><img src="img/${p.foto}.jpg" alt="Resultado de ${p.nombre}" loading="lazy"></span>
  <h3>${p.nombre}</h3><span class="precio"><b>${pesos(p.valor)}</b><span>Retoque ${pesos(p.retoque)}</span></span></a></li>`).join('');

// ===== Arma tu set =====
const eleccion = {efecto: 'hawaiano', diseno: 'gato', curva: 'CC', largo: 12};
const meta = () => ({
  largo: eleccion.largo, curva: CURVAS[eleccion.curva], apertura: APERTURA[eleccion.efecto], grosor: GROSOR[eleccion.efecto],
  perfil: Array.from({length: 61}, (_, i) => perfil(eleccion.diseno, i / 60)),
  fibra: Array.from({length: 54 * FIBRAS}, (_, i) => fibra(eleccion.efecto, i % FIBRAS)),
});
let actual = {...meta(), crece: 1}, cuadroSet = 0;
const ojoSet = $('#ojo-armar');
function animarSet() {
  cuadroSet = 0;
  const m = meta(), paso = quieto ? 1 : .16; let falta = 0;
  const acercar = (a, b) => { const d = b - a; if (Math.abs(d) < .004) return b; falta = 1; return a + d * paso; };
  for (const k of ['largo', 'curva', 'apertura', 'grosor']) actual[k] = acercar(actual[k], m[k]);
  for (const k of ['perfil', 'fibra']) actual[k] = actual[k].map((v, i) => acercar(v, m[k][i]));
  ojoAbierto(ojoSet, actual);
  if (falta) cuadroSet = requestAnimationFrame(animarSet);
}
const nombreEfecto = () => EFECTOS.find(e => e.id === eleccion.efecto).nombre;
function actualizarSet() {
  $('#largo-valor').textContent = `${eleccion.largo} mm`;
  $('#resumen').textContent = `${nombreEfecto()}, diseño ${DISENOS[eleccion.diseno]}, curva ${eleccion.curva}, ${eleccion.largo} mm. ${pesos(precio(eleccion.efecto).valor)}`;
  const a = $('#enviar-set');
  a.href = enlaceWa(`Hola Fabiana, me gustaría este set de pestañas: ${nombreEfecto()}, diseño ${DISENOS[eleccion.diseno]}, curva ${eleccion.curva}, largo máximo ${eleccion.largo} mm. ¿Me sirve para mi ojo y qué horas tienes?`);
  a.target = '_blank'; a.rel = 'noopener';
  cuadroSet ||= requestAnimationFrame(animarSet);
}
const grupos = {efecto: EFECTOS.map(e => [e.id, e.nombre]), diseno: Object.entries(DISENOS), curva: Object.keys(CURVAS).map(c => [c, c])};
for (const [g, lista] of Object.entries(grupos))
  $(`[data-grupo=${g}]`).innerHTML = lista.map(([v, n]) => `<label><input type="radio" name="${g}" value="${v}" ${eleccion[g] === v ? 'checked' : ''}><span>${n}</span></label>`).join('');
$('#form-armar').addEventListener('input', e => { const {name, id, value} = e.target; if (id === 'largo') eleccion.largo = +value; else eleccion[name] = value; actualizarSet(); });
$('#form-armar').addEventListener('submit', e => e.preventDefault());

// ===== Menú, trayectoria y reseñas =====
const menu = $('#menu'), abre = $('.abre-menu');
const ponerMenu = v => { menu.classList.toggle('abierto', v); abre.setAttribute('aria-expanded', v); abre.textContent = v ? 'Cerrar' : 'Menú'; };
abre.addEventListener('click', () => ponerMenu(!menu.classList.contains('abierto')));
menu.addEventListener('click', e => e.target.closest('a') && ponerMenu(false));
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('abierto')) { ponerMenu(false); abre.focus(); } });

$$('.filtros button').forEach(b => b.addEventListener('click', () => {
  $$('.filtros button').forEach(o => o.setAttribute('aria-pressed', o === b));
  $$('.hitos li').forEach(li => li.hidden = b.dataset.f !== 'todo' && li.dataset.t !== b.dataset.f);
}));

$('#estrellas').innerHTML = [1, 2, 3, 4, 5].map(n => `<label class="si"><input type="radio" name="nota" value="${n}" aria-label="${n} de 5" ${n === 5 ? 'checked' : ''}>★</label>`).join('');
const resena = $('#form-resena');
resena.addEventListener('input', () => {
  const d = new FormData(resena), n = +d.get('nota');
  $$('#estrellas label').forEach((l, i) => l.classList.toggle('si', i < n));
  $('#v-nota').textContent = '★'.repeat(n) + '☆'.repeat(5 - n);
  $('#v-texto').textContent = d.get('texto') || 'Escribe en el formulario y tu reseña aparece aquí.';
  $('#v-nombre').textContent = d.get('nombre') || 'Tu nombre';
  $('#v-serv').textContent = d.get('servicio');
});
resena.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(resena);
  open(enlaceWa(`Hola Fabiana, te dejo mi reseña para la página.\n${d.get('nota')} de 5 estrellas, ${d.get('servicio')}\n"${d.get('texto')}"\n${d.get('nombre')}`), '_blank', 'noopener');
});

// El botón flotante aparece al pasar la portada
new IntersectionObserver(([e]) => $('.flotante').classList.toggle('oculta', e.isIntersecting)).observe($('.portada .boton'));

// ===== Arranque =====
actualizarSet(); pedir();
addEventListener('resize', () => { pintarPortada(); ojoAbierto(ojoSet, actual); });
