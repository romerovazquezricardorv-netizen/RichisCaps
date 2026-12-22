// Escena generada con armar_fab.sh. No editar a mano: se edita partes_fab/formula.js
// Motor «pieza por pieza»: estudio color crema, sombreado toon con contorno negro, títulos grandes arriba.
// Todo es función pura del tiempo: window.renderAt(t) arma el cuadro desde cero.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { OutlineEffect } from 'three/addons/effects/OutlineEffect.js';

const W = 1080, H = 1920;
const Q = new URLSearchParams(location.search);
const timeline = await (await fetch(Q.get('tl'))).json();
const anton = new FontFace('Anton', 'url(/escena3d/fuentes/anton.ttf)');
await anton.load(); document.fonts.add(anton);

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H);
document.body.appendChild(renderer.domElement);
const out2d = document.createElement('canvas'); out2d.width = W; out2d.height = H;
const ctx = out2d.getContext('2d');

const scene = new THREE.Scene();
const CREMA = 0xf2ecdf;
scene.background = new THREE.Color(0xf4efe4);
const camera = new THREE.PerspectiveCamera(40, W / H, 0.05, 500);

// ------------------------------------------------------------------ utilidades de tiempo
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const prog = (t, a, b) => clamp((t - a) / Math.max(1e-6, b - a));
const easeIO = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const easeOut = x => { x = clamp(x); return 1 - Math.pow(1 - x, 3); };
const easeIn = x => { x = clamp(x); return x * x * x; };
const spring = x => { x = clamp(x); return 1 - Math.exp(-6 * x) * Math.cos(9 * x); };
const bounce = x => { x = clamp(x); const n = 7.5625, d = 2.75;
  if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75;
  if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375; return n * (x -= 2.625 / d) * x + 0.984375; };
const lerp = (a, b, p) => a + (b - a) * p;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lerpV = (a, b, p) => a.clone().lerp(b, p);
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const C = (cue, k, def) => (cue[k] ?? def);   // tiempo de una palabra clave (relativo al bloque)

// ------------------------------------------------------------------ luces
scene.add(new THREE.HemisphereLight(0xffffff, 0xd9cfbd, 1.5));
const key = new THREE.DirectionalLight(0xffffff, 2.1); key.position.set(-5, 11, 8); scene.add(key);
const fill = new THREE.DirectionalLight(0xfff3e0, 0.6); fill.position.set(6, 4, -3); scene.add(fill);

// ------------------------------------------------------------------ materiales toon
const gradientMap = (() => { const d = new Uint8Array([78, 168, 255]); const tx = new THREE.DataTexture(d, 3, 1, THREE.RedFormat); tx.minFilter = tx.magFilter = THREE.NearestFilter; tx.needsUpdate = true; return tx; })();
const COL = { LIMA: 0xc8f03c, AZUL: 0x2f5fd0, ROJO: 0xe0342a, NEGRO: 0x222222, BLANCO: 0xffffff, MADERA: 0xd9a66a, ACERO: 0xb9c3cc,
  ORO: 0xe2b24c, MORADO: 0x8e5bd8, ROSA: 0xf28cb8, AMBAR: 0xe9a23b, NARANJA: 0xff8a2a, GRIS: 0x8d8d8d, CREMA: 0xefe6d2, AGUA: 0x8fd3f0, VERDE: 0x5cc46a };
