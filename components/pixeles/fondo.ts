/* Motor del fondo: dibuja cada objeto como cubos instanciados y un polvo de píxeles alrededor.
   Los objetos llegan sueltos, se arman al entrar en pantalla y se desarman al salir. */
import { azar } from "./modelos";
import { OBJETOS, type Objeto } from "./objetos";

const VERT = `#version 300 es
precision highp float;
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNor;
layout(location=2) in vec4 aCubo; // posición y azar
layout(location=3) in vec4 aCol;  // color y sombra (1 = luz propia)
uniform mat3 uGiro;
uniform vec2 uCentro, uPix;  // centro en px, tamaño del lienzo en px
uniform vec2 uMouse;
uniform float uCubo, uSuelto, uFoco, uSube, uAlto, uPolvo, uT;
out vec3 vCol;
out float vLuz, vAlfa;
vec3 h3(float n){ return fract(sin(vec3(n*127.1,n*311.7,n*74.7))*43758.5453); }
mat3 giro(vec3 e,float a){ float c=cos(a),s=sin(a); vec3 t=(1.-c)*e;
  return mat3(t.x*e.x+c,t.x*e.y+s*e.z,t.x*e.z-s*e.y, t.x*e.y-s*e.z,t.y*e.y+c,t.y*e.z+s*e.x, t.x*e.z+s*e.y,t.y*e.z-s*e.x,t.z*e.z+c); }
void main(){
  float az=aCubo.w;
  vec3 d=h3(az+.17)-.5, N, w; float cam=150.;
  vec2 px;
  vAlfa=1.;
  if(uPolvo>1.5){
    // Pampa: dunas de píxeles que avanzan bajo la página a medida que bajas.
    float av=uSube*.005+uT*.12, fila=aCubo.y+floor(av), Z=aCubo.y-fract(av)+9., X=aCubo.x;
    float hh=1.7*sin(X*.13+fila*.1)+1.5*sin(X*.07-fila*.16+2.)+.7*sin(X*.31+fila*.23);
    hh=floor(hh*2.+smoothstep(8.,40.,abs(X))*5.)*.5;
    N=aNor; w=vec3(X,hh-(.5-aPos.y)*3.5,Z-aPos.z)+vec3(aPos.x,0.,0.)*.94;
    float f=uPix.y*.9;
    vec2 en=vec2(uPix.x*.5+f*X/Z,uPix.y*.64+f*(7.-hh)/Z);
    float g=exp(-dot(en-uMouse,en-uMouse)/26000.)*uFoco;
    w.y+=g*.9;
    px=vec2(uPix.x*.5+f*w.x/w.z,uPix.y*.64+f*(7.-w.y)/w.z);
    gl_Position=vec4(px/uPix*vec2(2.,-2.)+vec2(-1.,1.),w.z/40.-1.,1.);
    vAlfa=1.-smoothstep(30.,46.,Z);
    float cima=clamp(hh*.16+.4,0.,1.);
    vCol=mix(vec3(.10,.08,.26),vec3(.33,.26,.72),cima)*(N.y>.5?1.:N.x<-.5?.62:.4)+vec3(.24,.9,.96)*g*.35;
    vLuz=0.;
    return;
  } else if(uPolvo>.5){
    // Polvo: cada píxel flota a su profundidad y da la vuelta al salir de la pantalla.
    float prof=mix(.12,.6,az);
    float lado=mix(2.5,10.,az*az);
    vec2 q=vec2(aCubo.x*uPix.x+sin(uT*.11+az*40.)*26., mod(aCubo.y*uPix.y*1.2-uSube*prof-uT*3.*prof,uPix.y*1.2)-uPix.y*.1);
    mat3 r=giro(normalize(d+.01),uT*(.12+az*.25)+az*30.);
    N=r*aNor; w=r*aPos*lado;
    px=q+w.xy*vec2(1.,-1.);
    gl_Position=vec4(px/uPix*vec2(2.,-2.)+vec2(-1.,1.),-w.z*.01,1.);
  } else {
    float s=clamp(uSuelto*1.6-az*.6,0.,1.); s=s*s*(3.-2.*s);
    vec3 p=uGiro*aCubo.xyz+d*vec3(90.,70.,60.)*s+vec3(0.,-uAlto*26.*s,0.);
    mat3 r=giro(normalize(d+.01),s*5.);
    // El mouse empuja y enciende los cubos cercanos.
    vec2 en=uCentro+p.xy*vec2(1.,-1.)*uCubo;
    vec2 dm=en-uMouse; float m=length(dm)/170.;
    float g=exp(-m*m*2.2)*uFoco;
    p.xy+=normalize(dm+.01)*vec2(1.,-1.)*g*(2.+5.*az); p.z+=g*5.*az;
    N=r*uGiro*aNor; w=p+r*uGiro*(aPos*(1.-s));
    float k=cam/(cam-w.z);
    px=uCentro+w.xy*vec2(1.,-1.)*uCubo*k;
    gl_Position=vec4(px/uPix*vec2(2.,-2.)+vec2(-1.,1.),-w.z*.008,1.);
    vLuz=g;
  }
  float emi=step(.97,aCol.a), som=min(aCol.a/.9,1.);
  float dif=max(0.,dot(N,normalize(vec3(-.55,.8,.62))));
  vec3 amb=mix(vec3(.30,.27,.42),vec3(.52,.52,.70),N.y*.5+.5);
  vec3 lit=aCol.rgb*(amb*som+vec3(1.,.95,1.)*dif*mix(.55,1.,som)*.8);
  lit+=vec3(.49,.36,1.)*max(0.,dot(N,vec3(.86,.05,-.2)))*.3; // contraluz violeta
  vCol=mix(lit,aCol.rgb*1.04,emi*.9)+vec3(.24,.9,.96)*vLuz*.3;
}`;

