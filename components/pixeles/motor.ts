/* Motor WebGL2 propio y chico para la portada: dibuja miles de cubos instanciados que se
   reordenan de un modelo a otro. Toda la animación corre en la tarjeta gráfica. */
import { CORREA, MOLINO, PANTALLA, azar, celular, faena, tienda } from "./modelos";

const VERT = `#version 300 es
precision highp float;
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNor;
layout(location=2) in vec4 a0;
layout(location=3) in vec4 a1;
layout(location=4) in vec4 a2;
layout(location=5) in vec4 c0;
layout(location=6) in vec4 c1;
layout(location=7) in vec4 c2;
layout(location=8) in vec2 aX; // azar, tipo
uniform mat4 uVP;
uniform vec2 uDes, uMouse;
uniform float uP, uIn, uT, uAsp, uRot, uFoco;
out vec3 vCol;
out float vNiebla;

vec3 h3(float n){ return fract(sin(vec3(n*127.1,n*311.7,n*74.7))*43758.5453); }
float ease(float t){ return t<.5 ? 4.*t*t*t : 1.-pow(-2.*t+2.,3.)/2.; }
mat3 giro(vec3 e,float a){ float c=cos(a),s=sin(a); vec3 t=(1.-c)*e;
  return mat3(t.x*e.x+c,t.x*e.y+s*e.z,t.x*e.z-s*e.y, t.x*e.y-s*e.z,t.y*e.y+c,t.y*e.z+s*e.x, t.x*e.z+s*e.y,t.y*e.z-s*e.x,t.z*e.z+c); }

void main(){
  float az=aX.x; int tipo=int(aX.y+.5);
  vec3 d=h3(az+.13)-.5;
  vec3 pA=a0.xyz; float sA=a0.w; mat3 rA=mat3(1.);
  if(tipo==1){ rA=giro(vec3(1.,0.,0.),uT*.55); vec3 e=vec3(0.,${MOLINO.y.toFixed(1)},${MOLINO.z.toFixed(1)}); pA=vec3(pA.x,0.,0.)+e+rA*(vec3(0.,pA.y,pA.z)-e); }
  else if(tipo==2){ float k=fract(pA.x+uT*.07); pA=mix(vec3(${CORREA.desde.join(",")}),vec3(${CORREA.hasta.map((n) => n.toFixed(1)).join(",")}),k)+vec3(0.,pA.y,pA.z); sA*=smoothstep(0.,.04,k)*(1.-smoothstep(.97,1.,k)); }
  else if(tipo==3){ float k=fract(uT*.028+.12); pA.x+=k*96.; pA.y+=abs(sin(uT*5.))*.12; sA*=smoothstep(0.,.05,k)*(1.-smoothstep(.93,1.,k)); }

  // Dos cambios encadenados: faena a tienda y tienda a celular. Cada cubo parte a su propio ritmo.
  float t1=ease(clamp(uP*1.7-az*.7,0.,1.));
  float t2=ease(clamp((uP-1.)*1.7-az*.7,0.,1.));
  vec3 p=mix(mix(pA,a1.xyz,t1),a2.xyz,t2);
  float s=mix(mix(sA,a1.w,t1),a2.w,t2);
  vec4 col=mix(mix(c0,c1,t1),c2,t2);
  float vuelo=sin(t1*3.14159)+sin(t2*3.14159);
  p+=(d*vec3(46.,34.,40.)+vec3(0.,9.,8.))*vuelo;
  s=max(s,vuelo*.55*step(.25,az));

  // Al cargar, los píxeles llegan sueltos y se ordenan.
  float e=1.-pow(1.-clamp(uIn*1.8-az*.8,0.,1.),4.);
  p=mix(vec3(d.x*190.,d.y*110.+30.,d.z*150.),p,e);
  float suelto=(1.-e)+vuelo;
  mat3 rot=giro(normalize(d+.01),suelto*4.5);
  if(tipo==1) rot=rot*(t1<.5?rA:mat3(1.));
  s*=mix(.7,1.,e);

  // Linterna: el mouse ilumina y levanta los cubos cercanos.
  float cr=cos(uRot),sr=sin(uRot);
  vec3 q=vec3(cr*p.x+sr*p.z,p.y,-sr*p.x+cr*p.z);
  vec4 cc=uVP*vec4(q,1.);
  vec2 n=cc.xy/cc.w+uDes;
  float m=length((n-uMouse)*vec2(uAsp,1.));
  float g=exp(-m*m*16.)*uFoco;
  p.y+=g*1.1*(1.-t2);

  vec3 w=p+rot*(aPos*s);
  q=vec3(cr*w.x+sr*w.z,w.y,-sr*w.x+cr*w.z);
  gl_Position=uVP*vec4(q,1.);
  gl_Position.xy+=uDes*gl_Position.w;

  vec3 N=rot*aNor;
  float dif=max(0.,dot(N,normalize(vec3(-.62,.86,.5))));
  float emi=step(.97,col.a);
  float som=mix(min(col.a/.9,1.),1.,min(1.,suelto));
  vec3 amb=mix(vec3(.20,.17,.36),vec3(.36,.38,.62),N.y*.5+.5);
  vec3 lit=col.rgb*(amb*mix(.6,1.,som)+vec3(1.,.95,1.)*dif*som*.95);
  lit+=vec3(.49,.36,1.)*max(0.,dot(N,vec3(.8,.1,-.2)))*.14;
  vCol=mix(lit,col.rgb*1.05,emi*.9);
  vCol+=vec3(.24,.9,.96)*g*(.22+.5*max(0.,N.y));
  vNiebla=smoothstep(.0,1.,clamp((-q.z-6.)/62.,0.,1.))*(1.-t1)*.6;
}`;

