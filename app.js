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

// ===== Set de pestañas =====
const GROSOR = {clasica: 2, hawaiano: 1.45, egipcio: 1.3, indiano: 1.2};
const APERTURA = {clasica: 0, hawaiano: .34, egipcio: .32, indiano: .32};
const armarSet = s => ({
  largo: s.largo, curva: CURVAS[s.curva], apertura: APERTURA[s.efecto], grosor: GROSOR[s.efecto],
  perfil: Array.from({length: 61}, (_, i) => perfil(s.diseno, i / 60)),
  fibra: Array.from({length: FIBRAS}, (_, k) => k < EFECTOS.find(e => e.id === s.efecto).fibras ? 1 : 0),
});

// ===== Portada: el ojo se abre, pestañea y sigue el cursor =====
const portada = $('.portada'), chico = () => innerWidth <= 900;
const ojo = new Ojo($('#ojo-portada'), (w, h) => chico()
  ? {ancho: Math.min(w * .7, h * .95), cx: w * .47, cy: h * .66}
  : {ancho: Math.min(w * .7, h * .92), cx: w * .47, cy: h * .6}, armarSet({efecto: 'hawaiano', diseno: 'gato', curva: 'CC', largo: 13}));
const meta = {mira: [0, 0], v: 0};
if (!quieto) {
  Object.assign(ojo, {abre: 0, crece: 0, mapa: 0});
  portada.addEventListener('pointermove', e => {
    const r = ojo.canvas.getBoundingClientRect();
    ojo.mano = [e.clientX - r.left, e.clientY - r.top];
    meta.mira = [(ojo.mano[0] - ojo.cx) / ojo.ancho * 1.6, (ojo.mano[1] - ojo.cy) / ojo.ancho * 1.6];
    meta.v = limitar(meta.v + e.movementX * .015, -.6, .6);
  });
}
// 1 abierto, 0 cerrado: apertura inicial y un pestañeo cada 6 segundos
function apertura(t) {
  if (t < 2.2) return suave(limitar((t - .5) / 1.5, 0, 1));
  const p = (t - 2.2) % 6 - 5.6;
  return p < 0 ? 1 : Math.abs(p / .2 - 1);
}

// ===== Ciclo de dibujo: solo pinta los ojos que están a la vista =====
const vistos = new Set(), vigia = new IntersectionObserver(es => es.forEach(e => { vistos[e.isIntersecting ? 'add' : 'delete'](e.target); pedir(); }));
let cuadro = 0, inicio = 0;
function pedir() { cuadro ||= requestAnimationFrame(animar); }
function animar(ms) {
  cuadro = 0; inicio ||= ms;
  const t = (ms - inicio) / 1000;
  if (vistos.has(ojo.canvas)) {
    if (!quieto) {
      const abre = apertura(t), crece = limitar((t - .2) / 1.9, 0, 1);
      meta.v *= .88; const f = ojo.fuerza + (meta.v - ojo.fuerza) * .15, fuerza = Math.abs(f) < .004 ? 0 : f;
      if (abre !== ojo.abre || crece !== ojo.crece || fuerza !== ojo.fuerza) ojo.sucio = true;
      Object.assign(ojo, {abre, crece, fuerza, tiempo: t, mapa: limitar((t - 2) / 1.2, 0, 1), mira: ojo.mira.map((v, i) => v + (meta.mira[i] - v) * .07)});
    }
    ojo.pintar();
  }
  if (vistos.has(ojoSet.canvas)) { if (!quieto) ojoSet.tiempo = t; acercarSet(); ojoSet.pintar(); }
  if (!quieto && vistos.size) pedir();
}

// ===== Catálogo =====
$('#fotos').innerHTML = PESTANAS.map(p => `<li><a target="_blank" rel="noopener" href="${enlaceWa(`Hola Fabiana, me interesa ${p.nombre} (${pesos(p.valor)}). ¿Qué horas tienes disponibles?`)}">
  <span class="foto"><img src="img/${p.foto}.jpg" alt="Resultado de ${p.nombre}" loading="lazy"></span>
  <h3>${p.nombre}</h3><span class="precio"><b>${pesos(p.valor)}</b><span>Retoque ${pesos(p.retoque)}</span></span></a></li>`).join('');

// ===== Arma tu set =====
const eleccion = {efecto: 'hawaiano', diseno: 'gato', curva: 'CC', largo: 12};
const ojoSet = new Ojo($('#ojo-armar'), (w, h) => ({ancho: Math.min(w * .68, h * (chico() ? 1.12 : .95)), cx: w * .48, cy: h * (chico() ? .68 : .6)}), armarSet(eleccion));
let metaSet = ojoSet.set;
function acercarSet() {
  const s = ojoSet.set, paso = quieto ? 1 : .14;
  const ir = (a, b) => { const d = b - a; if (!d) return a; ojoSet.sucio = true; return Math.abs(d) < .004 ? b : a + d * paso; };
  ojoSet.set = Object.fromEntries(Object.entries(s).map(([k, v]) => [k, Array.isArray(v) ? v.map((n, i) => ir(n, metaSet[k][i])) : ir(v, metaSet[k])]));
}
const nombreEfecto = () => EFECTOS.find(e => e.id === eleccion.efecto).nombre;
function actualizarSet() {
  $('#largo-valor').textContent = `${eleccion.largo} mm`;
  $('#resumen').textContent = `${nombreEfecto()}, diseño ${DISENOS[eleccion.diseno]}, curva ${eleccion.curva}, ${eleccion.largo} mm. ${pesos(precio(eleccion.efecto).valor)}`;
  const a = $('#enviar-set');
  a.href = enlaceWa(`Hola Fabiana, me gustaría este set de pestañas: ${nombreEfecto()}, diseño ${DISENOS[eleccion.diseno]}, curva ${eleccion.curva}, largo máximo ${eleccion.largo} mm. ¿Me sirve para mi ojo y qué horas tienes?`);
  a.target = '_blank'; a.rel = 'noopener';
  metaSet = armarSet(eleccion); pedir();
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

// El botón flotante se esconde donde estorba: en la portada y en el formulario
const tapa = new Set(), cuida = new IntersectionObserver(es => {
  es.forEach(e => tapa[e.isIntersecting ? 'add' : 'delete'](e.target));
  $('.flotante').classList.toggle('oculta', tapa.size > 0);
});
[$('.portada .boton'), resena].forEach(e => cuida.observe(e));

// ===== Arranque =====
actualizarSet();
[ojo, ojoSet].forEach(o => vigia.observe(o.canvas));
const medidor = new ResizeObserver(() => { [ojo, ojoSet].forEach(o => (o.canvas.clientWidth !== o.w || o.canvas.clientHeight !== o.h) && o.medir()); pedir(); });
[ojo, ojoSet].forEach(o => medidor.observe(o.canvas));
document.fonts?.ready.then(pedir);