// ---- texturas dibujadas (canvas): madera, metal cepillado, pintura desgastada, hule, piso, pared
function canvasTex(w, h, draw, rep = [1, 1]) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 4; return t;
}
const TEX = {};
TEX.madera = canvasTex(512, 512, (x, w, h) => {
  const r = rng(5); x.fillStyle = '#d9a66a'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 46; i++) { const y0 = r() * h, a = 4 + r() * 10, f = 0.004 + r() * 0.01, ph = r() * 6;
    x.strokeStyle = r() < 0.5 ? 'rgba(150,95,45,0.55)' : 'rgba(120,70,30,0.35)'; x.lineWidth = 1 + r() * 3; x.beginPath();
    for (let X = 0; X <= w; X += 8) { const Y = y0 + Math.sin(X * f + ph) * a + Math.sin(X * f * 3.1) * a * 0.3; X ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); }
  for (let i = 0; i < 4; i++) { const cx = r() * w, cy = r() * h; x.strokeStyle = 'rgba(110,60,25,0.6)'; x.lineWidth = 3; x.beginPath(); x.ellipse(cx, cy, 18 + r() * 10, 7 + r() * 4, 0, 0, 7); x.stroke(); x.fillStyle = 'rgba(110,60,25,0.5)'; x.beginPath(); x.ellipse(cx, cy, 6, 3, 0, 0, 7); x.fill(); }
});
TEX.metal = canvasTex(512, 512, (x, w, h) => {
  const r = rng(8); x.fillStyle = '#c3ccd4'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { const y = r() * h; x.strokeStyle = r() < 0.5 ? 'rgba(255,255,255,0.35)' : 'rgba(90,100,110,0.18)'; x.lineWidth = r() * 2; x.beginPath(); x.moveTo(0, y); x.lineTo(w, y + (r() - 0.5) * 6); x.stroke(); }
});
TEX.oro = canvasTex(512, 512, (x, w, h) => {
  const r = rng(9); x.fillStyle = '#e2b24c'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 200; i++) { const y = r() * h; x.strokeStyle = r() < 0.5 ? 'rgba(255,240,190,0.4)' : 'rgba(150,100,20,0.2)'; x.lineWidth = r() * 2.5; x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
  for (let X = 0; X < w; X += 16) { x.strokeStyle = 'rgba(120,80,10,0.25)'; x.lineWidth = 2; x.beginPath(); x.moveTo(X, 0); x.lineTo(X, h); x.stroke(); }   // moleteado
});
TEX.azul = canvasTex(512, 512, (x, w, h) => {   // pintura azul con raspones
  const r = rng(12); x.fillStyle = '#2f5fd0'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 600; i++) { x.fillStyle = `rgba(20,40,120,${0.05 + r() * 0.1})`; x.fillRect(r() * w, r() * h, 2 + r() * 4, 2 + r() * 4); }
  for (let i = 0; i < 9; i++) { const cx = r() * w, cy = r() * h; x.fillStyle = 'rgba(235,240,255,0.7)'; x.beginPath();
    for (let k = 0; k < 9; k++) { const a = k / 9 * 7, rr = 3 + r() * 9; k ? x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr) : x.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.fill(); }
  for (let i = 0; i < 10; i++) { x.strokeStyle = 'rgba(230,235,255,0.45)'; x.lineWidth = 1.5; const sx = r() * w, sy = r() * h; x.beginPath(); x.moveTo(sx, sy); x.lineTo(sx + (r() - 0.5) * 60, sy + (r() - 0.5) * 20); x.stroke(); }
});
TEX.hule = canvasTex(256, 256, (x, w, h) => {
  const r = rng(14); x.fillStyle = '#e0342a'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '90,0,0'},${0.06 + r() * 0.08})`; x.fillRect(r() * w, r() * h, 2, 2); }
});
TEX.lima = canvasTex(256, 256, (x, w, h) => {
  const r = rng(15); x.fillStyle = '#c8f03c'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 500; i++) { x.fillStyle = `rgba(60,90,0,${0.05 + r() * 0.08})`; x.beginPath(); x.arc(r() * w, r() * h, 1 + r() * 2, 0, 7); x.fill(); }
});
TEX.piso = canvasTex(1024, 1024, (x, w, h) => {   // losetas con juntas y manchas
  const r = rng(21); x.fillStyle = '#ebe3d1'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 3000; i++) { x.fillStyle = `rgba(120,100,70,${r() * 0.06})`; x.fillRect(r() * w, r() * h, 2 + r() * 3, 2 + r() * 3); }
  x.strokeStyle = 'rgba(150,130,100,0.35)'; x.lineWidth = 4;
  for (let k = 0; k <= 4; k++) { x.beginPath(); x.moveTo(k * w / 4, 0); x.lineTo(k * w / 4, h); x.stroke(); x.beginPath(); x.moveTo(0, k * h / 4); x.lineTo(w, k * h / 4); x.stroke(); }
  for (let i = 0; i < 6; i++) { x.fillStyle = 'rgba(140,120,90,0.08)'; x.beginPath(); x.ellipse(r() * w, r() * h, 30 + r() * 60, 20 + r() * 40, r() * 3, 0, 7); x.fill(); }
}, [50, 50]);
TEX.pared = canvasTex(2048, 1024, (x, w, h) => {   // pared de taller: aplanado, tablero perforado con herramientas y franja azul
  const r = rng(31); x.fillStyle = '#f4efe4'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 4000; i++) { x.fillStyle = `rgba(120,100,70,${r() * 0.05})`; x.fillRect(r() * w, r() * h, 2, 2); }
  const peg = (px, py, pw, ph) => {
    x.fillStyle = '#efe2c6'; x.strokeStyle = '#2a2a2a'; x.lineWidth = 5; x.beginPath(); x.roundRect(px, py, pw, ph, 10); x.fill(); x.stroke();
    x.fillStyle = 'rgba(120,95,60,0.45)'; for (let X = px + 24; X < px + pw - 10; X += 28) for (let Y = py + 24; Y < py + ph - 10; Y += 28) { x.beginPath(); x.arc(X, Y, 4, 0, 7); x.fill(); }
    // herramientas (siluetas con contorno)
    x.lineWidth = 5; x.strokeStyle = '#2a2a2a';
    x.fillStyle = '#9aa6b2'; x.beginPath(); x.roundRect(px + 60, py + 60, 26, 210, 10); x.fill(); x.stroke(); x.beginPath(); x.arc(px + 73, py + 60, 34, 0, 7); x.fill(); x.stroke();   // llave
    x.fillStyle = '#e0342a'; x.beginPath(); x.roundRect(px + 150, py + 60, 40, 110, 12); x.fill(); x.stroke(); x.fillStyle = '#9aa6b2'; x.beginPath(); x.roundRect(px + 162, py + 170, 16, 120, 4); x.fill(); x.stroke();   // desarmador
    x.fillStyle = '#c8f03c'; x.beginPath(); x.roundRect(px + 240, py + 70, 120, 70, 14); x.fill(); x.stroke(); x.fillStyle = '#2a2a2a'; x.fillRect(px + 280, py + 140, 40, 120);   // martillo
  };
  peg(380, 380, 420, 380);
  x.fillStyle = '#9cc7e8'; x.fillRect(0, h - 120, w, 120);
  x.fillStyle = '#2a2a2a'; x.fillRect(0, h - 124, w, 8); x.fillRect(0, h - 6, w, 6);
});
TEX.pared.repeat.set(10, 1); TEX.pared.wrapT = THREE.ClampToEdgeWrapping;
const AUTOTEX = { [COL.MADERA]: 'madera', [COL.ACERO]: 'metal', [COL.ORO]: 'oro', [COL.AZUL]: 'azul', [COL.ROJO]: 'hule', [COL.LIMA]: 'lima' };

// ---- sombreado de cómic con achurado (rayitas en las sombras, cruzadas en lo más oscuro) y grano
function hatch(m, dens = 13) {
  m.onBeforeCompile = sh => {
    sh.vertexShader = 'varying vec3 vWP;\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      vec4 _wp = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        _wp = instanceMatrix * _wp;
      #endif
      vWP = (modelMatrix * _wp).xyz;`);
    sh.fragmentShader = 'varying vec3 vWP;\n' + sh.fragmentShader.replace('#include <opaque_fragment>', `
      float _lum = dot(outgoingLight, vec3(0.299, 0.587, 0.114));
      float _base = dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114)) + 1e-3;
      float _sh = _lum / _base;
      float _h1 = abs(fract(dot(vWP, vec3(1.0, 0.62, 0.35)) * ${dens.toFixed(1)}) - 0.5);
      float _h2 = abs(fract(dot(vWP, vec3(-0.58, 1.0, 0.42)) * ${dens.toFixed(1)}) - 0.5);
      outgoingLight *= 1.0 - 0.26 * (1.0 - smoothstep(0.07, 0.14, _h1)) * (1.0 - smoothstep(0.62, 0.82, _sh));
      outgoingLight *= 1.0 - 0.22 * (1.0 - smoothstep(0.07, 0.14, _h2)) * (1.0 - smoothstep(0.38, 0.55, _sh));
      float _n = fract(sin(dot(floor(vWP * 60.0), vec3(12.9898, 78.233, 37.719))) * 43758.5453);
      outgoingLight *= 0.975 + 0.05 * _n;
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'hatch' + dens;
  return m;
}
const _mats = new Map();
function toon(color, o = {}) {
  const k = color + JSON.stringify(Object.keys(o).map(k => [k, o[k] && o[k].uuid ? o[k].uuid : o[k]]));
  if (_mats.has(k)) return _mats.get(k);
  const { noLine, plain, ...rest } = o;
  const auto = !rest.map && !plain && AUTOTEX[color];
  const m = new THREE.MeshToonMaterial({ color: auto ? 0xffffff : color, gradientMap, ...(auto ? { map: TEX[auto] } : {}), ...rest });
  if (noLine) m.userData.outlineParameters = { visible: false };
  if (!plain) hatch(m);
  _mats.set(k, m); return m;
}
function glassMat(color = 0xe2f4ff, opacity = 0.3) {
  const m = new THREE.MeshToonMaterial({ color, gradientMap, transparent: true, opacity, depthWrite: false, side: THREE.FrontSide });
  m.userData.outlineParameters = { visible: false };   // el contorno del vidrio se dibuja con glassFrame / glassRings
  return m;
}
const flat = (color, o = {}) => { const m = new THREE.MeshBasicMaterial({ color, ...o }); m.userData.outlineParameters = { visible: false }; return m; };

// ------------------------------------------------------------------ registro de objetos (todo se oculta y se reinicia en cada cuadro)
const ALL = [];
function reg(o, parent = scene) { parent.add(o); ALL.push(o); return o; }
function _save(o) { o.userData.p0 = o.position.clone(); o.userData.r0 = o.rotation.clone(); o.userData.s0 = o.scale.clone(); o.userData.v0 = o.visible; }
let _saved = false;   // la pose de reposo se guarda en el primer cuadro, cuando ya todo está colocado
const KEEP = [];   // sub-piezas dentro de grupos: se reinicia su posición/giro/escala (siguen visibles)
function keep(...os) { KEEP.push(...os); }
function resetWorld() {
  if (!_saved) { ALL.forEach(_save); KEEP.forEach(_save); _saved = true; }
  for (const o of ALL) { o.visible = false; o.position.copy(o.userData.p0); o.rotation.copy(o.userData.r0); o.scale.copy(o.userData.s0); }
  for (const o of KEEP) { o.visible = o.userData.v0; o.position.copy(o.userData.p0); o.rotation.copy(o.userData.r0); o.scale.copy(o.userData.s0); }
}
const show = (...os) => os.forEach(o => (o.visible = true));
function mesh(geo, mat, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(geo, typeof mat === 'number' ? toon(mat) : mat); m.position.set(x, y, z); return m; }
const box = (w, h, d, mat, r = 0.06) => mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1)), mat);
const cyl = (rt, rb, h, mat, seg = 40) => mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
const sph = (r, mat, seg = 32) => mesh(new THREE.SphereGeometry(r, seg, Math.max(8, seg / 2)), mat);
const tor = (r, t, mat, seg = 48) => mesh(new THREE.TorusGeometry(r, t, 12, seg), mat);
const lathe = (pts, mat, seg = 48) => mesh(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg), mat);
function grp(...kids) { const g = new THREE.Group(); kids.forEach(k => g.add(k)); return g; }
function tube(points, r, mat, seg = 64) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => Array.isArray(p) ? V(...p) : p));
  return mesh(new THREE.TubeGeometry(curve, seg, r, 12, false), mat);
}
function helix(r, h, turns, tubeR, mat) {
  const pts = []; for (let i = 0; i <= turns * 40; i++) { const a = i / 40 * Math.PI * 2; pts.push(V(Math.cos(a) * r, i / (turns * 40) * h, Math.sin(a) * r)); }
  return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), turns * 40, tubeR, 8, false), mat);
}

// contorno de cómic para vidrio: bordes de una caja redondeada como tubitos oscuros, más un brillo blanco
const LINE = flat(0x1e1e1e);
function rrectPts(w, h, r, z, n = 6) {
  const pts = [], c = [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, 1], [-w / 2 + r, -h / 2 + r, 2], [w / 2 - r, -h / 2 + r, 3]];
  c.forEach(([cx, cy, q]) => { for (let i = 0; i <= n; i++) { const a = (q + i / n) * Math.PI / 2; pts.push(V(cx + Math.cos(a) * r, cy + Math.sin(a) * r, z)); } });
  pts.push(pts[0].clone()); return pts;
}
function glassFrame(w, h, d, r, t = 0.022) {
  const g = new THREE.Group();
  [d / 2, -d / 2].forEach(z => g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rrectPts(w, h, r, z), false, 'catmullrom', 0.01), 120, t, 6, false), LINE)));
  [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(([a, b]) => { const e = new THREE.Mesh(new THREE.CylinderGeometry(t, t, d, 6), LINE); e.rotation.x = Math.PI / 2; e.position.set(a * (w / 2 - r * 0.3), b * (h / 2 - r * 0.3), 0); g.add(e); });
  const shine = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.07, h * 0.6), flat(0xffffff, { transparent: true, opacity: 0.75 }));
  shine.position.set(-w * 0.32, h * 0.05, d / 2 + 0.01); shine.rotation.z = -0.15; g.add(shine);
  const shine2 = shine.clone(); shine2.scale.set(0.45, 0.5, 1); shine2.position.x += w * 0.09; g.add(shine2);
  return g;
}
function glassRings(r, h, t = 0.02, sides = true) {   // vidrio cilíndrico: aros arriba y abajo + dos líneas laterales
  const g = new THREE.Group();
  [h / 2, -h / 2].forEach(y => { const k = new THREE.Mesh(new THREE.TorusGeometry(r, t, 6, 48), LINE); k.rotation.x = Math.PI / 2; k.position.y = y; g.add(k); });
  if (sides) [-1, 1].forEach(sx => { const l = new THREE.Mesh(new THREE.CylinderGeometry(t, t, h, 6), LINE); l.position.x = sx * r; g.add(l); });
  return g;
}

// ------------------------------------------------------------------ animaciones de aparición
function popIn(o, lt, at, dur = 0.45) {
  if (lt < at) { o.visible = false; return 0; }
  o.visible = true; const s = Math.max(0.001, spring((lt - at) / dur));
  o.scale.copy(o.userData.s0).multiplyScalar(s); return s;
}
function dropIn(o, lt, at, h = 3, dur = 0.55) {
  if (lt < at) { o.visible = false; return 0; }
  o.visible = true; const p = (lt - at) / dur; o.position.y = o.userData.p0.y + h * (1 - bounce(p)); return clamp(p);
}
function slideIn(o, lt, at, off, dur = 0.45) {
  if (lt < at) { o.visible = false; return 0; }
  o.visible = true; const p = easeOut((lt - at) / dur);
  o.position.copy(o.userData.p0).addScaledVector(off, 1 - p); return p;
}
function wobble(o, lt, at, amp = 0.12, dur = 0.6) {   // sacudida al encajar
  const p = prog(lt, at, at + dur); if (p <= 0 || p >= 1) return;
  const s = 1 + amp * Math.sin(p * Math.PI * 4) * (1 - p);
  o.scale.set(o.userData.s0.x * s, o.userData.s0.y / s, o.userData.s0.z * s);
}
function shake(o, lt, amp = 0.05, f = 30) { o.position.x += Math.sin(lt * f) * amp; o.position.z += Math.cos(lt * f * 1.3) * amp * 0.6; }

// ------------------------------------------------------------------ piezas comunes
function makeStand(w = 3.2, d = 2.2) {   // base de taller azul, como banco de pruebas
  const g = new THREE.Group();
  const plate = box(w, 0.22, d, COL.AZUL, 0.05); plate.position.y = 0.11;
  const top = box(w * 0.62, 0.12, d * 0.62, COL.AZUL, 0.04); top.position.y = 0.28;
  g.add(plate, top);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { const s = cyl(0.07, 0.07, 0.05, COL.ACERO, 12); s.position.set(a * (w / 2 - 0.2), 0.245, b * (d / 2 - 0.2)); g.add(s); });
  g.userData.topY = 0.34; return g;
}
function makeArrow(color = COL.ROJO, len = 1.2, w = 0.16) {   // flecha que apunta a +X
  const g = new THREE.Group();
  const sh = box(len, w, w * 0.6, color, 0.03); sh.position.x = len / 2;
  const hd = mesh(new THREE.ConeGeometry(w * 1.9, w * 2.6, 24), color); hd.rotation.z = -Math.PI / 2; hd.position.x = len + w * 1.2;
  g.add(sh, hd); return g;
}
function pointArrow(a, from, to) {   // coloca flecha de un punto a otro
  const dir = to.clone().sub(from); const L = dir.length();
  a.position.copy(from); a.scale.setScalar(1); a.quaternion.setFromUnitVectors(V(1, 0, 0), dir.normalize());
  return L;
}
function labelTex(text, o = {}) {
  const c = document.createElement('canvas'); const w = o.w || 512, h = o.h || 192; c.width = w; c.height = h;
  const x = c.getContext('2d');
  if (o.bg) { x.fillStyle = o.bg; x.beginPath(); x.roundRect(4, 4, w - 8, h - 8, o.r ?? 28); x.fill(); if (o.border !== false) { x.lineWidth = 8; x.strokeStyle = '#1c1c1c'; x.stroke(); } }
  x.fillStyle = o.color || '#1c1c1c'; x.textAlign = 'center'; x.textBaseline = 'middle';
  let size = o.size || 120; x.font = `${size}px Anton`;
  while (x.measureText(text).width > w - 40 && size > 20) { size -= 4; x.font = `${size}px Anton`; }
  x.fillText(text, w / 2, h / 2 + 4);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function label(text, wWorld = 1.4, o = {}) {   // cartelito plano con texto (siempre se crea al cargar)
  const tx = labelTex(text, o);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(wWorld, wWorld * (o.h || 192) / (o.w || 512)), new THREE.MeshBasicMaterial({ map: tx, transparent: true }));
  m.userData.outlineParameters = { visible: false }; return m;
}
function makeGauge(maxText = '', color = COL.ROJO) {   // carátula con aguja: g.userData.set(p) con p de 0 a 1
  const g = new THREE.Group();
  const rim = cyl(0.62, 0.62, 0.14, COL.BLANCO, 48); rim.rotation.x = Math.PI / 2;
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d');
  x.fillStyle = '#fff'; x.fillRect(0, 0, 512, 512);
  x.strokeStyle = '#1c1c1c'; x.lineWidth = 10;
  for (let i = 0; i <= 10; i++) { const a = Math.PI * (0.75 + 1.5 * i / 10); x.beginPath(); x.moveTo(256 + Math.cos(a) * 200, 256 + Math.sin(a) * 200); x.lineTo(256 + Math.cos(a) * (i % 5 ? 175 : 150), 256 + Math.sin(a) * (i % 5 ? 175 : 150)); x.stroke(); }
  x.strokeStyle = '#e0342a'; x.lineWidth = 22; x.beginPath(); x.arc(256, 256, 210, Math.PI * 1.85, Math.PI * 2.25); x.stroke();
  x.fillStyle = '#1c1c1c'; x.font = '64px Anton'; x.textAlign = 'center'; x.fillText(maxText, 256, 400);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.56, 48), new THREE.MeshBasicMaterial({ map: tx })); face.position.z = 0.072; face.userData.outlineParameters = { visible: false };
  const needle = box(0.46, 0.05, 0.03, color, 0.01); needle.geometry.translate(0.2, 0, 0);
  const piv = new THREE.Group(); piv.position.z = 0.09; piv.add(needle);
  const hub = cyl(0.06, 0.06, 0.04, COL.NEGRO, 16); hub.rotation.x = Math.PI / 2; hub.position.z = 0.1;
  g.add(rim, face, piv, hub);
  g.userData.set = p => { piv.rotation.z = -(Math.PI * (0.75 + 1.5 * clamp(p)) - Math.PI * 2) * -1; piv.rotation.z = Math.PI * 1.25 - Math.PI * 1.5 * clamp(p); };
  return g;
}
function makeClock() {   // reloj con manecillas: g.userData.set(horas)
  const g = new THREE.Group();
  const body = cyl(0.6, 0.6, 0.18, COL.ROJO, 48); body.rotation.x = Math.PI / 2;
  const face = cyl(0.5, 0.5, 0.02, COL.BLANCO, 48); face.rotation.x = Math.PI / 2; face.position.z = 0.09;
  const hh = box(0.26, 0.06, 0.03, COL.NEGRO, 0.01); hh.geometry.translate(0.11, 0, 0);
  const mm = box(0.4, 0.045, 0.03, COL.NEGRO, 0.01); mm.geometry.translate(0.18, 0, 0);
  const ph = new THREE.Group(), pm = new THREE.Group(); ph.add(hh); pm.add(mm); ph.position.z = pm.position.z = 0.12;
  const bellL = sph(0.18, COL.ROJO), bellR = sph(0.18, COL.ROJO); bellL.position.set(-0.38, 0.55, 0); bellR.position.set(0.38, 0.55, 0);
  g.add(body, face, ph, pm, bellL, bellR);
  g.userData.set = h => { pm.rotation.z = Math.PI / 2 - h * Math.PI * 2; ph.rotation.z = Math.PI / 2 - h / 12 * Math.PI * 2; };
  return g;
}
function makeFlame(s = 1) {   // flama de cómic en forma de gota, con centro amarillo
  const g = new THREE.Group();
  const prof = k => [[0.001, 0], [0.2, 0.05], [0.3, 0.2], [0.28, 0.42], [0.18, 0.66], [0.06, 0.88], [0.001, 1.0]].map(([r, y]) => [r * k * s, y * k * s * 0.9]);
  const o = lathe(prof(1), toon(COL.NARANJA)); const i = lathe(prof(0.58), toon(0xffe14a, { noLine: true })); i.position.z = 0.12 * s;
  const tip = lathe(prof(0.5), toon(COL.ROJO)); tip.position.set(0.18 * s, 0.05, -0.05); tip.rotation.z = -0.3;
  g.add(o, i, tip); return g;
}
function flicker(f, lt, k = 0) { const s = 1 + 0.12 * Math.sin(lt * 23 + k) + 0.06 * Math.sin(lt * 37 + k * 2); f.scale.set(f.userData.s0.x / Math.sqrt(s), f.userData.s0.y * s, f.userData.s0.z / Math.sqrt(s)); }

function perfumeLabel(w = 1.1, h = 0.62, main = 'EAU DE PARFUM', sub = '100 ml') {
  const tx = canvasTex(512, 290, (x, W2, H2) => {
    x.fillStyle = '#fbf5e6'; x.fillRect(0, 0, W2, H2);
    x.strokeStyle = '#1c1c1c'; x.lineWidth = 10; x.strokeRect(5, 5, W2 - 10, H2 - 10); x.lineWidth = 3; x.strokeRect(22, 22, W2 - 44, H2 - 44);
    x.fillStyle = '#1c1c1c'; x.textAlign = 'center'; x.font = '64px Anton'; x.fillText(main, W2 / 2, 140); x.font = '40px Anton'; x.fillText(sub, W2 / 2, 210);
    x.beginPath(); x.arc(W2 / 2, 62, 16, 0, 7); x.fill();
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tx })); m.userData.outlineParameters = { visible: false }; return m;
}
function plate(text, w = 1.2) {   // placa metálica atornillada
  const g = new THREE.Group();
  const b = box(w, w * 0.32, 0.04, COL.ACERO, 0.02); g.add(b);
  const l = label(text, w * 0.8, { color: '#1c1c1c' }); l.position.z = 0.025; g.add(l);
  [-1, 1].forEach(sx => { const sc = cyl(0.03, 0.03, 0.02, COL.NEGRO, 10); sc.rotation.x = Math.PI / 2; sc.position.set(sx * (w / 2 - 0.07), 0, 0.03); g.add(sc); });
  return g;
}
const TEX_RAYAS = canvasTex(64, 256, (x, w, h) => { x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); x.fillStyle = '#e0342a'; for (let y = 0; y < h; y += 64) { x.save(); x.translate(0, y); x.transform(1, 0.5, 0, 1, 0, 0); x.fillRect(0, 0, w, 24); x.restore(); } }, [1, 6]);

// ------------------------------------------------------------------ flores, ollas y vasos (se usan en varios videos)
COL.COBRE = 0xd2783c; COL.HOJA = 0x4fae4f; COL.PETALO = 0xf06a9a;
TEX.cobre = canvasTex(512, 512, (x, w, h) => { const r = rng(51); x.fillStyle = '#d2783c'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 220; i++) { const y = r() * h; x.strokeStyle = r() < 0.5 ? 'rgba(255,210,160,0.35)' : 'rgba(110,50,20,0.25)'; x.lineWidth = r() * 3; x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
  for (let i = 0; i < 14; i++) { x.fillStyle = 'rgba(70,160,120,0.25)'; x.beginPath(); x.arc(r() * w, r() * h, 4 + r() * 10, 0, 7); x.fill(); } });
AUTOTEX[COL.COBRE] = 'cobre';
const PETAL_GEO = (() => { const g = new THREE.SphereGeometry(0.5, 16, 10, 0, Math.PI, 0, Math.PI * 0.6); g.scale(1, 1.25, 0.45); return g; })();
const PETAL_CUP = new THREE.SphereGeometry(1, 18, 10, 0, Math.PI * 0.75, Math.PI * 0.35, Math.PI * 0.5);   // pared curva de copa
const PETAL_P = (() => { const g = PETAL_GEO.clone(); g.scale(0.28, 0.28, 0.28); return g; })();   // pétalo chico para partículas
function makeRose(color = COL.PETALO, stem = 1.6) {
  const g = new THREE.Group();
  const st = cyl(0.04, 0.05, stem, COL.HOJA, 10); st.position.y = stem / 2; g.add(st);
  [[0.5, 1], [0.8, -1]].forEach(([y, sx]) => { const l = sph(0.2, COL.HOJA, 16); l.scale.set(1.5, 0.25, 0.7); l.position.set(sx * 0.2, y * stem, 0); l.rotation.z = sx * 0.5; g.add(l);
    const th = mesh(new THREE.ConeGeometry(0.03, 0.1, 6), COL.HOJA); th.position.set(-sx * 0.05, y * stem - 0.12, 0); th.rotation.z = sx * 1.2; g.add(th); });
  const head = new THREE.Group(); head.position.y = stem;
  const pm = toon(color, { side: THREE.DoubleSide }), dark = toon(new THREE.Color(color).multiplyScalar(0.8).getHex(), { side: THREE.DoubleSide });
  const bud = sph(0.13, dark, 20); bud.scale.set(1, 1.5, 1); bud.position.y = 0.3; head.add(bud);
  for (let ring = 0; ring < 4; ring++) { const n = 3 + ring, rr = 0.15 + ring * 0.07;
    for (let k = 0; k < n; k++) { const p = new THREE.Mesh(PETAL_CUP, ring % 2 ? dark : pm); const a = k / n * Math.PI * 2 + ring * 0.9;
      p.scale.set(rr, 0.3 + ring * 0.03, rr); p.position.y = 0.32 - ring * 0.02; p.rotation.set(0, a, 0); p.rotateZ(ring * 0.08); head.add(p); } }
  const sep = mesh(new THREE.ConeGeometry(0.2, 0.2, 10), COL.HOJA); sep.rotation.x = Math.PI; sep.position.y = 0.06; head.add(sep);
  g.add(head); g.userData.head = head; return g;
}
function makeJasmine(s = 1) {   // flor blanca de 5 pétalos con centro amarillo
  const g = new THREE.Group();
  for (let k = 0; k < 5; k++) { const p = sph(0.2 * s, COL.BLANCO, 16); p.scale.set(0.55, 0.12, 1.25); const a = k / 5 * Math.PI * 2; p.position.set(Math.cos(a) * 0.22 * s, 0, Math.sin(a) * 0.22 * s); p.rotation.y = -a + Math.PI / 2; g.add(p); }
  const c = sph(0.07 * s, 0xffd23a, 12); c.position.y = 0.04 * s; g.add(c);
  const tubo = cyl(0.03 * s, 0.05 * s, 0.35 * s, 0xd8efc0, 8); tubo.position.y = -0.18 * s; g.add(tubo);
  return g;
}
function makePot(r = 1.0, h = 1.1) {   // olla metálica con asas
  const g = new THREE.Group();
  const body = lathe([[0.001, 0], [r * 0.95, 0], [r, 0.06], [r, h], [r * 1.05, h + 0.04], [r * 0.96, h + 0.06], [r * 0.93, 0.1], [0.001, 0.1]], COL.ACERO);
  [-1, 1].forEach(sx => { const hd = tor(0.17, 0.05, COL.NEGRO); hd.position.set(sx * (r + 0.12), h * 0.8, 0); hd.rotation.y = Math.PI / 2; g.add(hd); });
  const water = cyl(r * 0.92, r * 0.92, 0.04, toon(0x7cc9ef, { noLine: true }), 40); water.position.y = h * 0.72;
  g.add(body, water); g.userData = { water, h, r }; return g;
}
function makeBeaker(r = 0.6, h = 1.3) {   // vaso de laboratorio transparente con nivel
  const g = new THREE.Group();
  const gl = mesh(new THREE.CylinderGeometry(r, r, h, 40, 1, true), glassMat(0xeaf6ff, 0.22)); gl.position.y = h / 2; gl.renderOrder = 3;
  const rings = glassRings(r, h, 0.02); rings.position.y = h / 2;
  const bottom = cyl(r, r, 0.04, toon(0xeaf6ff, { noLine: true, transparent: true, opacity: 0.4 }), 40); bottom.position.y = 0.02;
  for (let i = 1; i < 5; i++) { const t = box(0.18, 0.02, 0.01, COL.NEGRO, 0.005); t.position.set(-r * 0.55, i * h / 5, r * 0.85); g.add(t); }
  g.add(gl, rings, bottom); return g;
}
function layer(r, color) { const m = cyl(r, r, 1, color, 40); m.geometry.translate(0, 0.5, 0); m.renderOrder = 1; return m; }   // capa de líquido (escala y = alto)

// ------------------------------------------------------------------ partículas (función pura del tiempo)
function makeEmitter(n, color, r = 0.06, o = {}) {
  const mat = o.mat || toon(color, { noLine: !o.line });
  const im = new THREE.InstancedMesh(o.geo || new THREE.SphereGeometry(r, 12, 8), mat, n);
  im.frustumCulled = false; im.userData.n = n; reg(im); return im;
}
const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _p = new THREE.Vector3();
// p: {t0, t1, origin, dir, speed, spread, life, grav, grow, seed, rate(0..1 de partículas activas), box(Vector3 dispersión inicial)}
function emit(im, lt, p) {
  const n = im.userData.n, r = rng(p.seed || 1), life = p.life || 1, t0 = p.t0 ?? 0, t1 = p.t1 ?? 1e9;
  if (lt < t0) { im.visible = false; return; }
  im.visible = true; const dir = (p.dir || V(0, 1, 0)).clone().normalize(); let k = 0;
  for (let i = 0; i < n; i++) {
    const ph = r(), sx = r() - 0.5, sy = r() - 0.5, sz = r() - 0.5, sp = 0.6 + r() * 0.8, sz2 = 0.6 + r() * 0.8, bx = r() - 0.5, by = r() - 0.5, bz = r() - 0.5;
    const born = t0 + ph * life + Math.floor((lt - t0 - ph * life) / life) * life;   // última vez que nació
    const age = lt - born;
    if (born < t0 || born > t1 || age < 0 || age > life) { _m4.makeScale(0, 0, 0); im.setMatrixAt(i, _m4); continue; }
    const v = dir.clone().add(V(sx, sy, sz).multiplyScalar(p.spread || 0.4)).multiplyScalar((p.speed || 1) * sp);
    _p.copy(p.origin).addScaledVector(v, age);
    if (p.box) _p.add(V(bx * p.box.x, by * p.box.y, bz * p.box.z));
    _p.y -= 0.5 * (p.grav || 0) * age * age;
    const a = age / life; const sc = (p.grow ? lerp(0.4, 1.6, a) : 1) * sz2 * Math.min(1, a * 8) * Math.min(1, (1 - a) * 5);
    _s.setScalar(Math.max(0.0001, sc)); _m4.compose(_p, _q, _s); im.setMatrixAt(i, _m4); k++;
  }
  im.instanceMatrix.needsUpdate = true;
}

// ------------------------------------------------------------------ suelo y sombras
const floor = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), toon(0xffffff, { noLine: true, map: TEX.piso }));
floor.rotation.x = -Math.PI / 2; scene.add(floor);
const wall = new THREE.Mesh(new THREE.PlaneGeometry(200, 10), toon(0xffffff, { noLine: true, map: TEX.pared, plain: true })); wall.position.set(0, 5, -9); scene.add(wall);
// manchas de pintura azul en el piso
function splat(seed, r) {
  const rr = rng(seed), sh = new THREE.Shape(), n = 40;
  for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, k = r * (0.75 + 0.35 * Math.sin(a * 3 + seed) + 0.2 * Math.sin(a * 7 + seed * 2) + 0.1 * rr());
    i ? sh.lineTo(Math.cos(a) * k, Math.sin(a) * k * 0.8) : sh.moveTo(Math.cos(a) * k, Math.sin(a) * k * 0.8); }
  const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), flat(0x2f5fd0)); m.rotation.x = -Math.PI / 2; m.position.y = 0.006; return m;
}
const SPLATS = [[-3.2, 1.6, 0.9, 3], [2.8, 2.6, 0.6, 7], [-1.5, -2.4, 0.7, 11], [4.5, -1.0, 0.5, 5], [-5.5, -0.5, 0.45, 9]]
  .map(([x, z, r, sd]) => { const m = splat(sd, r); m.position.x = x; m.position.z = z; scene.add(m); return m; });
const blobMat0 = 0; const blobMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.13, depthWrite: false }); blobMat.userData.outlineParameters = { visible: false };
function blob(r = 1) { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 40), blobMat); m.rotation.x = -Math.PI / 2; m.position.y = 0.012; m.renderOrder = -1; return m; }

// ------------------------------------------------------------------ cámara
// cada escena regresa {pos, tgt, fov}; camPush mueve la cámara de a a b durante el bloque
function camPush(lt, d, a, b, tgtA, tgtB, fov = 38) {
  const p = easeOut(lt / Math.max(1.2, d));
  return { pos: lerpV(a, b, p), tgt: lerpV(tgtA, tgtB || tgtA, p), fov };
}
function camOrbit(lt, d, tgt, r, a0, a1, h, fov = 38) {
  const a = lerp(a0, a1, easeIO(lt / Math.max(1, d)));
  return { pos: V(tgt.x + Math.sin(a) * r, tgt.y + h, tgt.z + Math.cos(a) * r), tgt, fov };
}

// ================================================================== VIDEO 5: UN PERFUME DESDE CERO
const stand = reg(makeStand(3.4, 2.4)); stand.add(blob(2.2));
{ const pl = plate('PIEZA × PIEZA', 1.3); pl.position.set(0, 0.11, 1.215); stand.add(pl); }
const Y0 = stand.userData.topY;
const LIMON = 0xf2d63a, ROSA = 0xf06a9a, MADERA_L = 0x9a5a2e, ALC = 0xeaf6ff;
// ---- frasco principal con capas
const BR = 0.95, BH = 2.1;
const bottle = reg(new THREE.Group());
const bGlass = mesh(new THREE.CylinderGeometry(BR, BR, BH, 48, 1, true), glassMat(0xeaf6ff, 0.22)); bGlass.position.y = BH / 2; bGlass.renderOrder = 3;
const bRings = glassRings(BR, BH, 0.025); bRings.position.y = BH / 2;
const bBottom = cyl(BR, BR, 0.12, toon(0xdff1fb, { transparent: true, opacity: 0.6 }), 48); bBottom.position.y = 0.06;
const shoulder = lathe([[BR, 0], [BR * 0.8, 0.25], [0.32, 0.38], [0.32, 0.62], [0.001, 0.62]], toon(0xdff1fb, { transparent: true, opacity: 0.5 }), 48); shoulder.position.y = BH; shoulder.renderOrder = 3;
const sh1 = mesh(new THREE.PlaneGeometry(0.12, BH * 0.7), flat(0xffffff, { transparent: true, opacity: 0.75 })); sh1.position.set(-BR * 0.6, BH * 0.5, BR * 0.78); sh1.rotation.y = -0.6;
bottle.add(bBottom, bGlass, bRings, shoulder, sh1);
const LS = layer(BR - 0.04, toon(LIMON, { noLine: true, transparent: true, opacity: 0.9 })), LC = layer(BR - 0.04, toon(ROSA, { noLine: true, transparent: true, opacity: 0.9 })), LF = layer(BR - 0.04, toon(MADERA_L, { noLine: true }));
const LA = layer(BR - 0.04, toon(ALC, { noLine: true, transparent: true, opacity: 0.55 }));
bottle.add(LS, LC, LF, LA); keep(LS, LC, LF, LA);
const cap = reg(new THREE.Group()); { const c = cyl(0.42, 0.42, 0.75, COL.ORO, 40); c.position.y = 0.375; const t = cyl(0.3, 0.42, 0.12, COL.ORO, 40); t.position.y = 0.81; cap.add(c, t); }
const bLabel = reg(perfumeLabel(1.1, 0.6, 'TU PERFUME', 'eau de parfum'));
// alturas de capas: fondo abajo (pesado), corazón en medio, salida arriba
function layers(s, c, f, a = 0) {
  let y = 0.12; [[LF, f], [LC, c], [LS, s], [LA, a]].forEach(([m, h]) => { m.visible = h > 0.005; m.position.y = y; m.scale.y = Math.max(0.001, h); y += h; });
}
const scent = makeEmitter(36, LIMON, 0.06);
const scentP = makeEmitter(36, ROSA, 0.06);
const scentW = makeEmitter(30, MADERA_L, 0.06);
const sparkles = makeEmitter(26, 0xffe14a, 0.06, { line: true });
// ---- limón, gotero y muñeca
TEX.limon = canvasTex(256, 256, (x, w, h) => { const r = rng(61); x.fillStyle = '#f2d63a'; x.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { x.fillStyle = r() < 0.5 ? 'rgba(200,160,20,0.5)' : 'rgba(255,250,190,0.6)'; x.beginPath(); x.arc(r() * w, r() * h, 1 + r() * 2, 0, 7); x.fill(); } });
const lemon = reg(new THREE.Group());
{ const b = sph(0.55, toon(0xffffff, { map: TEX.limon })); b.scale.set(1.35, 1, 1); const n1 = sph(0.12, toon(0xffffff, { map: TEX.limon })); n1.position.x = 0.75; const n2 = n1.clone(); n2.position.x = -0.75;
  const leaf = sph(0.18, COL.HOJA, 16); leaf.scale.set(1.6, 0.25, 0.7); leaf.position.set(-0.2, 0.55, 0); leaf.rotation.z = 0.4; lemon.add(b, n1, n2, leaf); }
const dropper = reg(new THREE.Group());
{ const g = cyl(0.08, 0.08, 0.9, glassMat(0xeaf6ff, 0.4), 16); const l = cyl(0.06, 0.06, 0.4, toon(LIMON, { noLine: true }), 16); l.position.y = -0.2;
  const tip = mesh(new THREE.ConeGeometry(0.08, 0.25, 16), glassMat(0xeaf6ff, 0.4)); tip.rotation.x = Math.PI; tip.position.y = -0.57; const bulb = sph(0.16, COL.NEGRO); bulb.scale.y = 1.4; bulb.position.y = 0.6;
  dropper.add(l, g, tip, bulb); }
const drop = reg(sph(0.1, toon(LIMON)));
const arm = reg(new THREE.Group());
{ const SKIN = 0xe9b48a; const fa = cyl(0.42, 0.36, 2.4, SKIN, 32); fa.rotation.z = Math.PI / 2; fa.position.set(-0.7, 0, 0);
  const hand = box(0.9, 0.3, 0.85, SKIN, 0.14); hand.position.set(0.85, 0, 0);
  for (let i = 0; i < 4; i++) { const f = cyl(0.08, 0.08, 0.5, SKIN, 10); f.rotation.z = Math.PI / 2; f.position.set(1.5, 0.02, -0.3 + i * 0.2); arm.add(f); }
  const th = cyl(0.09, 0.09, 0.4, SKIN, 10); th.rotation.set(0, 0.6, Math.PI / 2); th.position.set(1.0, 0, 0.55);
  const cuff = cyl(0.45, 0.45, 0.5, COL.AZUL, 32); cuff.rotation.z = Math.PI / 2; cuff.position.set(-1.9, 0, 0);
  arm.add(fa, hand, th, cuff); }
const wristSpot = reg(mesh(new THREE.CircleGeometry(0.16, 30), toon(LIMON, { noLine: true })));
const clock = reg(makeClock());
const minTag = reg(label('15 MIN', 0.9, { bg: '#ffffff', color: '#e0342a' })), hrTag = reg(label('3-4 HORAS', 1.2, { bg: '#ffffff', color: '#e0342a' }));
// ---- ingredientes
const roseI = reg(makeRose(ROSA, 0.5)), jasI = reg(new THREE.Group()); { const f = makeJasmine(1.2); jasI.add(f); }
const log = reg(new THREE.Group()); { const c = cyl(0.3, 0.3, 1.2, COL.MADERA, 24); c.rotation.z = Math.PI / 2; const e1 = mesh(new THREE.CircleGeometry(0.29, 24), toon(0xe9c08a, { noLine: true })); e1.position.x = 0.61; e1.rotation.y = Math.PI / 2;
  for (let i = 1; i < 4; i++) { const r = tor(i * 0.07, 0.008, flat(0x8a5a2a), 24); r.position.x = 0.615; r.rotation.y = Math.PI / 2; log.add(r); } log.add(c, e1); }
const vanilla = reg(new THREE.Group()); { const p = tube([[-0.6, 0, 0], [-0.2, 0.08, 0], [0.2, 0.04, 0], [0.6, -0.06, 0]], 0.06, 0x3b2414, 20); const f = makeJasmine(0.8); f.position.set(-0.45, 0.25, 0); f.rotation.x = 0.6; vanilla.add(p, f); }
const musk = reg(new THREE.Group()); { for (let i = 0; i < 5; i++) { const c = mesh(new THREE.OctahedronGeometry(0.16), toon(0xf4f1ea)); c.position.set((i % 3 - 1) * 0.22, Math.floor(i / 3) * 0.2, (i % 2) * 0.12); c.rotation.set(i, i * 2, 0); musk.add(c); }
  const t = label('ALMIZCLE', 0.9, { bg: '#ffffff' }); t.position.set(0, -0.32, 0.2); musk.add(t); }
const ingTags = [['MADERAS', log], ['VAINILLA', vanilla]].map(([t, o]) => { const l = label(t, 0.9, { bg: '#ffffff' }); l.position.set(0, -0.4, 0.3); o.add(l); return l; });
const supportArrows = [0, 1].map(() => reg(makeArrow(COL.ROJO, 0.5, 0.1)));
// ---- pirámide
const pyr = reg(new THREE.Group());
const tiers = [[LIMON, 'SALIDA', 0.7, 0.0, 1.45], [ROSA, 'CORAZÓN', 1.35, 0.7, 0.75], [MADERA_L, 'FONDO', 2.0, 1.35, 0.0]].map(([c, t, rb, rt, y]) => {
  const g = new THREE.Group(); const m = mesh(new THREE.CylinderGeometry(rt * 0.9 + 0.001, rb * 0.9, 0.7, 4), c); m.rotation.y = Math.PI / 4; m.position.y = 0.35; g.add(m);
  const l = label(t, 0.95, { bg: '#ffffff' }); l.position.set(0, 0.35, rb * 0.5 + 0.25); g.add(l); g.position.y = y; pyr.add(g); return g; });
keep(...tiers);
const pyrUp = reg(makeArrow(COL.ROJO, 0.6, 0.12));
// ---- camisa (mancha)
const shirt = reg(new THREE.Group());
{ const b = box(2.6, 0.06, 2.0, toon(0xffffff), 0.03); const col1 = box(0.8, 0.07, 0.3, toon(0xdfe6ea), 0.02); col1.position.set(0, 0.02, -0.9);
  for (let i = 0; i < 3; i++) { const bt = cyl(0.06, 0.06, 0.03, COL.AZUL, 12); bt.position.set(0, 0.05, -0.5 + i * 0.45); shirt.add(bt); } shirt.add(b, col1, blob(1.6)); }
const stain = reg(mesh(new THREE.CircleGeometry(0.4, 40), toon(0xd9b25a, { noLine: true, transparent: true, opacity: 0.85 })));
const oilDrop = reg(sph(0.16, toon(0xc9a030)));
// ---- alcohol
const alcBottle = reg(new THREE.Group());
{ const g = lathe([[0.001, 0], [0.4, 0], [0.42, 0.06], [0.42, 1.1], [0.15, 1.35], [0.13, 1.6], [0.001, 1.6]], toon(0xdff4ff, { transparent: true, opacity: 0.85 }), 32);
  const lb = label('ALCOHOL', 0.75, { bg: '#ffffff', color: '#2f5fd0' }); lb.position.set(0, 0.6, 0.43); const c = cyl(0.14, 0.14, 0.15, COL.AZUL, 16); c.position.y = 1.65; alcBottle.add(g, lb, c); }
const pour = makeEmitter(18, ALC, 0.06, { line: true });
const mist = makeEmitter(40, 0xffffff, 0.06, { line: true });
const atom = reg(new THREE.Group()); { const a = box(0.5, 0.35, 0.5, COL.LIMA, 0.1); a.position.y = 0.17; const n = cyl(0.06, 0.06, 0.08, COL.NEGRO, 12); n.rotation.z = Math.PI / 2; n.position.set(0.26, 0.2, 0); const s = cyl(0.08, 0.08, 0.3, COL.ACERO, 12); s.position.y = -0.1; atom.add(a, n, s); }
// ---- porcentaje
const pctTagE = reg(label('ESENCIA 15-20 %', 1.6, { bg: '#ffffff', color: '#9a5a2e' })), pctTagA = reg(label('ALCOHOL ~80 %', 1.5, { bg: '#ffffff', color: '#2f5fd0' }));
const brace = reg(makeArrow(COL.NEGRO, 0.5, 0.08)), brace2 = reg(makeArrow(COL.NEGRO, 0.5, 0.08));
// ---- áspero
const spikes = [0, 1, 2, 3, 4].map(i => reg(tube([[0, 0, 0], [0.12, 0.2, 0], [-0.08, 0.4, 0], [0.12, 0.6, 0], [-0.04, 0.8, 0]], 0.035, flat(0xe0342a), 24)));
// ---- reposo
const cal = reg(new THREE.Group()); cal.scale.setScalar(0.75); const pages = [];
{ const b = box(1.3, 1.5, 0.15, COL.ROJO, 0.05); b.position.y = 0.75; cal.add(b); const t = box(1.3, 0.3, 0.18, COL.NEGRO, 0.05); t.position.y = 1.38; cal.add(t);
  ['SEM 1', 'SEM 2', 'SEM 3', 'SEM 4', 'SEM 6', 'SEM 8'].forEach((n, i) => { const pg = new THREE.Group(); const pl = label(n, 1.15, { bg: '#ffffff', w: 512, h: 440 }); pl.position.y = -0.52; pg.add(pl); pg.position.set(0, 1.22, 0.09 + i * 0.004); cal.add(pg); pages.push(pg); }); }
keep(...pages);
const stew = reg(new THREE.Group());
{ const p = lathe([[0.001, 0], [0.9, 0], [1.05, 0.5], [1.1, 0.6], [1.0, 0.62], [0.001, 0.62]], toon(0xb5542a), 40); const s = cyl(0.98, 0.98, 0.05, toon(0xc8781e), 40); s.position.y = 0.52;
  [[0.3, 0.2, COL.ROJO], [-0.3, 0.1, 0xf2a03a], [0.05, -0.35, COL.HOJA], [-0.45, -0.3, 0xf2a03a]].forEach(([x, z, c]) => { const b = sph(0.13, c, 14); b.position.set(x, 0.56, z); stew.add(b); });
  const spoon = box(0.08, 0.06, 1.4, COL.MADERA, 0.03); spoon.position.set(0.4, 0.8, 0.2); spoon.rotation.set(0.5, 0.5, 0); stew.add(p, s, spoon, blob(1.3)); }
const steam = makeEmitter(24, 0xffffff, 0.15, { line: true });
const yum = reg(label('MÁS RICO', 1.1, { bg: '#ffffff', color: '#1e5a2a' }));
// ---- filtro
const gauge = reg(makeGauge('°C', 0x2f8be0));
const snow = makeEmitter(40, 0xffffff, 0.05, { line: true });
const funnel = reg(new THREE.Group());
{ const f = lathe([[0.08, 0], [0.08, 0.5], [0.85, 1.4], [0.9, 1.45]], toon(0xdfe6ea, { side: THREE.DoubleSide }), 40); const paper = lathe([[0.001, 0.55], [0.75, 1.38]], toon(0xffffff, { side: THREE.DoubleSide }), 40);
  const liq = lathe([[0.001, 0.6], [0.6, 1.2], [0.001, 1.2]], toon(0xf0a8c4, { noLine: true }), 40); funnel.add(f, paper, liq); funnel.userData.liq = liq; }
keep(funnel.userData.liq);
const fDrip = makeEmitter(10, 0xf6c3d6, 0.05);
const clean = reg(new THREE.Group()); { const g = lathe([[0.001, 0], [0.6, 0], [0.62, 0.05], [0.62, 1.0], [0.3, 1.15], [0.001, 1.15]], glassMat(0xeaf6ff, 0.3), 40); g.renderOrder = 3; clean.add(g); }
const cleanLiq = layer(0.58, toon(0xf6c3d6, { noLine: true, transparent: true, opacity: 0.9 })); clean.add(cleanLiq); keep(cleanLiq);

// ------------------------------------------------------------------ helpers
function std(lt, d, near = 6.8, far = 8.2, ty = Y0 + 1.3) { return camPush(lt, d, V(0, ty + 1.1, far), V(0.2, ty + 0.9, near), V(0, ty, 0), V(0, ty, 0), 40); }
function onStand(lt) { show(stand, bottle); bottle.position.set(0, Y0, 0); LA.material.color.set(ALC); }
function puff(im, lt, t0, t1, seed, color) { emit(im, lt, { t0, t1, origin: V(0, Y0 + BH + 0.6, 0), dir: V(0, 1, 0), speed: 0.9, spread: 0.6, life: 1.4, box: V(0.4, 0.1, 0.4), seed }); }
function dropInto(o, lt, t0, x = 0) { if (lt < t0) return false; show(o); const p = prog(lt, t0, t0 + 0.7); o.position.set(lerp(x, 0, p), lerp(Y0 + BH + 2.6, Y0 + BH * 0.6, easeIn(p)), 0); o.rotation.z = p * 2; o.scale.setScalar(p > 0.85 ? Math.max(0.001, 1 - (p - 0.85) / 0.15) : 1); return true; }

const SCENES = {
  gancho(lt, d, cue) {
    onStand(lt); const tr = C(cue, 'real', 1.6), tt = C(cue, 't', 4.1); const ex = easeOut(prog(lt, tr, tr + 0.7)), back = easeIO(prog(lt, tt - 0.8, tt));
    layers(0.35 * (1 - ex), 0.35 * (1 - ex), 0.35 * (1 - ex), 0.7 * (1 - ex));
    show(cap, bLabel); cap.position.set(0, Y0 + BH + 0.62 + ex * 2.4 * (1 - back), 0); cap.rotation.z = ex * 1.2 * (1 - back); bLabel.position.set(-ex * 2.2 * (1 - back), Y0 + 0.9, BR + 0.02 + ex * 0.8);
    bottle.rotation.y = lt * 0.5; bottle.position.y = Y0 + Math.sin(prog(lt, tr, tr + 0.5) * Math.PI) * 0.3;
    if (lt > tr) emit(sparkles, lt, { t0: tr, t1: tr + 0.8, origin: V(0, Y0 + 1.5, 0), dir: V(0, 1, 0), speed: 2.5, spread: 1.6, life: 0.8, seed: 1 });
    return camOrbit(lt, d, V(0, Y0 + 1.6, 0), 7.6, -0.35, 0.3, 1.1, 40);
  },
  limon(lt, d, cue) {
    const tl = C(cue, 'limon', 1.7), tm = C(cue, 'muneca', 2.2);
    show(arm); arm.position.set(-0.2, 0.9, 0); arm.rotation.set(0.25, 0.15, 0);
    show(lemon); lemon.position.set(-0.55, 2.5, -0.8); popIn(lemon, lt, 0.2); lemon.rotation.y = lt * 0.6;
    show(dropper); const p = easeIO(prog(lt, tl - 0.6, tl)); dropper.position.set(lerp(-0.2, 0.45, p), 2.0, lerp(-0.8, 0.1, p)); popIn(dropper, lt, 0.5);
    if (lt > tm - 0.4 && lt < tm) { show(drop); drop.position.set(0.45, lerp(1.35, 1.15, prog(lt, tm - 0.4, tm)), 0.1); }
    if (lt > tm) { show(wristSpot); wristSpot.position.set(0.45, 1.06, 0.1); wristSpot.rotation.x = -Math.PI / 2 + 0.25; wristSpot.scale.setScalar(spring(prog(lt, tm, tm + 0.3)));
      emit(scent, lt, { t0: tm, origin: V(0.45, 1.2, 0.1), dir: V(0, 1, 0), speed: 0.7, spread: 0.5, life: 1.5, seed: 2 }); }
    return camPush(lt, d, V(0.2, 2.9, 6.2), V(0.35, 2.6, 5.6), V(0.1, 1.6, 0), V(0.3, 1.5, 0), 40);
  },
  sefue(lt, d, cue) {
    const tr = C(cue, 'reloj', 0.8), tt = C(cue, 't', 3.2);
    show(arm); arm.position.set(-0.2, 0.9, 0); arm.rotation.set(0.25, 0.15, 0); show(wristSpot); wristSpot.position.set(0.45, 1.06, 0.1); wristSpot.rotation.x = -Math.PI / 2 + 0.25;
    const fade = easeIO(prog(lt, tr + 0.4, tt)); wristSpot.scale.setScalar(Math.max(0.001, 1 - fade));
    emit(scent, lt, { t0: -2, t1: tt - 0.6, origin: V(0.45, 1.2, 0.1), dir: V(0, 1, 0), speed: 0.7, spread: 0.5, life: 1.5, seed: 2 });
    show(clock); clock.position.set(-0.15, 2.85, -0.3); popIn(clock, lt, tr - 0.3); clock.userData.set(0.25 * easeIO(prog(lt, tr, tt)));
    if (lt > tr + 0.3) { show(minTag); minTag.position.set(-0.15, 2.0, 0.1); popIn(minTag, lt, tr + 0.3); }
    return camPush(lt, d, V(0.25, 2.6, 6.0), V(0.2, 2.5, 5.6), V(0.2, 1.8, 0), V(0.2, 1.9, 0), 40);
  },
  corazon(lt, d, cue) {
    onStand(lt); const tf = C(cue, 'flores', 3.6);
    const h = easeOut(prog(lt, tf + 0.3, tf + 1.6)); layers(0.35, 0.45 * h, 0);
    puff(scent, lt, -1, 1e9, 3);
    [[jasI, tf - 0.5, -0.7], [roseI, tf - 0.1, 0.7]].forEach(([o, t0, x]) => { if (lt < t0 + 0.5) { show(o); o.position.set(x, Y0 + BH + 1.0, 0.4); popIn(o, lt, t0 - 1.2, 0.35); } else dropInto(o, lt, t0 + 0.5, x); });
    if (lt > tf + 0.5) puff(scentP, lt, tf + 0.5, 1e9, 4);
    return std(lt, d);
  },
  horas(lt, d, cue) {
    onStand(lt); const tr = C(cue, 'reloj', 0.6); const f = easeIO(prog(lt, tr, d)); layers(0.35 * (1 - f), 0.45 * (1 - f * 0.9), 0);
    show(clock); clock.position.set(0.95, Y0 + 3.0, 0.6); popIn(clock, lt, tr - 0.3); clock.userData.set(lt * 3);
    show(hrTag); hrTag.position.set(0.85, Y0 + 2.2, 0.9); popIn(hrTag, lt, tr);
    return std(lt, d, 7.2, 8.0, Y0 + 1.6);
  },
  fondo(lt, d, cue) {
    onStand(lt); const tm = C(cue, 'maderas', 1.9), tv = C(cue, 'vainilla', 2.6), ta = C(cue, 'almizcle', 3.4), tt = C(cue, 't', 8.8);
    const h = easeOut(prog(lt, tm + 0.2, ta + 1.4)); layers(0.35, 0.45, 0.55 * h);
    [[log, tm - 0.5, -0.8], [vanilla, tv - 0.5, 0.8], [musk, ta - 0.5, 0]].forEach(([o, t0, x]) => {
      if (lt < t0 + 0.9) { show(o); o.position.set(x, Y0 + BH + 1.0, 0.4); popIn(o, lt, t0, 0.35); }
      else dropInto(o, lt, t0 + 0.9, x); });
    if (lt > ta + 2.0) { [0, 1].forEach(i => { const a = supportArrows[i]; show(a); const x = i ? 0.55 : -0.55; pointArrow(a, V(x, Y0 + 0.4, BR + 0.2), V(x, Y0 + 1.05, BR + 0.2)); a.scale.setScalar(spring(prog(lt, ta + 2.0 + i * 0.2, ta + 2.5 + i * 0.2))); }); }
    if (lt > ta + 1.2) puff(scentW, lt, ta + 1.2, 1e9, 5);
    const p = easeIO(prog(lt, ta + 1.6, ta + 3));
    return { pos: lerpV(V(0, Y0 + 3.0, 8.6), V(0.4, Y0 + 1.6, 6.4), p), tgt: lerpV(V(0, Y0 + 2.0, 0), V(0, Y0 + 0.9, 0), p), fov: 40 };
  },
  piramide(lt, d, cue) {
    const ta = C(cue, 'arriba', 0.9), tq = C(cue, 'queda', 2.4);
    show(pyr); pyr.position.set(0, 0, 0); tiers.forEach((t, i) => { dropIn(t, lt, 0.05 + (2 - i) * 0.2, 2.5, 0.4); });
    if (lt > ta - 0.2 && lt < tq) { tiers[0].position.y += Math.sin((lt - ta) * 10) * 0.05 + easeOut(prog(lt, ta, ta + 0.6)) * 0.4; emit(scent, lt, { t0: ta, origin: V(0, 2.4, 0), dir: V(0, 1, 0), speed: 1.4, spread: 0.6, life: 1.2, seed: 6 }); }
    if (lt > tq) { const s = 1 + 0.05 * Math.sin((lt - tq) * 12) * (1 - prog(lt, tq, tq + 1)); tiers[2].scale.set(s, 1, s); }
    return camPush(lt, d, V(0, 2.6, 7.2), V(0.3, 2.3, 6.6), V(0, 1.2, 0), V(0, 1.2, 0), 40);
  },
  mancha(lt, d, cue) {
    show(shirt); shirt.position.set(0, 0.03, 0); const te = C(cue, 'espeso', 1.0);
    const p = prog(lt, 0.2, te + 0.3); if (p < 1) { show(oilDrop); oilDrop.position.set(0.2, lerp(2.5, 0.2, easeIn(p)), 0.2); oilDrop.scale.set(1, 1 + 0.4 * Math.sin(p * 9), 1); }
    else { show(stain); stain.position.set(0.2, 0.065, 0.2); stain.rotation.x = -Math.PI / 2; stain.scale.setScalar(0.2 + easeOut(prog(lt, te + 0.3, d)) * 1.3); }
    return camPush(lt, d, V(0, 3.4, 3.6), V(0.1, 3.0, 3.0), V(0, 0.2, 0), V(0.1, 0.2, 0.1), 40);
  },
  alcohol(lt, d, cue) {
    onStand(lt); const tt = C(cue, 't', 1.2), tai = C(cue, 'aire', 4.0);
    const a = easeOut(prog(lt, 0.6, tai - 0.6)); layers(0.08, 0.1, 0.12, 1.3 * a);
    if (lt < tai - 0.4) { show(alcBottle); alcBottle.position.set(-0.9, Y0 + BH + 1.3, 0); alcBottle.rotation.z = -2.0 * easeOut(prog(lt, 0.2, 0.6));
      emit(pour, lt, { t0: 0.5, t1: tai - 0.6, origin: V(0.05, Y0 + BH + 1.1, 0), dir: V(0, -1, 0), speed: 1.4, spread: 0.05, life: 0.6, grav: 3, seed: 7 }); }
    else { show(atom); atom.position.set(0, Y0 + BH + 0.7, 0); popIn(atom, lt, tai - 0.4);
      emit(mist, lt, { t0: tai, origin: V(0.3, Y0 + BH + 0.9, 0), dir: V(1, 0.15, 0), speed: 3, spread: 0.4, life: 0.6, seed: 8 });
      emit(scentP, lt, { t0: tai, origin: V(0.5, Y0 + BH + 0.9, 0), dir: V(1, 0.4, 0), speed: 1.8, spread: 0.9, life: 1.0, seed: 9 }); }
    return std(lt, d, 7.0, 8.2, Y0 + 1.7);
  },
  cuanto(lt, d, cue) {
    onStand(lt); const te = C(cue, 'edp', 0.5), tt = C(cue, 't', 3.4), tr = C(cue, 'resto', 6.7);
    const e = easeOut(prog(lt, te, tt)); layers(0.1 * e, 0.11 * e, 0.12 * e, 1.3 * easeOut(prog(lt, tt, tr)));
    if (lt > tt - 0.4) { show(pctTagE, brace); pctTagE.position.set(-0.1, Y0 + 0.25, BR + 0.6); popIn(pctTagE, lt, tt - 0.4); }
    if (lt > tr - 0.6) { show(pctTagA); pctTagA.position.set(0, Y0 + 1.5, BR + 0.6); popIn(pctTagA, lt, tr - 0.6); }
    brace.visible = false;
    return std(lt, d, 6.2, 7.2, Y0 + 1.2);
  },
  aspero(lt, d, cue) {
    onStand(lt); layers(0.1, 0.11, 0.12, 1.3);
    const tm = C(cue, 'mezcla', 0.6);
    spikes.forEach((s, i) => { if (lt < tm + i * 0.12) return; show(s); const a = (i - 2) * 0.35; s.position.set(Math.sin(a) * 0.5, Y0 + BH + 0.65, 0.2); s.rotation.z = -a; s.scale.setScalar(spring(prog(lt, tm + i * 0.12, tm + i * 0.12 + 0.3)) * (1 + 0.1 * Math.sin(lt * 20 + i))); });
    shake(bottle, lt, 0.02 * prog(lt, tm, tm + 0.3), 40);
    return std(lt, d, 6.4, 7.2, Y0 + 1.8);
  },
  reposo(lt, d, cue) {
    const ts = C(cue, 'semanas', 1.5), tg = C(cue, 'guisado', 3.9), tt = C(cue, 't', 5.6);
    if (lt > tg - 0.5 && lt < tt - 0.3) { show(stew); stew.position.set(0, 0, 0); popIn(stew, lt, tg - 0.5);
      emit(steam, lt, { t0: tg - 0.4, origin: V(0, 0.7, 0), dir: V(0, 1, 0), speed: 0.8, spread: 0.3, life: 1.3, grow: true, box: V(1.2, 0.1, 0.8), seed: 10 });
      show(yum); yum.position.set(0, 2.0, 0.6); popIn(yum, lt, tg + 0.2);
      return { pos: V(0, 2.6, 4.8), tgt: V(0, 0.9, 0), fov: 40 }; }
    onStand(lt); layers(0.1, 0.11, 0.12, 1.3); show(cap); cap.position.set(0, Y0 + BH + 0.62, 0);
    show(cal); cal.position.set(-0.95, Y0 + 2.4, -0.9); popIn(cal, lt, ts - 0.5); cal.rotation.y = 0.2;
    pages.forEach((pg, i) => { const tf = ts + i * 0.4; pg.rotation.x = -Math.PI * 0.95 * easeIO(prog(lt, tf, tf + 0.3)); pg.visible = i === pages.length - 1 || lt < tf + 0.3; });
    LA.material.opacity = 0.55;
    return std(lt, d, 7.0, 7.8, Y0 + 1.7);
  },
  filtro(lt, d, cue) {
    const tf = C(cue, 'frio', 1.2), tt = C(cue, 't', 1.6);
    if (lt < tt + 0.3) { onStand(lt); layers(0.1, 0.11, 0.12, 1.3); show(cap); cap.position.set(0, Y0 + BH + 0.62, 0);
      show(gauge); gauge.position.set(1.0, Y0 + 2.9, 0.8); gauge.userData.set(lerp(0.5, 0.05, easeIO(prog(lt, tf - 0.3, tt + 0.3))));
      emit(snow, lt, { t0: tf - 0.5, origin: V(0, Y0 + 4.4, 0), dir: V(0, -1, 0), speed: 1.2, spread: 0.3, life: 2.2, box: V(3.2, 0.2, 1.6), seed: 11 });
      return std(lt, d, 7.0, 7.4, Y0 + 1.7); }
    show(funnel, clean); funnel.position.set(0, 1.4, 0); clean.position.set(0, 0, 0);
    funnel.userData.liq.scale.set(1, lerp(1, 0.3, prog(lt, tt, d)), 1); funnel.userData.liq.position.y = lerp(0, 0.4, prog(lt, tt, d));
    cleanLiq.scale.y = lerp(0.1, 0.75, prog(lt, tt, d));
    emit(fDrip, lt, { t0: tt + 0.3, origin: V(0, 1.35, 0), dir: V(0, -1, 0), speed: 0.4, spread: 0.05, life: 0.4, grav: 6, seed: 12 });
    emit(snow, lt, { t0: -2, origin: V(0, 4.0, 0), dir: V(0, -1, 0), speed: 1.0, spread: 0.3, life: 2.5, box: V(3.0, 0.2, 1.6), seed: 11 });
    return camPush(lt - tt, d - tt, V(0, 2.4, 5.4), V(0.2, 2.2, 4.8), V(0, 1.4, 0), V(0, 1.4, 0), 40);
  },
  final(lt, d, cue) {
    onStand(lt); layers(0.1, 0.11, 0.12, 1.3); LA.material.color.set(0xf8d2e2); show(cap, bLabel); cap.position.set(0, Y0 + BH + 0.62, 0); bLabel.position.set(0, Y0 + 0.9, BR + 0.02);
    dropIn(cap, lt, 0.2, 2, 0.5); bottle.rotation.y = Math.sin(lt * 0.8) * 0.3;
    if (lt > 0.6) emit(sparkles, lt, { t0: 0.6, origin: V(0, Y0 + 1.5, 0), dir: V(0, 1, 0), speed: 0.8, spread: 1.6, life: 1.2, box: V(2.4, 2.4, 0.6), seed: 13 });
    return camOrbit(lt, d, V(0, Y0 + 1.5, 0), 7.4, 0.3, -0.3, 1.2, 40);
  },
};

// ------------------------------------------------------------------ render
const outline = new OutlineEffect(renderer, { defaultThickness: 0.0065, defaultColor: [0.08, 0.08, 0.08], defaultAlpha: 1 });
floor.material.userData.outlineParameters = { visible: false };
function beatAt(t) { const B = timeline.beats; for (let i = 0; i < B.length; i++) if (t < B[i].end || i === B.length - 1) return B[i]; }
function drawTitle(text, color, a) {   // título grande arriba, con «pop»
  if (!text || a <= 0) return;
  const s = 1 + 0.35 * (1 - easeOut(a / 0.18)); const al = clamp(a / 0.1);
  const lines = text.split('\n');
  let size = 150; ctx.font = `${size}px Anton`;
  while (Math.max(...lines.map(l => ctx.measureText(l).width)) > 960 && size > 60) { size -= 4; ctx.font = `${size}px Anton`; }
  ctx.save(); ctx.globalAlpha = al; ctx.translate(W / 2, 250); ctx.scale(s, s);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  lines.forEach((l, i) => {
    const y = (i - (lines.length - 1) / 2) * size * 1.08;
    ctx.lineWidth = 18; ctx.strokeStyle = '#f2ecdf'; ctx.strokeText(l, 0, y);
    ctx.fillStyle = color === 'r' ? '#e0342a' : '#1c1c1c'; ctx.fillText(l, 0, y);
  });
  ctx.restore();
}
window.renderAt = t => {
  resetWorld();
  const b = beatAt(t), lt = t - b.start, d = b.end - b.start;
  const cue = {}; for (const [k, v] of Object.entries(b.cues || {})) cue[k] = v - b.start;
  const cam = SCENES[b.scene](lt, d, cue, t, b);
  camera.fov = cam.fov || 38; camera.aspect = W / H; camera.updateProjectionMatrix();
  camera.position.copy(cam.pos); camera.lookAt(cam.tgt);
  outline.render(scene, camera);
  ctx.drawImage(renderer.domElement, 0, 0);
  drawTitle(b.title, b.color, t - b.titleAt);
  return out2d.toDataURL('image/jpeg', 0.95);
};
window.ready = true;