const FRAG = `#version 300 es
precision mediump float;
in vec3 vCol; in float vNiebla; out vec4 o;
void main(){ o=vec4(mix(vCol,vec3(.063,.055,.14),vNiebla),1.); }`;

type Mat = Float32Array;
function mul(a: Mat, b: Mat) {
  const r = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let f = 0; f < 4; f++) for (let k = 0; k < 4; k++) r[c * 4 + f] += a[k * 4 + f] * b[c * 4 + k];
  return r;
}

/** Encuadre de cada estado: giro del modelo, altura del objetivo, inclinación y alto visible. */
const TOMAS = [
  { rot: -0.52, y: 11, inc: 0.4, ancho: 104, alto: 62 },
  { rot: 0.5, y: 14, inc: 0.24, ancho: 72, alto: 56 },
  { rot: 0, y: 34, inc: 0, ancho: 40, alto: 84 },
];
const FOV = 0.42;
const suave = (t: number) => t * t * (3 - 2 * t);

export type Marco = { p: number; entrada: number; t: number; mouse: [number, number]; foco: number };
export type Encuadre = { dx: number; dy: number; fx: number; fy: number };

export function crearMotor(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true, powerPreference: "high-performance" });
  if (!gl) return null;

  const sh = (tipo: number, src: string) => {
    const s = gl.createShader(tipo)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? "programa");
  gl.useProgram(prog);
  const u = (n: string) => gl.getUniformLocation(prog, n);
  const U = { vp: u("uVP"), des: u("uDes"), mouse: u("uMouse"), p: u("uP"), in: u("uIn"), t: u("uT"), asp: u("uAsp"), rot: u("uRot"), foco: u("uFoco") };

  // Cubo: 6 caras con su normal.
  const geo: number[] = [];
  for (let eje = 0; eje < 3; eje++) for (const lado of [-0.5, 0.5]) {
    const a = (eje + 1) % 3, b = (eje + 2) % 3;
    const vs = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]];
    if (lado < 0) vs.reverse();
    for (const [i, j] of vs) {
      const p = [0, 0, 0], n = [0, 0, 0];
      p[eje] = lado; p[a] = i / 2; p[b] = j / 2; n[eje] = lado * 2;
      geo.push(...p, ...n);
    }
  }

  // Los tres modelos se ordenan de izquierda a derecha para que cada cubo viaje con sentido.
  const r = azar(3);
  const modelos = [faena(), tienda(), celular()].map((m) => m.map((q) => ({ q, k: (q.tipo === 2 ? -18 : q.x) + r() * 22 })).sort((a, b) => a.k - b.k).map((x) => x.q));
  const N = Math.max(...modelos.map((m) => m.length));
  const F = 14, buf = new Float32Array(N * F), col = new Uint8Array(N * 12);
  modelos.forEach((m, e) => {
    let previo = -1;
    for (let i = 0; i < N; i++) {
      const j = Math.floor((i * m.length) / N);
      const q = m[j];
      buf.set([q.x, q.y, q.z, j === previo ? 0 : q.s], i * F + e * 4);
      col.set([q.c[0], q.c[1], q.c[2], q.luz ? 255 : Math.round(q.sombra * 228)], i * 12 + e * 4);
      if (e === 0) { buf[i * F + 12] = r(); buf[i * F + 13] = q.tipo; }
      previo = j;
    }
  });

  gl.bindVertexArray(gl.createVertexArray());
  const attr = (datos: ArrayBufferView, paso: number, defs: [number, number, number, boolean][], inst: boolean) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, datos as BufferSource, gl.STATIC_DRAW);
    for (const [loc, n, off, bytes] of defs) {
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, n, bytes ? gl.UNSIGNED_BYTE : gl.FLOAT, bytes, paso, off);
      if (inst) gl.vertexAttribDivisor(loc, 1);
    }
  };
  attr(new Float32Array(geo), 24, [[0, 3, 0, false], [1, 3, 12, false]], false);
  attr(buf, F * 4, [[2, 4, 0, false], [3, 4, 16, false], [4, 4, 32, false], [8, 2, 48, false]], true);
  attr(col, 12, [[5, 4, 0, true], [6, 4, 4, true], [7, 4, 8, true]], true);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.clearColor(0, 0, 0, 0);

  let vp: Mat = new Float32Array(16);
  let rot = 0;
  let des: [number, number] = [0, 0];

  function dibujar(m: Marco, enc: Encuadre) {
    const W = canvas.width, H = canvas.height, asp = W / H;
    const i = Math.min(1, Math.floor(m.p)), f = suave(Math.min(1, m.p - i));
    const mix = (k: keyof (typeof TOMAS)[number]) => TOMAS[i][k] + (TOMAS[i + 1][k] - TOMAS[i][k]) * f;
    const libre = 1 - suave(Math.max(0, Math.min(1, m.p - 1)));
    rot = mix("rot") + (m.mouse[0] * 0.07 * m.foco + Math.sin(m.t * 0.16) * 0.05) * libre;
    const inc = mix("inc") - m.mouse[1] * 0.03 * m.foco * libre;
    // Distancia para que el modelo entre en la zona libre (fx, fy = fracción de la pantalla).
    const tan = Math.tan(FOV / 2);
    const dist = Math.max(mix("alto") / (2 * tan * enc.fy), mix("ancho") / (2 * tan * asp * enc.fx));
    const g = 1 / tan, cerca = 10, lejos = 900;
    const P = new Float32Array([g / asp, 0, 0, 0, 0, g, 0, 0, 0, 0, (lejos + cerca) / (cerca - lejos), -1, 0, 0, (2 * lejos * cerca) / (cerca - lejos), 0]);
    const c = Math.cos(inc), s = Math.sin(inc), y = mix("y");
    const V = new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, -y * c, -y * s - dist, 1]);
    vp = mul(P, V);
    des = [enc.dx, enc.dy];

    gl!.viewport(0, 0, W, H);
    gl!.clear(gl!.COLOR_BUFFER_BIT | gl!.DEPTH_BUFFER_BIT);
    gl!.uniformMatrix4fv(U.vp, false, vp);
    gl!.uniform2f(U.des, des[0], des[1]);
    gl!.uniform2f(U.mouse, m.mouse[0], m.mouse[1]);
    gl!.uniform1f(U.p, m.p);
    gl!.uniform1f(U.in, m.entrada);
    gl!.uniform1f(U.t, m.t);
    gl!.uniform1f(U.asp, asp);
    gl!.uniform1f(U.rot, rot);
    gl!.uniform1f(U.foco, m.foco);
    gl!.drawArraysInstanced(gl!.TRIANGLES, 0, 36, N);
  }

  /** Lleva un punto del modelo a coordenadas de pantalla (0 a 1). */
  function proyectar(x: number, y: number, z: number): [number, number] {
    const X = Math.cos(rot) * x + Math.sin(rot) * z, Z = -Math.sin(rot) * x + Math.cos(rot) * z;
    const w = vp[3] * X + vp[7] * y + vp[11] * Z + vp[15];
    const nx = (vp[0] * X + vp[4] * y + vp[8] * Z + vp[12]) / w + des[0];
    const ny = (vp[1] * X + vp[5] * y + vp[9] * Z + vp[13]) / w + des[1];
    return [nx * 0.5 + 0.5, 0.5 - ny * 0.5];
  }

  return {
    dibujar,
    proyectar,
    pantalla: () => [proyectar(PANTALLA.x0, PANTALLA.y1, PANTALLA.z), proyectar(PANTALLA.x1, PANTALLA.y0, PANTALLA.z)] as const,
    cubos: N,
  };
}