const FRAG = `#version 300 es
precision mediump float;
in vec3 vCol; in float vLuz, vAlfa; out vec4 o;
uniform float uSuelo;
uniform float uAlfa, uAltoPx;
uniform vec4 uBanda[2];  // y0, y1 en px desde abajo; z = 1 lavanda, 2 cian
void main(){
  vec3 c=vCol; float a=uAlfa*vAlfa;
  for(int i=0;i<2;i++) if(uBanda[i].z>.5 && gl_FragCoord.y>uBanda[i].x && gl_FragCoord.y<uBanda[i].y){
    // Dentro de una sección de color el objeto pasa a los tonos de esa sección.
    float l=clamp(dot(c,vec3(.35,.45,.2))*1.15,0.,1.);
    c=uBanda[i].z<1.5?mix(mix(vec3(.52,.41,.93),vec3(.62,.52,.98),uSuelo),vec3(.95,.93,1.),l):mix(vec3(.05,.66,.75),vec3(.88,.99,1.),l);
    a=uSuelo>.5?a:max(a,.75);
  }
  o=vec4(c*a,a);
}`;

export type Pieza = { obj: Objeto; x: number; y: number; lado: number; giro: [number, number, number]; suelto: number; alto: number; alfa: number };
export type Banda = [number, number, number];

export function crearFondo(cv: HTMLCanvasElement) {
  const gl = cv.getContext("webgl2", { antialias: true, alpha: true, powerPreference: "low-power" });
  if (!gl) return null;
  const prog = gl.createProgram()!;
  for (const [tipo, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const s = gl.createShader(tipo)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? "shader");
    gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? "programa");
  gl.useProgram(prog);
  const U = Object.fromEntries(["uGiro", "uCentro", "uPix", "uMouse", "uCubo", "uSuelto", "uFoco", "uSube", "uAlto", "uPolvo", "uT", "uAlfa", "uBanda", "uSuelo"].map((n) => [n, gl.getUniformLocation(prog, n)]));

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
  const cubo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, cubo);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(geo), gl.STATIC_DRAW);

  type Malla = { vao: WebGLVertexArrayObject; n: number; alto: number };
  function subir(pos: Float32Array, col: Uint8Array, alto: number): Malla {
    const vao = gl!.createVertexArray()!;
    gl!.bindVertexArray(vao);
    gl!.bindBuffer(gl!.ARRAY_BUFFER, cubo);
    for (const [loc, off] of [[0, 0], [1, 12]]) { gl!.enableVertexAttribArray(loc); gl!.vertexAttribPointer(loc, 3, gl!.FLOAT, false, 24, off); }
    for (const [loc, datos] of [[2, pos], [3, col]] as const) {
      gl!.bindBuffer(gl!.ARRAY_BUFFER, gl!.createBuffer());
      gl!.bufferData(gl!.ARRAY_BUFFER, datos as BufferSource, gl!.STATIC_DRAW);
      gl!.enableVertexAttribArray(loc);
      gl!.vertexAttribPointer(loc, 4, loc === 3 ? gl!.UNSIGNED_BYTE : gl!.FLOAT, loc === 3, 0, 0);
      gl!.vertexAttribDivisor(loc, 1);
    }
    return { vao, n: pos.length / 4, alto };
  }

  // Cada objeto se genera la primera vez que hace falta.
  const mallas = new Map<Objeto, Malla>();
  const r = azar(11);
  function malla(obj: Objeto) {
    let m = mallas.get(obj);
    if (!m) {
      const q = OBJETOS[obj]();
      const pos = new Float32Array(q.length * 4), col = new Uint8Array(q.length * 4);
      let tope = 1;
      q.forEach((c, i) => {
        pos.set([c.x, c.y, c.z, r()], i * 4);
        col.set([...c.c, c.luz ? 255 : Math.round(c.sombra * 228)], i * 4);
        tope = Math.max(tope, Math.abs(c.x), Math.abs(c.y));
      });
      m = subir(pos, col, tope * 2 + 1);
      mallas.set(obj, m);
    }
    return m;
  }

  const P = 110, pp = new Float32Array(P * 4), pc = new Uint8Array(P * 4);
  const tonos = [[62, 230, 245], [185, 167, 255], [124, 92, 255], [74, 85, 128], [74, 53, 176]];
  for (let i = 0; i < P; i++) { pp.set([r(), r(), 0, r()], i * 4); pc.set([...tonos[Math.floor(r() * 5)], 215], i * 4); }
  const polvo = subir(pp, pc, 1);

  // Pampa de cubos: columna y fila; la altura la calcula la tarjeta gráfica.
  const gp: number[] = [];
  for (let z = 0; z < 38; z++) for (let x = -44; x <= 44; x++) if (Math.abs(x) < (z + 11) * 1.15) gp.push(x, z, 0, r());
  const pampa = subir(new Float32Array(gp), new Uint8Array(gp.length).fill(255), 1);

  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.clearColor(0, 0, 0, 0);

  return {
    preparar: malla,
    dibujar(piezas: Pieza[], e: { ancho: number; alto: number; t: number; sube: number; mouse: [number, number]; foco: number; bandas: Banda[] }) {
      const k = cv.height / e.alto;
      gl.viewport(0, 0, cv.width, cv.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const b = new Float32Array(8);
      e.bandas.slice(0, 2).forEach(([y0, y1, tono], i) => b.set([(e.alto - y1) * k, (e.alto - y0) * k, tono, 0], i * 4));
      gl.uniform4fv(U.uBanda, b);
      gl.uniform2f(U.uPix, e.ancho, e.alto);
      gl.uniform2f(U.uMouse, e.mouse[0], e.mouse[1]);
      gl.uniform1f(U.uFoco, e.foco);
      gl.uniform1f(U.uT, e.t);
      gl.uniform1f(U.uSube, e.sube);
      gl.uniform1f(U.uPolvo, 2);
      gl.uniform1f(U.uSuelo, 1);
      gl.uniform1f(U.uAlfa, 0.52);
      gl.bindVertexArray(pampa.vao);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, pampa.n);
      gl.uniform1f(U.uSuelo, 0);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(U.uPolvo, 1);
      gl.uniform1f(U.uAlfa, 0.42);
      gl.bindVertexArray(polvo.vao);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, e.ancho < 700 ? 45 : P);

      gl.uniform1f(U.uPolvo, 0);
      for (const p of piezas) {
        const m = malla(p.obj);
        const [ax, ay, az] = p.giro;
        const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay), cz = Math.cos(az), sz = Math.sin(az);
        // Rx * Ry * Rz, por columnas
        gl.uniformMatrix3fv(U.uGiro, false, [cy * cz, cx * sz + sx * sy * cz, sx * sz - cx * sy * cz, -cy * sz, cx * cz - sx * sy * sz, sx * cz + cx * sy * sz, sy, -sx * cy, cx * cy]);
        gl.uniform2f(U.uCentro, p.x, p.y);
        gl.uniform1f(U.uCubo, p.lado / m.alto);
        gl.uniform1f(U.uSuelto, p.suelto);
        gl.uniform1f(U.uAlto, p.alto);
        gl.uniform1f(U.uAlfa, p.alfa);
        gl.clear(gl.DEPTH_BUFFER_BIT);
        gl.bindVertexArray(m.vao);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, m.n);
      }
    },
  };
}
